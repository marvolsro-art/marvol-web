import nodemailer from 'nodemailer';
import { COMPANY_DETAILS } from '../constants/company';
import { recordEmailAttemptResult } from './health-state';
import type { LeadRecord } from '../pages/api/lead';

export interface EmailDispatchResult {
  success: boolean;
  provider?: 'resend' | 'smtp';
  messageId?: string;
  error?: string;
}

export interface EmailConfigurationStatus {
  configured: boolean;
  providers: Array<'resend' | 'smtp'>;
}

const RESEND_TIMEOUT_MS = 8_000;
const SMTP_CONNECTION_TIMEOUT_MS = 8_000;
const SMTP_GREETING_TIMEOUT_MS = 8_000;
const SMTP_SOCKET_TIMEOUT_MS = 10_000;

export function getEmailConfigurationStatus(): EmailConfigurationStatus {
  const providers: Array<'resend' | 'smtp'> = [];

  if (process.env.RESEND_API_KEY && process.env.RESEND_API_KEY.trim().length > 0) {
    providers.push('resend');
  }

  if (
    process.env.SMTP_HOST &&
    process.env.SMTP_HOST.trim().length > 0 &&
    process.env.SMTP_USER &&
    process.env.SMTP_USER.trim().length > 0 &&
    process.env.SMTP_PASS &&
    process.env.SMTP_PASS.trim().length > 0
  ) {
    providers.push('smtp');
  }

  return {
    configured: providers.length > 0,
    providers,
  };
}

export function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Strips carriage returns and newlines (\r, \n) to prevent SMTP header injection (CWE-93 / CWE-113)
 */
export function sanitizeEmailSubject(subject: string): string {
  if (typeof subject !== 'string') return '';
  return subject.replace(/[\r\n]+/g, ' ').replace(/\s+/g, ' ').trim();
}

function formatEur(value?: number): string {
  if (typeof value !== 'number' || Number.isNaN(value)) return '-';
  return `${value.toLocaleString('sk-SK')} €`;
}

/**
 * Builds HTML email for Marvol sales team using server-verified calculation data.
 */
