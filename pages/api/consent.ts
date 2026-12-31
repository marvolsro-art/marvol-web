import type { NextApiRequest, NextApiResponse } from 'next';
import {
  enforceApiOrigin,
  enforcePayloadSizeLimit,
  getTrustedClientIp,
} from '../../lib/api-security';
import { recordConsentAttemptResult } from '../../lib/health-state';
import {
  checkRateLimit,
  getRateLimitBackendConfig,
} from '../../lib/rate-limit';

export const config = {
  api: {
    bodyParser: {
      sizeLimit: '4kb',
    },
  },
};

const MAX_CONSENT_PAYLOAD_BYTES = 4 * 1024;
const CONSENT_RATE_LIMIT_MAX = 20;
const CONSENT_RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const CONSENT_PERSIST_TIMEOUT_MS = 5_000;

export interface ConsentRecord {
  consentId: string;
  timestamp: string;
  action: 'accept_all' | 'reject_all' | 'custom' | 'revoke';
  version: string;
  preferences: {
    necessary: boolean;
    preferences: boolean;
    analytics: boolean;
    marketing: boolean;
  };
  userAgent?: string;
  anonymizedIp?: string;
}

export type ConsentResponse = {
  success: boolean;
  message: string;
  code?: string;
  consentId?: string;
  recordedAt?: string;
};

function maskIp(rawIp: string): string {
  if (!rawIp || rawIp === 'unknown') return 'anonymized';
  if (rawIp.includes('.')) {
    const parts = rawIp.split('.');
    if (parts.length === 4) {
      return `${parts[0]}.${parts[1]}.${parts[2]}.0`;
    }
  }
  if (rawIp.includes(':')) {
    const parts = rawIp.split(':');
    return `${parts.slice(0, 3).join(':')}::0`;
  }
  return 'anonymized';
}

export function getConsentStorageConfig(): {
  configured: boolean;
  provider: 'upstash-redis' | 'webhook' | 'none';
} {
  const redisConfig = getRateLimitBackendConfig();
  if (redisConfig.distributed && redisConfig.restUrl && redisConfig.restToken) {
    return { configured: true, provider: 'upstash-redis' };
  }
  if (
    process.env.CONSENT_WEBHOOK_URL &&
    process.env.CONSENT_WEBHOOK_URL.trim().length > 0
  ) {
    return { configured: true, provider: 'webhook' };
  }
  return { configured: false, provider: 'none' };
}

