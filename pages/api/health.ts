import type { NextApiRequest, NextApiResponse } from 'next';
import { getEmailConfigurationStatus } from '../../lib/email';
import {
  getConsentRuntimeHealth,
  getEmailRuntimeHealth,
} from '../../lib/health-state';
import { getRateLimitBackendConfig } from '../../lib/rate-limit';
import { getConsentStorageConfig } from './consent';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.setHeader('Allow', 'GET, HEAD');
    return res.status(405).json({ status: 'error', message: 'Method Not Allowed' });
  }

  res.setHeader('Cache-Control', 'no-store, max-age=0');

  const emailConfig = getEmailConfigurationStatus();
  const emailRuntime = getEmailRuntimeHealth();
  const rateLimitConfig = getRateLimitBackendConfig();
  const consentConfig = getConsentStorageConfig();
  const consentRuntime = getConsentRuntimeHealth();

  const emailStatus: 'ok' | 'unconfigured' | 'degraded' = !emailConfig.configured
    ? 'unconfigured'
    : emailRuntime.consecutiveFailures > 0
      ? 'degraded'
      : 'ok';

  const consentStatus: 'ok' | 'unconfigured' | 'degraded' = !consentConfig.configured
    ? 'unconfigured'
    : consentRuntime.consecutiveFailures > 0
      ? 'degraded'
      : 'ok';

  const isLivenessOnly = req.query?.mode === 'liveness';
  const isHealthy = isLivenessOnly || emailStatus === 'ok';
  const httpStatus = isHealthy ? 200 : 503;

  return res.status(httpStatus).json({
    status: isHealthy ? 'ok' : 'degraded',
    service: 'marvol-web',
    timestamp: new Date().toISOString(),
    checks: {
      email: {
        status: emailStatus,
        configured: emailConfig.configured,
        providers: emailConfig.providers,
        consecutiveFailures: emailRuntime.consecutiveFailures,
        lastAttemptAt: emailRuntime.lastAttemptAt,
        lastSuccessAt: emailRuntime.lastSuccessAt,
        lastFailureAt: emailRuntime.lastFailureAt,
        lastErrorCode: emailRuntime.lastErrorCode,
      },
      rateLimit: {
        backend: rateLimitConfig.provider,
        distributed: rateLimitConfig.distributed,
      },
      consentStorage: {
        status: consentStatus,
        configured: consentConfig.configured,
        provider: consentConfig.provider,
        consecutiveFailures: consentRuntime.consecutiveFailures,
      },
    },
  });
}