export function buildLeadNotificationHtml(lead: LeadRecord): string {
  const isCalculatorLead =
    lead.recommendedKwp !== undefined ||
    lead.estimatedSavings !== undefined ||
    lead.netPrice !== undefined;

  const sanitizedPhone = lead.phone.replace(/[^\d+]/g, '');
  const quickCallUrl = `tel:${sanitizedPhone}`;
  const quickMailUrl = lead.email
    ? `mailto:${encodeURIComponent(lead.email)}?subject=Marvol%20s.r.o.%20-%20Odpoved%20na%20dopyt`
    : '';

  const safeName = escapeHtml(lead.name);
  const safePhone = escapeHtml(lead.phone);
  const safeEmail = lead.email ? escapeHtml(lead.email) : '';
  const safeCity = lead.city ? escapeHtml(lead.city) : '';
  const safeService = lead.service ? escapeHtml(lead.service) : '';
  const safeSource = escapeHtml(lead.source);
  const safeMessage = lead.message
    ? escapeHtml(lead.message).replace(/\n/g, '<br/>')
    : '';

  return `
<!DOCTYPE html>
<html lang="sk">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Nový dopyt pre Marvol s.r.o.</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #0b0f19; margin: 0; padding: 24px 12px; color: #0f172a; }
    .card { max-width: 620px; margin: 0 auto; background: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 10px 25px rgba(0,0,0,0.15); border: 1px solid #e2e8f0; }
    .header { background: linear-gradient(135deg, #020617 0%, #0f172a 100%); padding: 32px 28px; text-align: left; border-bottom: 3px solid #f59e0b; }
    .brand-pill { display: inline-block; background: rgba(245, 158, 11, 0.15); color: #f59e0b; border: 1px solid rgba(245, 158, 11, 0.3); font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px; padding: 4px 10px; border-radius: 6px; margin-bottom: 12px; }
    .header h1 { margin: 0 0 6px 0; font-size: 24px; color: #ffffff; font-weight: 900; letter-spacing: -0.5px; }
    .header p { margin: 0; font-size: 13px; color: #94a3b8; }
    .content { padding: 28px; }
    .section-title { font-size: 14px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.5px; color: #0f172a; margin: 24px 0 12px 0; padding-bottom: 6px; border-bottom: 2px solid #f1f5f9; }
    .section-title:first-child { margin-top: 0; }
    .table-data { width: 100%; border-collapse: collapse; margin-bottom: 16px; }
    .table-data td { padding: 10px 12px; border-bottom: 1px solid #f1f5f9; font-size: 14px; }
    .table-data td.label { font-weight: 600; color: #64748b; width: 42%; }
    .table-data td.value { font-weight: 700; color: #0f172a; }
    .kpi-grid { display: table; width: 100%; margin: 16px 0; border-spacing: 8px; border-collapse: separate; }
    .kpi-cell { display: table-cell; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 14px; text-align: center; width: 33.33%; }
    .kpi-num { font-size: 20px; font-weight: 900; color: #0f172a; margin-top: 4px; }
    .kpi-sub { font-size: 11px; font-weight: 600; color: #64748b; text-transform: uppercase; }
    .kpi-amber { color: #d97706; }
    .kpi-emerald { color: #059669; }
    .note-box { background: #f8fafc; border-left: 4px solid #f59e0b; padding: 16px; border-radius: 8px; margin: 16px 0; font-size: 14px; line-height: 1.5; color: #334155; }
    .actions { margin-top: 28px; padding-top: 20px; border-top: 1px solid #e2e8f0; text-align: center; }
    .btn { display: inline-block; padding: 14px 24px; border-radius: 10px; font-size: 14px; font-weight: 800; text-decoration: none; margin: 4px 6px; }
    .btn-call { background: #f59e0b; color: #020617; }
    .btn-mail { background: #0f172a; color: #ffffff; }
    .footer { background: #f8fafc; padding: 20px 28px; text-align: center; font-size: 12px; color: #94a3b8; border-top: 1px solid #e2e8f0; }
  </style>
</head>
<body>
  <div class="card">
    <div class="header">
      <div class="brand-pill">Nový dopyt z webu</div>
      <h1>${safeName}</h1>
      <p>Prijaté: ${new Date(lead.timestamp).toLocaleString('sk-SK', { timeZone: 'Europe/Bratislava' })} • ID: ${escapeHtml(lead.id)}</p>
    </div>

    <div class="content">
      <div class="section-title">Kontaktné údaje zákazníka</div>
      <table class="table-data">
        <tr>
          <td class="label">Meno a priezvisko</td>
          <td class="value">${safeName}</td>
        </tr>
        <tr>
          <td class="label">Telefónne číslo</td>
          <td class="value"><a href="${quickCallUrl}" style="color: #d97706; text-decoration: none; font-weight: 800;">${safePhone}</a></td>
        </tr>
        <tr>
          <td class="label">E-mail</td>
          <td class="value">${safeEmail ? `<a href="${quickMailUrl}" style="color: #0284c7; text-decoration: none;">${safeEmail}</a>` : '<span style="color:#94a3b8; font-weight:normal;">Nezadaný</span>'}</td>
        </tr>
        <tr>
          <td class="label">Mesto / Lokalita</td>
          <td class="value">${safeCity || '<span style="color:#94a3b8; font-weight:normal;">Nezadaná</span>'}</td>
        </tr>
        <tr>
          <td class="label">Kategória / Služba</td>
          <td class="value">${safeService || '<span style="color:#94a3b8; font-weight:normal;">Všeobecný dopyt</span>'}</td>
        </tr>
        <tr>
          <td class="label">Zdroj na webe</td>
          <td class="value"><code style="background:#f1f5f9; padding:2px 6px; border-radius:4px; font-size:12px;">${safeSource}</code></td>
        </tr>
      </table>

      ${isCalculatorLead ? `
      <div class="section-title">Parametre solárnej kalkulácie (overené serverom)</div>
      <div class="kpi-grid">
        <div class="kpi-cell">
          <div class="kpi-sub">Výkon FVE</div>
          <div class="kpi-num">${lead.recommendedKwp !== undefined ? `${lead.recommendedKwp} kWp` : '-'}</div>
        </div>
        <div class="kpi-cell">
          <div class="kpi-sub">Ročná úspora</div>
          <div class="kpi-num kpi-emerald">${formatEur(lead.estimatedSavings)}/rok</div>
        </div>
        <div class="kpi-cell">
          <div class="kpi-sub">Dotácia SIEA</div>
          <div class="kpi-num kpi-amber">${lead.subsidy !== undefined ? formatEur(lead.subsidy) : '-'}</div>
        </div>
      </div>

      <table class="table-data" style="margin-top: 8px;">
        <tr>
          <td class="label">Typ objektu</td>
          <td class="value">${lead.propertyType === 'business' ? 'Firma / Objekt' : 'Rodinný dom'}</td>
        </tr>
        <tr>
          <td class="label">Ročná spotreba</td>
          <td class="value">${lead.annualMwh !== undefined ? `${lead.annualMwh.toFixed(1)} MWh (${(lead.annualKwh ?? Math.round(lead.annualMwh * 1000)).toLocaleString('sk-SK')} kWh)` : '-'}</td>
        </tr>
        <tr>
          <td class="label">Ročný účet (pred → s FVE)</td>
          <td class="value">${lead.annualBillBefore !== undefined && lead.annualBillAfter !== undefined ? `${formatEur(lead.annualBillBefore)} → ${formatEur(lead.annualBillAfter)}` : '-'}</td>
        </tr>
        <tr>
          <td class="label">Zloženie úspory (vlastná + prebytky)</td>
          <td class="value">${lead.directSavings !== undefined && lead.surplusIncome !== undefined ? `${formatEur(lead.directSavings)} + ${formatEur(lead.surplusIncome)}` : '-'}</td>
        </tr>
        <tr>
          <td class="label">Odhadovaná cena pred dotáciou</td>
          <td class="value">${formatEur(lead.estimatedSystemPrice)}</td>
        </tr>
        <tr>
          <td class="label">Investícia po dotácii</td>
          <td class="value" style="color: #0f172a; font-size: 16px;">${formatEur(lead.netPrice)}</td>
        </tr>
        <tr>
          <td class="label">Odhadovaná návratnosť</td>
          <td class="value">${lead.paybackYears ? `${escapeHtml(lead.paybackYears)} roka` : '-'}</td>
        </tr>
        <tr>
          <td class="label">Mesačný účet za elektrinu</td>
          <td class="value">${lead.monthlyBill ? `${lead.monthlyBill} € / mesiac` : '-'}</td>
        </tr>
        <tr>
          <td class="label">Batériové úložisko BESS</td>
          <td class="value">${lead.hasBattery ? 'Áno (Hybridný systém)' : 'Nie (On-Grid)'}</td>
        </tr>
        <tr>
          <td class="label">EV Wallbox (nabíjanie auta)</td>
          <td class="value">${lead.hasEV ? 'Áno' : 'Nie'}</td>
        </tr>
        <tr>
          <td class="label">Zvýhodnenie dotácie +15 %</td>
          <td class="value">${lead.hasSubsidyBonus ? 'Áno (575 €/kW)' : 'Nie (500 €/kW)'}</td>
        </tr>
      </table>
      ` : ''}

      ${safeMessage ? `
      <div class="section-title">Poznámka / Správa od klienta</div>
      <div class="note-box">
        ${safeMessage}
      </div>
      ` : ''}

      <div class="actions">
        <a href="${quickCallUrl}" class="btn btn-call">Zavolať zákazníkovi</a>
        ${lead.email ? `<a href="${quickMailUrl}" class="btn btn-mail">Odpovedať na e-mail</a>` : ''}
      </div>
    </div>

    <div class="footer">
      Marvol s.r.o. Lead Management System • Chotárna 3394/6, 038 61 Vrútky<br/>
      Fotovoltika, BESS a elektroinštalácie • Pomoc s vybavením dotácií Zelená domácnostiam &amp; Zelená podnikom
    </div>
  </div>
</body>
</html>
  `.trim();
}

