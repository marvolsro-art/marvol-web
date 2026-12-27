import type { NextApiRequest, NextApiResponse } from 'next';
import { COMPANY_DETAILS } from '../../constants/company';
import {
  enforceApiOrigin,
  enforcePayloadSizeLimit,
  getTrustedClientIp,
  isValidEmail,
  isValidPhone,
} from '../../lib/api-security';
import {
  CALC_LIMITS,
  calculateSolarEstimate,
  resolveAnnualMwh,
  type PropertyType,
} from '../../lib/calculator';
import {
  getEmailConfigurationStatus,
  sendLeadNotificationEmail,
} from '../../lib/email';
import { recordEmailAttemptResult } from '../../lib/health-state';
import { checkRateLimit } from '../../lib/rate-limit';

export const config = {
  api: {
    bodyParser: {
      sizeLimit: '16kb',
    },
  },
};

const MAX_LEAD_PAYLOAD_BYTES = 16 * 1024;
const LEAD_RATE_LIMIT_MAX = 5;
const LEAD_RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const WEBHOOK_TIMEOUT_MS = 5_000;

export interface LeadRequestBody {
  name: string;
  phone: string;
  email?: string;
  city?: string;
  service?: string;
  message?: string;
  source?: string;
  b_url?: string; // Honeypot bot trap
  honeypot?: string;
  // Calculator inputs & optional client preview fields (verified/recomputed on server)
  propertyType?: PropertyType | string;
  annualMwh?: number;
  annualKwh?: number;
  monthlyBill?: number;
  hasBattery?: boolean;
  hasEV?: boolean;
  hasSubsidyBonus?: boolean;
  recommendedKwp?: number;
  estimatedSavings?: number;
  netPrice?: number;
  subsidy?: number;
}

export type LeadRecord = {
  id: string;
  timestamp: string;
  name: string;
  phone: string;
  email: string;
  city: string;
  service?: string;
  message?: string;
  source: string;
  propertyType?: PropertyType;
  annualMwh?: number;
  annualKwh?: number;
  monthlyBill?: number;
  annualBillBefore?: number;
  annualBillAfter?: number;
  hasBattery?: boolean;
  hasEV?: boolean;
  hasSubsidyBonus?: boolean;
  recommendedKwp?: number;
  producedMwh?: number;
  directSavings?: number;
  surplusIncome?: number;
  estimatedSavings?: number;
  estimatedSystemPrice?: number;
  netPrice?: number;
  subsidy?: number;
  paybackYears?: string;
};

export type ResponseData = {
  success: boolean;
  message: string;
  leadId?: string;
  emailSent?: boolean;
  code?: string;
  calculated?: {
    recommendedKwp: number;
    annualBillBefore: number;
    annualBillAfter: number;
    directSavings: number;
    surplusIncome: number;
    estimatedSavings: number;
    estimatedSystemPrice: number;
    subsidy: number;
    netPrice: number;
    paybackYears: string;
  };
};

export function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function sanitizeText(
  value: unknown,
  maxLength: number,
  allowNewlines = false
): string {
  if (typeof value !== 'string') return '';
  let str = value.trim().slice(0, maxLength);
  if (!allowNewlines) {
    str = str.replace(/[\r\n]+/g, ' ').replace(/\s+/g, ' ').trim();
  }
  return escapeHtml(str);
}

function validateOptionalFiniteNumber(
  value: unknown,
  fieldLabel: string,
  min: number,
  max: number
): { ok: true; value?: number } | { ok: false; error: string } {
  if (value === undefined || value === null || value === '') {
    return { ok: true, value: undefined };
  }
  if (typeof value !== 'number' || !Number.isFinite(value)) {
    return {
      ok: false,
      error: `Pole ${fieldLabel} musí obsahovať platné číslo.`,
    };
  }
  if (value < min || value > max) {
    return {
      ok: false,
      error: `Hodnota poľa ${fieldLabel} je mimo povoleného rozsahu (${min} až ${max}).`,
    };
  }
  return { ok: true, value };
}

