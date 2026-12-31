/**
 * Non-PII runtime health tracker for email delivery and consent persistence.
 * Allows /api/health to report degraded delivery status without sending
 * test emails on every health check poll.
 */

export interface DeliveryHealthSnapshot {
  lastAttemptAt: string | null;
  lastSuccessAt: string | null;
  lastFailureAt: string | null;
  consecutiveFailures: number;
  lastErrorCode: string | null;
}

const emailState: DeliveryHealthSnapshot = {
  lastAttemptAt: null,
  lastSuccessAt: null,
  lastFailureAt: null,
  consecutiveFailures: 0,
  lastErrorCode: null,
};

const consentState: DeliveryHealthSnapshot = {
  lastAttemptAt: null,
  lastSuccessAt: null,
  lastFailureAt: null,
  consecutiveFailures: 0,
  lastErrorCode: null,
};

export function recordEmailAttemptResult(success: boolean, errorCode?: string): void {
  const now = new Date().toISOString();
  emailState.lastAttemptAt = now;
  if (success) {
    emailState.lastSuccessAt = now;
    emailState.consecutiveFailures = 0;
    emailState.lastErrorCode = null;
  } else {
    emailState.lastFailureAt = now;
    emailState.consecutiveFailures += 1;
    emailState.lastErrorCode = (errorCode || 'EMAIL_DELIVERY_FAILED').slice(0, 64);
  }
}

export function recordConsentAttemptResult(success: boolean, errorCode?: string): void {
  const now = new Date().toISOString();
  consentState.lastAttemptAt = now;
  if (success) {
    consentState.lastSuccessAt = now;
    consentState.consecutiveFailures = 0;
    consentState.lastErrorCode = null;
  } else {
    consentState.lastFailureAt = now;
    consentState.consecutiveFailures += 1;
    consentState.lastErrorCode = (errorCode || 'CONSENT_PERSISTENCE_FAILED').slice(0, 64);
  }
}

export function getEmailRuntimeHealth(): DeliveryHealthSnapshot {
  return { ...emailState };
}

export function getConsentRuntimeHealth(): DeliveryHealthSnapshot {
  return { ...consentState };
}