export function buildLeadNotificationPlainText(lead: LeadRecord): string {
  const lines: string[] = [
    `=== NOVÝ DOPYT PRE MARVOL S.R.O. ===`,
    `ID dopytu: ${lead.id}`,
    `Prijaté: ${new Date(lead.timestamp).toLocaleString('sk-SK', { timeZone: 'Europe/Bratislava' })}`,
    ``,
    `KONTAKTNÉ ÚDAJE ZÁKAZNÍKA:`,
    `- Meno a priezvisko: ${lead.name}`,
    `- Telefón: ${lead.phone}`,
    `- E-mail: ${lead.email || 'Nezadaný'}`,
    `- Mesto / Lokalita: ${lead.city || 'Nezadaná'}`,
    `- Kategória / Služba: ${lead.service || 'Všeobecný'}`,
    `- Zdroj: ${lead.source}`,
  ];

  if (
    lead.recommendedKwp !== undefined ||
    lead.estimatedSavings !== undefined ||
    lead.netPrice !== undefined
  ) {
    lines.push(
      ``,
      `PARAMETRE KALKULÁCIE (OVERENÉ SERVEROM):`,
      `- Typ objektu: ${lead.propertyType === 'business' ? 'Firma / Objekt' : 'Rodinný dom'}`,
      `- Ročná spotreba: ${lead.annualMwh !== undefined ? `${lead.annualMwh.toFixed(1)} MWh` : '-'}`,
      `- Odporúčaný výkon FVE: ${lead.recommendedKwp !== undefined ? `${lead.recommendedKwp} kWp` : '-'}`,
      `- Odhadovaná ročná úspora: ${lead.estimatedSavings !== undefined ? `${lead.estimatedSavings} € / rok` : '-'}${lead.directSavings !== undefined && lead.surplusIncome !== undefined ? ` (${lead.directSavings} € vlastná spotreba + ${lead.surplusIncome} € prebytky)` : ''}`,
      `- Ročný účet s FVE: ${lead.annualBillAfter !== undefined ? `${lead.annualBillAfter} € / rok (pred FVE ${lead.annualBillBefore ?? '-'} €)` : '-'}`,
      `- Cena pred dotáciou: ${lead.estimatedSystemPrice !== undefined ? `${lead.estimatedSystemPrice} €` : '-'}`,
      `- Štátna dotácia SIEA: ${lead.subsidy !== undefined ? `${lead.subsidy} €` : '-'}`,
      `- Investícia po dotácii: ${lead.netPrice !== undefined ? `${lead.netPrice} €` : '-'}`,
      `- Odhadovaná návratnosť: ${lead.paybackYears ? `${lead.paybackYears} roka` : '-'}`,
      `- Mesačná platba za elektrinu: ${lead.monthlyBill ? `${lead.monthlyBill} €` : '-'}`,
      `- Batéria: ${lead.hasBattery ? 'Áno' : 'Nie'}`,
      `- EV Wallbox: ${lead.hasEV ? 'Áno' : 'Nie'}`,
      `- Zvýhodnenie dotácie +15 %: ${lead.hasSubsidyBonus ? 'Áno' : 'Nie'}`
    );
  }

  if (lead.message) {
    lines.push(``, `POZNÁMKA / SPRÁVA OD KLIENTA:`, lead.message);
  }

  lines.push(``, `---`, `Marvol s.r.o. - robíme svet zelenším`);
  return lines.join('\n');
}

