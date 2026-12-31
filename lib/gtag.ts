/**
 * Google Analytics 4 (GA4) & Consent Helper for Marvol s.r.o.
 * Strict opt-in: zero analytics scripts or tracking before explicit consent,
 * 12-month consent expiration check, and active _ga cookie deletion on revocation/rejection.
 */

export const GA_TRACKING_ID = process.env.NEXT_PUBLIC_GA_ID || 'G-YH051CYNV3';
export const COOKIE_CONSENT_STORAGE_KEY = 'marvol_cookie_consent';
export const COOKIE_CONSENT_MAX_AGE_MS = 365 * 24 * 60 * 60 * 1000; // 12 mesiacov

export interface StoredCookieConsent {
  necessary: true;
  preferences: boolean;
  analytics: boolean;
  marketing: boolean;
  consentId: string;
  version: string;
  updatedAt: string;
}

// Augment window object with gtag
declare global {
  interface Window {
    dataLayer: unknown[];
    gtag: (...args: unknown[]) => void;
    [key: `ga-disable-${string}`]: boolean | undefined;
  }
}

/**
 * Checks whether a stored ISO timestamp is missing, malformed, or older than 12 months.
 */
export function isConsentExpired(updatedAt?: string): boolean {
  if (!updatedAt || typeof updatedAt !== 'string') return true;
  const timestamp = Date.parse(updatedAt);
  if (!Number.isFinite(timestamp)) return true;
  return Date.now() - timestamp > COOKIE_CONSENT_MAX_AGE_MS;
}

/**
 * Sets or clears Google Analytics global disable flag for the tracking ID.
 */
export function setAnalyticsDisabledFlag(disabled: boolean): void {
  if (typeof window === 'undefined') return;
  window[`ga-disable-${GA_TRACKING_ID}`] = disabled;
}

/**
 * Actively deletes all _ga, _gid, _gat (and optionally _gcl marketing) cookies
 * across the current hostname and parent registrable domain variants.
 */