async function persistConsentRecord(
  record: ConsentRecord
): Promise<{ ok: true } | { ok: false; code: string }> {
  const redisConfig = getRateLimitBackendConfig();

  // Option A: Upstash / Vercel KV REST list persistence
  if (redisConfig.distributed && redisConfig.restUrl && redisConfig.restToken) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), CONSENT_PERSIST_TIMEOUT_MS);

    try {
      const response = await fetch(`${redisConfig.restUrl}/pipeline`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${redisConfig.restToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify([
          ['LPUSH', 'marvol:consent_logs', JSON.stringify(record)],
          ['LTRIM', 'marvol:consent_logs', '0', '9999'],
        ]),
        signal: controller.signal,
      });

      if (!response.ok) {
        return { ok: false, code: `CONSENT_REDIS_HTTP_${response.status}` };
      }
      return { ok: true };
    } catch (err) {
      const code =
        err instanceof Error && err.name === 'AbortError'
          ? 'CONSENT_REDIS_TIMEOUT'
          : 'CONSENT_REDIS_ERROR';
      return { ok: false, code };
    } finally {
      clearTimeout(timer);
    }
  }

  // Option B: Dedicated Consent Audit Webhook
  const webhookUrl = process.env.CONSENT_WEBHOOK_URL?.trim();
  if (webhookUrl) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), CONSENT_PERSIST_TIMEOUT_MS);

    try {
      const headers: Record<string, string> = {
        'Content-Type': 'application/json',
      };
      const webhookSecret = process.env.CONSENT_WEBHOOK_SECRET?.trim();
      if (webhookSecret) {
        headers.Authorization = `Bearer ${webhookSecret}`;
      }

      const response = await fetch(webhookUrl, {
        method: 'POST',
        headers,
        body: JSON.stringify(record),
        signal: controller.signal,
      });

      if (!response.ok) {
        return { ok: false, code: `CONSENT_WEBHOOK_HTTP_${response.status}` };
      }
      return { ok: true };
    } catch (err) {
      const code =
        err instanceof Error && err.name === 'AbortError'
          ? 'CONSENT_WEBHOOK_TIMEOUT'
          : 'CONSENT_WEBHOOK_ERROR';
      return { ok: false, code };
    } finally {
      clearTimeout(timer);
    }
  }

  return { ok: false, code: 'CONSENT_STORAGE_NOT_CONFIGURED' };
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<ConsentResponse>
) {
  // 1. Origin & CORS preflight enforcement (same rules as /api/lead)
  const originResult = enforceApiOrigin(req, res, 'POST, OPTIONS');
  if (originResult.handled) return;

  if (req.method !== 'POST') {
    res.setHeader('Allow', ['POST', 'OPTIONS']);
    return res.status(405).json({
      success: false,
      message: 'Method Not Allowed. Použite metódu POST.',
    });
  }

  // 2. Payload size limit (413)
  if (!enforcePayloadSizeLimit(req, res, MAX_CONSENT_PAYLOAD_BYTES)) {
    return;
  }

  // 3. Distributed / bounded rate limiting (spoof-resistant IP)
  const rawIp = getTrustedClientIp(req);
  const rateLimit = await checkRateLimit({
    namespace: 'consent',
    identifier: rawIp,
    limit: CONSENT_RATE_LIMIT_MAX,
    windowMs: CONSENT_RATE_LIMIT_WINDOW_MS,
  });

  res.setHeader('X-RateLimit-Limit', String(rateLimit.limit));
  res.setHeader('X-RateLimit-Remaining', String(rateLimit.remaining));

  if (!rateLimit.allowed) {
    res.setHeader('Retry-After', String(rateLimit.retryAfterSeconds));
    return res.status(429).json({
      success: false,
      code: 'RATE_LIMITED',
      message: 'Príliš veľa požiadaviek. Skúste to znova o niekoľko minút.',
    });
  }

  if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) {
    return res.status(400).json({
      success: false,
      code: 'INVALID_BODY',
      message: 'Neplatný formát tela požiadavky.',
    });
  }

  const { consentId, action, version, preferences } = req.body as {
    consentId?: unknown;
    action?: unknown;
    version?: unknown;
    preferences?: Record<string, unknown>;
  };

  if (
    !consentId ||
    typeof consentId !== 'string' ||
    consentId.trim().length < 8 ||
    consentId.trim().length > 64 ||
    !/^[a-zA-Z0-9_-]+$/.test(consentId.trim())
  ) {
    return res.status(400).json({
      success: false,
      code: 'INVALID_CONSENT_ID',
      message: 'Neplatný alebo chýbajúci identifikátor súhlasu (consentId).',
    });
  }

  const validActions = ['accept_all', 'reject_all', 'custom', 'revoke'] as const;
  if (
    typeof action !== 'string' ||
    !(validActions as readonly string[]).includes(action)
  ) {
    return res.status(400).json({
      success: false,
      code: 'INVALID_ACTION',
      message: 'Neplatná akcia súhlasu (action).',
    });
  }

  const record: ConsentRecord = {
    consentId: consentId.trim(),
    timestamp: new Date().toISOString(),
    action: action as ConsentRecord['action'],
    version:
      typeof version === 'string' ? version.trim().slice(0, 20) || 'v2.0' : 'v2.0',
    preferences: {
      necessary: true,
      preferences: Boolean(preferences?.preferences),
      analytics: Boolean(preferences?.analytics),
      marketing: Boolean(preferences?.marketing),
    },
    userAgent:
      typeof req.headers['user-agent'] === 'string'
        ? req.headers['user-agent'].slice(0, 200)
        : undefined,
    anonymizedIp: maskIp(rawIp),
  };

  // 4. Require persistent serverless storage (NO local data/*.json fallback on serverless)
  const storageConfig = getConsentStorageConfig();
  if (!storageConfig.configured) {
    recordConsentAttemptResult(false, 'CONSENT_STORAGE_NOT_CONFIGURED');
    console.error('[CONSENT_STORAGE_UNCONFIGURED] code=CONSENT_STORAGE_NOT_CONFIGURED');
    return res.status(503).json({
      success: false,
      code: 'CONSENT_STORAGE_NOT_CONFIGURED',
      message:
        'Perzistentné úložisko auditných záznamov súhlasu nie je nakonfigurované.',
    });
  }

  const persisted = await persistConsentRecord(record);
  if (!persisted.ok) {
    recordConsentAttemptResult(false, persisted.code);
    console.error(`[CONSENT_PERSIST_ERROR] code=${persisted.code}`);
    return res.status(502).json({
      success: false,
      code: 'CONSENT_PERSISTENCE_FAILED',
      message: 'Auditný záznam súhlasu sa nepodarilo uložiť.',
    });
  }

  recordConsentAttemptResult(true);
  return res.status(200).json({
    success: true,
    message: 'Záznam o udelení/odvolaní súhlasu bol úspešne zaevidovaný.',
    consentId: record.consentId,
    recordedAt: record.timestamp,
  });
}