/**
 * Dispatches lead email notification via available provider with strict timeouts
 * and PII-free error logging:
 * 1. Resend (HTTP REST API)
 * 2. SMTP (Nodemailer)
 */
export async function sendLeadNotificationEmail(
  lead: LeadRecord
): Promise<EmailDispatchResult> {
  const recipientEmail =
    process.env.NOTIFICATION_EMAIL ||
    process.env.LEAD_RECIPIENT_EMAIL ||
    COMPANY_DETAILS.contact.email;

  const rawSubject = `Nový dopyt: ${lead.name} (${lead.service || 'Fotovoltika'}) [${lead.phone}]`;
  const subject = sanitizeEmailSubject(rawSubject);
  const cleanReplyTo = lead.email
    ? lead.email.replace(/[\r\n\s]+/g, '').trim()
    : undefined;
  const htmlContent = buildLeadNotificationHtml(lead);
  const plainTextContent = buildLeadNotificationPlainText(lead);

  let lastErrorCode: string | undefined;

  // METHOD 1: Resend HTTP REST API
  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  if (resendApiKey) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), RESEND_TIMEOUT_MS);

    try {
      const fromEmail =
        process.env.RESEND_FROM?.trim() || 'Marvol Web <onboarding@resend.dev>';

      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${resendApiKey}`,
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [recipientEmail],
          reply_to: cleanReplyTo || undefined,
          subject,
          html: htmlContent,
          text: plainTextContent,
        }),
        signal: controller.signal,
      });

      let data: { id?: string; name?: string } | null = null;
      try {
        data = (await response.json()) as { id?: string; name?: string };
      } catch {
        data = null;
      }

      if (response.ok && data?.id) {
        recordEmailAttemptResult(true);
        return {
          success: true,
          provider: 'resend',
          messageId: data.id,
        };
      }

      lastErrorCode = `RESEND_HTTP_${response.status}`;
      console.error(
        `[EMAIL_RESEND_ERROR] leadId=${lead.id} status=${response.status} type=${data?.name || 'unknown'}`
      );
    } catch (err: unknown) {
      const isTimeout =
        err instanceof Error && err.name === 'AbortError';
      lastErrorCode = isTimeout ? 'RESEND_TIMEOUT' : 'RESEND_NETWORK_ERROR';
      console.error(
        `[EMAIL_RESEND_FETCH_ERROR] leadId=${lead.id} code=${lastErrorCode}`
      );
    } finally {
      clearTimeout(timer);
    }
  }

  // METHOD 2: Custom SMTP (Nodemailer)
  const smtpHost = process.env.SMTP_HOST?.trim();
  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.trim();

  if (smtpHost && smtpUser && smtpPass) {
    try {
      const smtpPort = parseInt(process.env.SMTP_PORT || '465', 10);
      const smtpSecure =
        process.env.SMTP_SECURE !== undefined
          ? process.env.SMTP_SECURE === 'true'
          : smtpPort === 465;

      const fromAddress =
        process.env.SMTP_FROM?.trim() || `Marvol s.r.o. <${smtpUser}>`;

      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: smtpPort,
        secure: smtpSecure,
        connectionTimeout: SMTP_CONNECTION_TIMEOUT_MS,
        greetingTimeout: SMTP_GREETING_TIMEOUT_MS,
        socketTimeout: SMTP_SOCKET_TIMEOUT_MS,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
        tls: {
          rejectUnauthorized: true,
        },
      });

      const info = await transporter.sendMail({
        from: fromAddress,
        to: recipientEmail,
        replyTo: cleanReplyTo || undefined,
        subject,
        text: plainTextContent,
        html: htmlContent,
      });

      recordEmailAttemptResult(true);
      return {
        success: true,
        provider: 'smtp',
        messageId: info.messageId,
      };
    } catch (err: unknown) {
      const errCode =
        err && typeof err === 'object' && 'code' in err && typeof err.code === 'string'
          ? `SMTP_${err.code}`
          : 'SMTP_DELIVERY_ERROR';
      lastErrorCode = errCode;
      console.error(`[EMAIL_SMTP_ERROR] leadId=${lead.id} code=${errCode}`);
      recordEmailAttemptResult(false, errCode);
      return {
        success: false,
        provider: 'smtp',
        error: errCode,
      };
    }
  }

  const finalError = lastErrorCode || 'NO_EMAIL_PROVIDER_CONFIGURED';
  recordEmailAttemptResult(false, finalError);
  console.error(
    `[EMAIL_SERVICE_UNAVAILABLE] leadId=${lead.id} code=${finalError}`
  );

  return {
    success: false,
    error: finalError,
  };
}