async function dispatchOptionalWebhook(lead: LeadRecord): Promise<void> {
  const webhookUrl = process.env.LEAD_WEBHOOK_URL?.trim();
  if (!webhookUrl) return;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), WEBHOOK_TIMEOUT_MS);

  try {
    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        content: `**Nový dopyt pre Marvol s.r.o.**\n**ID:** ${lead.id}\n**Meno:** ${lead.name}\n**Tel:** ${lead.phone}\n**E-mail:** ${lead.email || 'Nezadané'}\n**Lokalita:** ${lead.city || 'Nezadané'}\n**Služba:** ${lead.service || 'Nezadané'}\n**Zdroj:** ${lead.source}\n**Výkon:** ${lead.recommendedKwp ?? '-'} kWp | **Úspora:** ${lead.estimatedSavings ?? '-'} €/rok\n**Investícia po dotácii:** ${lead.netPrice ?? '-'} € | **Dotácia:** ${lead.subsidy !== undefined ? `${lead.subsidy} €` : '-'} | **Návratnosť:** ${lead.paybackYears ? `${lead.paybackYears} r.` : '-'}`,
      }),
      signal: controller.signal,
    });

    if (!response.ok) {
      console.warn(
        `[LEAD_WEBHOOK_WARNING] leadId=${lead.id} status=${response.status}`
      );
    }
  } catch (err) {
    const code =
      err instanceof Error && err.name === 'AbortError'
        ? 'WEBHOOK_TIMEOUT'
        : 'WEBHOOK_NETWORK_ERROR';
    console.warn(`[LEAD_WEBHOOK_WARNING] leadId=${lead.id} code=${code}`);
  } finally {
    clearTimeout(timer);
  }
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<ResponseData>
) {
  // 1. Origin & CORS preflight enforcement
  const originResult = enforceApiOrigin(req, res, 'POST, OPTIONS');
  if (originResult.handled) return;

  if (req.method !== 'POST') {
    res.setHeader('Allow', ['POST', 'OPTIONS']);
    return res.status(405).json({
      success: false,
      message: 'Metóda nie je povolená. Povolená metóda je výhradne POST.',
    });
  }

  // 2. Payload size enforcement (413)
  if (!enforcePayloadSizeLimit(req, res, MAX_LEAD_PAYLOAD_BYTES)) {
    return;
  }

  // 3. Distributed / bounded rate limiting (spoof-resistant client IP)
  const clientIp = getTrustedClientIp(req);
  const rateLimit = await checkRateLimit({
    namespace: 'lead',
    identifier: clientIp,
    limit: LEAD_RATE_LIMIT_MAX,
    windowMs: LEAD_RATE_LIMIT_WINDOW_MS,
  });

  res.setHeader('X-RateLimit-Limit', String(rateLimit.limit));
  res.setHeader('X-RateLimit-Remaining', String(rateLimit.remaining));

  if (!rateLimit.allowed) {
    res.setHeader('Retry-After', String(rateLimit.retryAfterSeconds));
    return res.status(429).json({
      success: false,
      code: 'RATE_LIMITED',
      message:
        'Príliš veľa požiadaviek. Skúste to prosím znova o niekoľko minút alebo nám zavolajte na +421 908 403 042.',
    });
  }

  try {
    if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) {
      return res.status(400).json({
        success: false,
        code: 'INVALID_BODY',
        message: 'Neplatný formát odoslaných údajov.',
      });
    }

    const body = req.body as LeadRequestBody;
    const {
      name,
      phone,
      email,
      city,
      service,
      message,
      source = 'website',
      b_url,
      honeypot,
      propertyType,
      annualMwh,
      annualKwh,
      monthlyBill,
      hasBattery,
      hasEV,
      hasSubsidyBonus,
      recommendedKwp,
      estimatedSavings,
      netPrice,
      subsidy,
    } = body;

    // 4. Honeypot Bot Trap: Silently return 200 OK without emailing or logging PII
    const botField = (b_url || honeypot || '').toString().trim();
    if (botField.length > 0) {
      console.warn('[LEAD_HONEYPOT_TRAPPED] trapped=true');
      return res.status(200).json({
        success: true,
        emailSent: true,
        message: 'Ďakujeme! Váš dopyt bol úspešne zaregistrovaný.',
        leadId: `BOT-TRAP-${Date.now()}`,
      });
    }

    // 5. Strict contact field validation
    if (
      !name ||
      typeof name !== 'string' ||
      name.trim().length < 2 ||
      name.trim().length > 100
    ) {
      return res.status(400).json({
        success: false,
        code: 'INVALID_NAME',
        message:
          'Meno a priezvisko sú povinné a musia mať aspoň 2 a najviac 100 znakov.',
      });
    }

    if (!isValidPhone(phone)) {
      return res.status(400).json({
        success: false,
        code: 'INVALID_PHONE',
        message:
          'Zadajte platné telefónne číslo (9 až 15 číslic, napr. +421 908 403 042).',
      });
    }

    if (email !== undefined && email !== null && String(email).trim().length > 0) {
      if (!isValidEmail(email)) {
        return res.status(400).json({
          success: false,
          code: 'INVALID_EMAIL',
          message: 'Zadajte platnú e-mailovú adresu (napr. meno@domena.sk).',
        });
      }
    }

    // 6. Strict propertyType & boolean validation
    let validatedPropertyType: PropertyType | undefined;
    if (propertyType !== undefined && propertyType !== null && propertyType !== '') {
      if (propertyType !== 'home' && propertyType !== 'business') {
        return res.status(400).json({
          success: false,
          code: 'INVALID_PROPERTY_TYPE',
          message: 'Neplatný typ objektu. Povolené hodnoty sú home alebo business.',
        });
      }
      validatedPropertyType = propertyType;
    }

    if (hasBattery !== undefined && typeof hasBattery !== 'boolean') {
      return res.status(400).json({
        success: false,
        code: 'INVALID_BOOLEAN',
        message: 'Neplatná hodnota parametra batérie.',
      });
    }
    if (hasEV !== undefined && typeof hasEV !== 'boolean') {
      return res.status(400).json({
        success: false,
        code: 'INVALID_BOOLEAN',
        message: 'Neplatná hodnota parametra wallboxu.',
      });
    }
    if (hasSubsidyBonus !== undefined && typeof hasSubsidyBonus !== 'boolean') {
      return res.status(400).json({
        success: false,
        code: 'INVALID_BOOLEAN',
        message: 'Neplatná hodnota parametra zvýhodnenia dotácie.',
      });
    }

    // 7. Strict numeric range validation (reject negative or absurd values with 400)
    const maxMwh =
      validatedPropertyType === 'home'
        ? CALC_LIMITS.annualMwh.maxHome
        : CALC_LIMITS.annualMwh.maxBusiness;
    const maxKwh =
      validatedPropertyType === 'home'
        ? CALC_LIMITS.annualKwh.maxHome
        : CALC_LIMITS.annualKwh.maxBusiness;
    const maxSubsidy =
      validatedPropertyType === 'business'
        ? 0
        : validatedPropertyType === 'home'
          ? CALC_LIMITS.subsidyHomeMax
          : CALC_LIMITS.subsidyHomeMax;

    const checks = [
      validateOptionalFiniteNumber(
        annualMwh,
        'ročná spotreba (MWh)',
        CALC_LIMITS.annualMwh.min,
        maxMwh
      ),
      validateOptionalFiniteNumber(
        annualKwh,
        'ročná spotreba (kWh)',
        CALC_LIMITS.annualKwh.min,
        maxKwh
      ),
      validateOptionalFiniteNumber(
        monthlyBill,
        'mesačná platba (€)',
        CALC_LIMITS.monthlyBill.min,
        CALC_LIMITS.monthlyBill.max
      ),
      validateOptionalFiniteNumber(
        recommendedKwp,
        'výkon (kWp)',
        CALC_LIMITS.recommendedKwp.min,
        CALC_LIMITS.recommendedKwp.max
      ),
      validateOptionalFiniteNumber(
        estimatedSavings,
        'ročná úspora (€)',
        CALC_LIMITS.estimatedSavings.min,
        CALC_LIMITS.estimatedSavings.max
      ),
      validateOptionalFiniteNumber(
        netPrice,
        'investícia po dotácii (€)',
        CALC_LIMITS.netPrice.min,
        CALC_LIMITS.netPrice.max
      ),
      validateOptionalFiniteNumber(subsidy, 'štátna dotácia (€)', 0, maxSubsidy),
    ];

    for (const check of checks) {
      if (!check.ok) {
        return res.status(400).json({
          success: false,
          code: 'OUT_OF_RANGE',
          message: check.error,
        });
      }
    }

    const leadId = `LEAD-${Date.now()}-${Math.floor(Math.random() * 1000)}`;

    // 8. Authoritative server-side recalculation (NEVER trust browser-supplied prices/subsidy/payback)
    const resolvedAnnualMwh = resolveAnnualMwh({
      annualMwh: typeof annualMwh === 'number' ? annualMwh : undefined,
      annualKwh: typeof annualKwh === 'number' ? annualKwh : undefined,
      monthlyBill: typeof monthlyBill === 'number' ? monthlyBill : undefined,
    });

    const effectivePropertyType: PropertyType = validatedPropertyType || 'home';
    const serverCalc =
      resolvedAnnualMwh !== undefined
        ? calculateSolarEstimate({
            propertyType: effectivePropertyType,
            annualMwh: resolvedAnnualMwh,
            hasBattery: Boolean(hasBattery),
            hasEV: Boolean(hasEV),
            hasSubsidyBonus: Boolean(hasSubsidyBonus),
          })
        : undefined;

    if (serverCalc) {
      const mismatchedFields: string[] = [];
      if (
        typeof recommendedKwp === 'number' &&
        Math.abs(recommendedKwp - serverCalc.recommendedKwp) > 0.2
      ) {
        mismatchedFields.push('recommendedKwp');
      }
      if (
        typeof estimatedSavings === 'number' &&
        Math.abs(estimatedSavings - serverCalc.estimatedSavings) > 5
      ) {
        mismatchedFields.push('estimatedSavings');
      }
      if (
        typeof netPrice === 'number' &&
        Math.abs(netPrice - serverCalc.netPrice) > 5
      ) {
        mismatchedFields.push('netPrice');
      }
      if (
        typeof subsidy === 'number' &&
        Math.abs(subsidy - serverCalc.estimatedSubsidy) > 1
      ) {
        mismatchedFields.push('subsidy');
      }
      if (mismatchedFields.length > 0) {
        console.warn(
          `[LEAD_CALC_MISMATCH] leadId=${leadId} overridden=${mismatchedFields.join(',')}`
        );
      }
    }

    const cleanSource =
      typeof source === 'string' ? sanitizeText(source, 100) : 'website';

    // For calculator submissions, build the summary purely from server-computed numbers
    const finalMessage =
      serverCalc && cleanSource === 'calculator_section'
        ? `Kalkulačka úspor Marvol (serverový prepočet): Typ: ${serverCalc.propertyType === 'home' ? 'Rodinný dom' : 'Firma'}, Ročná spotreba: ${serverCalc.annualMwh.toFixed(1)} MWh (${serverCalc.annualKwh.toLocaleString('sk-SK')} kWh/rok, cca ${serverCalc.monthlyEquivalent} €/mes), Výkon: ${serverCalc.recommendedKwp} kWp (~${serverCalc.producedMwh} MWh výroba), Odhadovaná úspora: ${serverCalc.estimatedSavings} €/rok (${serverCalc.directSavings} € vlastná spotreba + ${serverCalc.surplusIncome} € prebytky), Ročný účet: ${serverCalc.annualBillBefore} € → ${serverCalc.annualBillAfter} € s FVE, Batéria: ${serverCalc.hasBattery ? 'Áno' : 'Nie'}, EV Wallbox: ${serverCalc.hasEV ? 'Áno' : 'Nie'}, Zvýhodnenie +15 %: ${serverCalc.hasSubsidyBonus ? 'Áno (575 €/kW)' : 'Nie (500 €/kW)'}, Štátna dotácia SIEA: ${serverCalc.estimatedSubsidy} €, Návratnosť: ${serverCalc.paybackYears} roka, Cena po dotácii: od ${serverCalc.netPrice.toLocaleString('sk-SK')} €.`
        : message && typeof message === 'string'
          ? sanitizeText(message, 3000, true)
          : '';

    const newLead: LeadRecord = {
      id: leadId,
      timestamp: new Date().toISOString(),
      name: sanitizeText(name, 100),
      phone: phone.replace(/[\r\n]+/g, '').trim(),
      email:
        email && typeof email === 'string'
          ? email.replace(/[\r\n\s]+/g, '').trim()
          : '',
      city: city && typeof city === 'string' ? sanitizeText(city, 150) : '',
      service:
        service && typeof service === 'string' ? sanitizeText(service, 100) : '',
      message: finalMessage,
      source: cleanSource,
      ...(serverCalc
        ? {
            propertyType: serverCalc.propertyType,
            annualMwh: serverCalc.annualMwh,
            annualKwh: serverCalc.annualKwh,
            monthlyBill: serverCalc.monthlyEquivalent,
            annualBillBefore: serverCalc.annualBillBefore,
            annualBillAfter: serverCalc.annualBillAfter,
            hasBattery: serverCalc.hasBattery,
            hasEV: serverCalc.hasEV,
            hasSubsidyBonus: serverCalc.hasSubsidyBonus,
            recommendedKwp: serverCalc.recommendedKwp,
            producedMwh: serverCalc.producedMwh,
            directSavings: serverCalc.directSavings,
            surplusIncome: serverCalc.surplusIncome,
            estimatedSavings: serverCalc.estimatedSavings,
            estimatedSystemPrice: serverCalc.estimatedSystemPrice,
            netPrice: serverCalc.netPrice,
            subsidy: serverCalc.estimatedSubsidy,
            paybackYears: serverCalc.paybackYears,
          }
        : {}),
    };

    // 9. Fail loud (5xx) when persistent email delivery is not configured
    const emailConfig = getEmailConfigurationStatus();
    if (!emailConfig.configured) {
      recordEmailAttemptResult(false, 'NO_EMAIL_PROVIDER_CONFIGURED');
      console.error(
        `[LEAD_DELIVERY_UNCONFIGURED] leadId=${leadId} code=NO_EMAIL_PROVIDER_CONFIGURED`
      );
      return res.status(503).json({
        success: false,
        emailSent: false,
        code: 'DELIVERY_NOT_CONFIGURED',
        message: `Dopyt sa momentálne nepodarilo elektronicky odoslať. Zavolajte nám prosím priamo na ${COMPANY_DETAILS.contact.phone} alebo napíšte na ${COMPANY_DETAILS.contact.email}.`,
      });
    }

    // 10. Dispatch email notification and NEVER return success if email fails
    const emailResult = await sendLeadNotificationEmail(newLead);
    if (!emailResult.success) {
      console.error(
        `[LEAD_DELIVERY_FAILED] leadId=${leadId} provider=${emailResult.provider || 'none'} code=${emailResult.error || 'UNKNOWN'}`
      );
      return res.status(502).json({
        success: false,
        emailSent: false,
        code: 'EMAIL_DELIVERY_FAILED',
        message: `Dopyt sa nepodarilo doručiť e-mailom. Zavolajte nám prosím priamo na ${COMPANY_DETAILS.contact.phone} alebo napíšte na ${COMPANY_DETAILS.contact.email}.`,
      });
    }

    // 11. Optional CRM/notification webhook (with strict 5s timeout, non-blocking)
    await dispatchOptionalWebhook(newLead);

    return res.status(200).json({
      success: true,
      message: 'Ďakujeme! Váš dopyt bol úspešne odoslaný.',
      leadId,
      emailSent: true,
      ...(serverCalc
        ? {
            calculated: {
              recommendedKwp: serverCalc.recommendedKwp,
              annualBillBefore: serverCalc.annualBillBefore,
              annualBillAfter: serverCalc.annualBillAfter,
              directSavings: serverCalc.directSavings,
              surplusIncome: serverCalc.surplusIncome,
              estimatedSavings: serverCalc.estimatedSavings,
              estimatedSystemPrice: serverCalc.estimatedSystemPrice,
              subsidy: serverCalc.estimatedSubsidy,
              netPrice: serverCalc.netPrice,
              paybackYears: serverCalc.paybackYears,
            },
          }
        : {}),
    });
  } catch (error) {
    const code = error instanceof Error ? error.name : 'UNEXPECTED_ERROR';
    console.error(`[LEAD_HANDLER_ERROR] code=${code}`);
    return res.status(500).json({
      success: false,
      emailSent: false,
      code: 'SERVER_ERROR',
      message: `Nastala technická chyba pri odosielaní dopytu. Zavolajte nám prosím na ${COMPANY_DETAILS.contact.phone} alebo napíšte na ${COMPANY_DETAILS.contact.email}.`,
    });
  }
}