export function clearAnalyticsCookies(options?: { keepMarketing?: boolean }): void {
  if (typeof document === 'undefined' || typeof window === 'undefined') return;

  const keepMarketing = Boolean(options?.keepMarketing);
  const gaSuffix = GA_TRACKING_ID.replace(/^G-/, '');
  const cookieNames = new Set<string>([
    '_ga',
    `_ga_${gaSuffix}`,
    '_gid',
    '_gat',
    ...(keepMarketing ? [] : ['_gcl_au']),
  ]);

  const rawCookies = document.cookie ? document.cookie.split(';') : [];
  for (const part of rawCookies) {
    const eqIdx = part.indexOf('=');
    const name = (eqIdx >= 0 ? part.slice(0, eqIdx) : part).trim();
    if (!name) continue;
    if (/^(_ga|_gid|_gat)($|_)/.test(name)) {
      cookieNames.add(name);
    } else if (!keepMarketing && /^_gcl($|_)/.test(name)) {
      cookieNames.add(name);
    }
  }

  const hostname = window.location.hostname;
  const hostParts = hostname.split('.').filter(Boolean);
  const domainVariants = new Set<string>(['', hostname, `.${hostname}`]);
  for (let i = 1; i <= hostParts.length - 2; i++) {
    const domain = hostParts.slice(i).join('.');
    domainVariants.add(domain);
    domainVariants.add(`.${domain}`);
  }

  const secureAttr = window.location.protocol === 'https:' ? '; Secure' : '';

  cookieNames.forEach((name) => {
    domainVariants.forEach((domain) => {
      const domainAttr = domain ? `; domain=${domain}` : '';
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; Max-Age=0; path=/${domainAttr}; SameSite=Lax${secureAttr}`;
    });
  });
}

/**
 * Reads and validates stored cookie consent from localStorage.
 * Automatically purges expired (>12 months) or malformed records and clears _ga cookies.
 */
export function readValidCookieConsent(): StoredCookieConsent | null {
  if (typeof window === 'undefined') return null;

  try {
    const raw = window.localStorage.getItem(COOKIE_CONSENT_STORAGE_KEY);
    if (!raw) return null;

    const parsed = JSON.parse(raw) as Partial<StoredCookieConsent>;
    if (!parsed || typeof parsed !== 'object' || isConsentExpired(parsed.updatedAt)) {
      window.localStorage.removeItem(COOKIE_CONSENT_STORAGE_KEY);
      setAnalyticsDisabledFlag(true);
      clearAnalyticsCookies();
      return null;
    }

    return {
      necessary: true,
      preferences: Boolean(parsed.preferences),
      analytics: Boolean(parsed.analytics),
      marketing: Boolean(parsed.marketing),
      consentId: typeof parsed.consentId === 'string' ? parsed.consentId : '',
      version: typeof parsed.version === 'string' ? parsed.version : 'v2.0',
      updatedAt: parsed.updatedAt as string,
    };
  } catch {
    try {
      window.localStorage.removeItem(COOKIE_CONSENT_STORAGE_KEY);
    } catch {
      // Ignore storage access errors
    }
    setAnalyticsDisabledFlag(true);
    clearAnalyticsCookies();
    return null;
  }
}

/**
 * Log pageview on Next.js client-side route changes (only after valid analytics consent)
 */
export const pageview = (url: string) => {
  if (typeof window === 'undefined') return;
  const consent = readValidCookieConsent();
  if (!consent?.analytics) return;

  if (typeof window.gtag === 'function') {
    window.gtag('config', GA_TRACKING_ID, {
      anonymize_ip: true,
      page_path: url,
    });
  }
};

/**
 * Log custom analytics event (only after valid analytics consent)
 */
export interface GTagEvent {
  action: string;
  category?: string;
  label?: string;
  value?: number;
  [key: string]: unknown;
}

export const event = ({ action, category, label, value, ...rest }: GTagEvent) => {
  if (typeof window === 'undefined') return;
  const consent = readValidCookieConsent();
  if (!consent?.analytics) return;

  if (typeof window.gtag === 'function') {
    window.gtag('event', action, {
      event_category: category,
      event_label: label,
      value: value,
      ...rest,
    });
  }
};

/**
 * Track high-value Lead Conversion event in GA4
 */
export const trackLeadConversion = (leadData: {
  source?: string;
  service?: string;
  value?: number;
}) => {
  event({
    action: 'generate_lead',
    category: 'engagement',
    label: leadData.service || 'Fotovoltika',
    value: leadData.value || 0,
    lead_source: leadData.source || 'website',
  });
};

/**
 * Update Google Consent Mode v2 & enforce cookie cleanup when consent is denied/revoked
 */
export const updateGtagConsent = (preferences: {
  preferences?: boolean;
  analytics: boolean;
  marketing: boolean;
}) => {
  if (typeof window === 'undefined') return;

  setAnalyticsDisabledFlag(!preferences.analytics);

  if (!preferences.analytics) {
    clearAnalyticsCookies({ keepMarketing: preferences.marketing });
  } else if (!preferences.marketing) {
    // Clear marketing cookies if marketing is off while analytics is on
    const hostname = window.location.hostname;
    const hostParts = hostname.split('.').filter(Boolean);
    const domainVariants = new Set<string>(['', hostname, `.${hostname}`]);
    for (let i = 1; i <= hostParts.length - 2; i++) {
      const domain = hostParts.slice(i).join('.');
      domainVariants.add(domain);
      domainVariants.add(`.${domain}`);
    }
    domainVariants.forEach((domain) => {
      const domainAttr = domain ? `; domain=${domain}` : '';
      document.cookie = `_gcl_au=; expires=Thu, 01 Jan 1970 00:00:00 GMT; Max-Age=0; path=/${domainAttr}; SameSite=Lax`;
    });
  }

  if (!preferences.preferences) {
    try {
      window.localStorage.removeItem('marvol_calc_state');
    } catch {
      // Ignore storage access errors
    }
  }

  if (typeof window.gtag === 'function') {
    window.gtag('consent', 'update', {
      analytics_storage: preferences.analytics ? 'granted' : 'denied',
      ad_storage: preferences.marketing ? 'granted' : 'denied',
      ad_user_data: preferences.marketing ? 'granted' : 'denied',
      ad_personalization: preferences.marketing ? 'granted' : 'denied',
      functionality_storage: preferences.preferences ? 'granted' : 'denied',
      personalization_storage: preferences.preferences ? 'granted' : 'denied',
    });
  }
};
