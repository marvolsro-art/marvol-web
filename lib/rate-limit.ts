import crypto from 'crypto';

export interface RateLimitOptions {
  namespace: string;
  identifier: string;
  limit: number;
  windowMs: number;
}

export interface RateLimitResult {
  allowed: boolean;
  limit: number;
  remaining: number;
  retryAfterSeconds: number;
  backend: 'upstash-redis' | 'memory-fallback';
}

const MAX_MEMORY_ENTRIES = 2000;
const CLEANUP_INTERVAL_MS = 60_000;
const REDIS_TIMEOUT_MS = 2000;

interface MemoryBucket {
  timestamps: number[];
  expiresAt: number;
}

const memoryStore = new Map<string, MemoryBucket>();
let lastCleanupAt = 0;

export function getRateLimitBackendConfig(): {
  distributed: boolean;
  provider: 'upstash-redis' | 'memory-fallback';
  restUrl?: string;
  restToken?: string;
} {
  const restUrl = (
    process.env.UPSTASH_REDIS_REST_URL ||
    process.env.KV_REST_API_URL ||
    ''
  )
    .trim()
    .replace(/\/+$/, '');
  const restToken = (
    process.env.UPSTASH_REDIS_REST_TOKEN ||
    process.env.KV_REST_API_TOKEN ||
    ''
  ).trim();

  if (restUrl && restToken) {
    return {
      distributed: true,
      provider: 'upstash-redis',
      restUrl,
      restToken,
    };
  }

  return {
    distributed: false,
    provider: 'memory-fallback',
  };
}

function hashIdentifier(namespace: string, identifier: string): string {
  // Hash IP/identifier so raw IPs are never stored in Redis keys or memory maps
  const digest = crypto
    .createHash('sha256')
    .update(`${namespace}:${identifier}`)
    .digest('hex')
    .slice(0, 32);
  return `rl:${namespace}:${digest}`;
}

function pruneMemoryStore(now: number): void {
  lastCleanupAt = now;
  for (const [key, bucket] of memoryStore.entries()) {
    if (bucket.expiresAt <= now) {
      memoryStore.delete(key);
    }
  }

  if (memoryStore.size > MAX_MEMORY_ENTRIES) {
    const overflow = memoryStore.size - MAX_MEMORY_ENTRIES;
    let deleted = 0;
    for (const key of memoryStore.keys()) {
      memoryStore.delete(key);
      deleted++;
      if (deleted >= overflow) break;
    }
  }
}

function checkMemoryRateLimit(
  key: string,
  limit: number,
  windowMs: number
): RateLimitResult {
  const now = Date.now();
  const windowStart = now - windowMs;

  if (
    memoryStore.size >= MAX_MEMORY_ENTRIES ||
    (memoryStore.size > 100 && now - lastCleanupAt > CLEANUP_INTERVAL_MS)
  ) {
    pruneMemoryStore(now);
  }

  const existing = memoryStore.get(key);
  const validTimestamps = (existing?.timestamps || []).filter(
    (ts) => ts > windowStart
  );

  if (existing && validTimestamps.length === 0) {
    memoryStore.delete(key);
  }

  if (validTimestamps.length >= limit) {
    const oldest = validTimestamps[0];
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((oldest + windowMs - now) / 1000)
    );
    memoryStore.set(key, {
      timestamps: validTimestamps,
      expiresAt: oldest + windowMs,
    });
    return {
      allowed: false,
      limit,
      remaining: 0,
      retryAfterSeconds,
      backend: 'memory-fallback',
    };
  }

  validTimestamps.push(now);
  // Refresh LRU insertion order
  memoryStore.delete(key);
  memoryStore.set(key, {
    timestamps: validTimestamps,
    expiresAt: now + windowMs,
  });

  if (memoryStore.size > MAX_MEMORY_ENTRIES) {
    const oldestKey = memoryStore.keys().next().value;
    if (oldestKey) {
      memoryStore.delete(oldestKey);
    }
  }

  return {
    allowed: true,
    limit,
    remaining: Math.max(0, limit - validTimestamps.length),
    retryAfterSeconds: 0,
    backend: 'memory-fallback',
  };
}

async function checkUpstashRateLimit(
  restUrl: string,
  restToken: string,
  key: string,
  limit: number,
  windowMs: number
): Promise<RateLimitResult> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REDIS_TIMEOUT_MS);

  try {
    const response = await fetch(`${restUrl}/pipeline`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${restToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify([
        ['INCR', key],
        ['PEXPIRE', key, String(windowMs), 'NX'],
        ['PTTL', key],
      ]),
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error(`UPSTASH_HTTP_${response.status}`);
    }

    const payload = (await response.json()) as Array<{
      result?: number;
      error?: string;
    }>;

    const count = Number(payload?.[0]?.result ?? 0);
    const pttl = Number(payload?.[2]?.result ?? windowMs);

    if (!Number.isFinite(count) || count <= 0) {
      throw new Error('UPSTASH_INVALID_RESPONSE');
    }

    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((pttl > 0 ? pttl : windowMs) / 1000)
    );

    return {
      allowed: count <= limit,
      limit,
      remaining: Math.max(0, limit - count),
      retryAfterSeconds: count <= limit ? 0 : retryAfterSeconds,
      backend: 'upstash-redis',
    };
  } finally {
    clearTimeout(timer);
  }
}

export async function checkRateLimit(
  options: RateLimitOptions
): Promise<RateLimitResult> {
  const key = hashIdentifier(options.namespace, options.identifier);
  const config = getRateLimitBackendConfig();

  if (config.distributed && config.restUrl && config.restToken) {
    try {
      return await checkUpstashRateLimit(
        config.restUrl,
        config.restToken,
        key,
        options.limit,
        options.windowMs
      );
    } catch (err) {
      const code = err instanceof Error ? err.message : 'REDIS_ERROR';
      console.warn(
        `[RATE_LIMIT_FALLBACK] Distributed rate limit unavailable (${code}); using bounded in-memory limiter.`
      );
    }
  }

  return checkMemoryRateLimit(key, options.limit, options.windowMs);
}

export function _resetRateLimitStore(): void {
  memoryStore.clear();
  lastCleanupAt = 0;
}

export function _getRateLimitStoreSize(): number {
  return memoryStore.size;
}
