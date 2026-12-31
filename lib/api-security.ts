import type { NextApiRequest, NextApiResponse } from 'next';

const BASE_ALLOWED_ORIGINS = new Set<string>([
  'https://marvol.sk',
  'https://www.marvol.sk',
]);

// Restrict Vercel preview origins strictly to this project's preview domains
const PROJECT_VERCEL_PREVIEW_REGEX =
  /^https:\/\/marvol-web(?:-[a-z0-9-]+)?\.vercel\.app$/i;

function getDynamicAllowedOrigins(): Set<string> {
  const allowed = new Set<string>(BASE_ALLOWED_ORIGINS);

  const vercelHosts = [
    process.env.VERCEL_URL,
    process.env.VERCEL_BRANCH_URL,
    process.env.VERCEL_PROJECT_PRODUCTION_URL,
  ];
  for (const host of vercelHosts) {
    if (host && typeof host === 'string') {
      const normalized = host.trim().replace(/^https?:\/\//i, '').replace(/\/+$/, '');
      if (normalized) {
        allowed.add(`https://${normalized}`);
      }
    }
  }

  const extra = process.env.ALLOWED_ORIGINS;
  if (extra) {
    for (const item of extra.split(',')) {
      const trimmed = item.trim().replace(/\/+$/, '');
      if (trimmed) {
        allowed.add(trimmed);
      }
    }
  }

  return allowed;
}

export function isOriginAllowed(origin: string | undefined): boolean {
  if (!origin || typeof origin !== 'string') return false;
  const normalized = origin.trim().replace(/\/+$/, '');
  if (!normalized) return false;

  const allowedSet = getDynamicAllowedOrigins();
  if (allowedSet.has(normalized)) return true;

  if (PROJECT_VERCEL_PREVIEW_REGEX.test(normalized)) {
    return true;
  }

  if (process.env.NODE_ENV !== 'production') {
    try {
      const url = new URL(normalized);
      if (
        (url.protocol === 'http:' || url.protocol === 'https:') &&
        (url.hostname === 'localhost' ||
          url.hostname === '127.0.0.1' ||
          url.hostname === '0.0.0.0')
      ) {
        return true;
      }
    } catch {
      return false;
    }
  }

  return false;
}

export interface OriginCheckResult {
  handled: boolean;
  allowed: boolean;
  missingOrigin: boolean;
}

/**
 * Validates Origin/Referer and handles CORS preflight for POST API routes.
 * In production (including Vercel previews where NODE_ENV=production),
 * requests lacking both Origin and Referer are rejected with 403 because
 * all modern browsers send Origin on same-origin POST requests.
 */
export function enforceApiOrigin(
  req: NextApiRequest,
  res: NextApiResponse,
  allowedMethods = 'POST, OPTIONS'
): OriginCheckResult {
  const originHeader =
    typeof req.headers.origin === 'string' ? req.headers.origin.trim() : undefined;
  const refererHeader =
    typeof req.headers.referer === 'string' ? req.headers.referer.trim() : undefined;

  if (req.method === 'OPTIONS') {
    if (originHeader) {
      if (isOriginAllowed(originHeader)) {
        res.setHeader('Access-Control-Allow-Origin', originHeader);
        res.setHeader('Access-Control-Allow-Methods', allowedMethods);
        res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
        res.setHeader('Access-Control-Max-Age', '86400');
        res.setHeader('Vary', 'Origin');
        res.status(204).end();
        return { handled: true, allowed: true, missingOrigin: false };
      }
      res.status(403).json({
        success: false,
        message: 'Prístup z nepovolenej domény (Forbidden Origin).',
      });
      return { handled: true, allowed: false, missingOrigin: false };
    }
    res.setHeader('Allow', allowedMethods);
    res.status(204).end();
    return { handled: true, allowed: true, missingOrigin: true };
  }

  if (originHeader) {
    if (!isOriginAllowed(originHeader)) {
      res.status(403).json({
        success: false,
        message: 'Prístup z nepovolenej domény (Forbidden Origin).',
      });
      return { handled: true, allowed: false, missingOrigin: false };
    }
    res.setHeader('Access-Control-Allow-Origin', originHeader);
    res.setHeader('Access-Control-Allow-Methods', allowedMethods);
    res.setHeader('Vary', 'Origin');
    return { handled: false, allowed: true, missingOrigin: false };
  }

  if (refererHeader) {
    try {
      const refererOrigin = new URL(refererHeader).origin;
      if (isOriginAllowed(refererOrigin)) {
        res.setHeader('Vary', 'Origin');
        return { handled: false, allowed: true, missingOrigin: true };
      }
    } catch {
      // Fall through to 403
    }
    res.status(403).json({
      success: false,
      message: 'Prístup z nepovolenej domény (Forbidden Referer).',
    });
    return { handled: true, allowed: false, missingOrigin: true };
  }

  // Missing both Origin and Referer
  if (process.env.NODE_ENV === 'production') {
    res.status(403).json({
      success: false,
      message: 'Požiadavka bez platnej hlavičky Origin nie je povolená.',
    });
    return { handled: true, allowed: false, missingOrigin: true };
  }

  return { handled: false, allowed: true, missingOrigin: true };
}

/**
 * Enforces maximum request payload size in bytes (HTTP 413 Payload Too Large).
 */
export function enforcePayloadSizeLimit(
  req: NextApiRequest,
  res: NextApiResponse,
  maxBytes: number
): boolean {
  const contentLengthRaw = req.headers['content-length'];
  if (typeof contentLengthRaw === 'string') {
    const contentLength = parseInt(contentLengthRaw, 10);
    if (Number.isFinite(contentLength) && contentLength > maxBytes) {
      res.status(413).json({
        success: false,
        message: 'Požiadavka prekračuje maximálnu povolenú veľkosť.',
      });
      return false;
    }
  }

  if (req.body !== undefined && req.body !== null) {
    try {
      const serialized =
        typeof req.body === 'string' ? req.body : JSON.stringify(req.body);
      if (Buffer.byteLength(serialized, 'utf8') > maxBytes) {
        res.status(413).json({
          success: false,
          message: 'Požiadavka prekračuje maximálnu povolenú veľkosť.',
        });
        return false;
      }
    } catch {
      res.status(400).json({
        success: false,
        message: 'Neplatný formát tela požiadavky.',
      });
      return false;
    }
  }

  return true;
}

function normalizeIp(raw: string): string {
  const cleaned = raw.trim().replace(/^::ffff:/i, '');
  if (!cleaned || cleaned.length > 64) return 'unknown';
  if (!/^[a-fA-F0-9:.\-_]+$/.test(cleaned)) return 'unknown';
  return cleaned;
}

/**
 * Extracts client IP resistant to X-Forwarded-For spoofing:
 * 1. Trusts platform-controlled edge headers first (x-vercel-forwarded-for, cf-connecting-ip, x-real-ip)
 * 2. When falling back to x-forwarded-for, uses the RIGHTMOST entry appended by the trusted proxy
 *    instead of the client-spoofable leftmost entry.
 */
export function getTrustedClientIp(req: NextApiRequest): string {
  const vercelForwarded = req.headers?.['x-vercel-forwarded-for'];
  if (typeof vercelForwarded === 'string' && vercelForwarded.trim().length > 0) {
    const parts = vercelForwarded
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    if (parts.length > 0) {
      return normalizeIp(parts[parts.length - 1]);
    }
  }

  const cfConnectingIp = req.headers?.['cf-connecting-ip'];
  if (typeof cfConnectingIp === 'string' && cfConnectingIp.trim().length > 0) {
    return normalizeIp(cfConnectingIp);
  }

  const realIp = req.headers?.['x-real-ip'];
  if (typeof realIp === 'string' && realIp.trim().length > 0) {
    return normalizeIp(realIp);
  }

  const forwarded = req.headers?.['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.trim().length > 0) {
    const parts = forwarded
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    if (parts.length > 0) {
      // Rightmost IP is appended by the closest trusted proxy and cannot be spoofed by prepending fake IPs
      return normalizeIp(parts[parts.length - 1]);
    }
  }

  return normalizeIp(req.socket?.remoteAddress || '127.0.0.1');
}

const PHONE_CHAR_REGEX = /^[+0-9][0-9\s()-]{7,19}$/;
const EMAIL_REGEX =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/;

export function isValidPhone(phone: unknown): phone is string {
  if (typeof phone !== 'string') return false;
  const trimmed = phone.trim();
  if (trimmed.length < 9 || trimmed.length > 20) return false;
  if (!PHONE_CHAR_REGEX.test(trimmed)) return false;
  const digits = trimmed.replace(/\D/g, '');
  return digits.length >= 9 && digits.length <= 15;
}

export function isValidEmail(email: unknown): email is string {
  if (typeof email !== 'string') return false;
  const trimmed = email.trim();
  if (trimmed.length < 5 || trimmed.length > 150) return false;
  if (trimmed.includes('..')) return false;
  if (!EMAIL_REGEX.test(trimmed)) return false;
  const domainPart = trimmed.split('@')[1] || '';
  const tld = domainPart.split('.').pop() || '';
  return tld.length >= 2;
}
