import { neon } from '@neondatabase/serverless';

const IS_VERCEL = process.env.VERCEL === '1';
const IS_PRODUCTION = process.env.NODE_ENV === 'production';

function getDatabaseUrl(): string | undefined {
  return (
    process.env.DATABASE_URL ||
    process.env.POSTGRES_URL ||
    process.env.STORAGE_DATABASE_URL ||
    process.env.STORAGE_POSTGRES_URL ||
    Object.entries(process.env).find(([k, v]) =>
      (k.endsWith('_DATABASE_URL') || k.endsWith('_POSTGRES_URL')) &&
      !k.includes('NON_POOLING') &&
      Boolean(v)
    )?.[1]
  );
}

const DATABASE_URL = getDatabaseUrl();
const USE_TMP_STORAGE = (IS_VERCEL || IS_PRODUCTION) && !DATABASE_URL;

export interface RateLimitConfig {
  windowMs: number;
  maxAttempts: number;
  keyPrefix?: string;
}

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  resetAt: number;
  retryAfterSeconds: number;
}

interface RateLimitRecord {
  key: string;
  count: number;
  reset_at: number;
}

let memoryRateLimits: Map<string, RateLimitRecord> | null = null;

function getMemoryStore(): Map<string, RateLimitRecord> {
  if (!memoryRateLimits) {
    memoryRateLimits = new Map();
    setInterval(() => {
      const now = Date.now();
      for (const [key, record] of memoryRateLimits!.entries()) {
        if (record.reset_at < now) {
          memoryRateLimits!.delete(key);
        }
      }
    }, 60 * 1000);
  }
  return memoryRateLimits;
}

function getClient() {
  if (!DATABASE_URL) {
    throw new Error('DATABASE_URL not configured');
  }
  return neon(DATABASE_URL);
}

async function ensureRateLimitsTable(): Promise<void> {
  if (USE_TMP_STORAGE) return;

  const sql = getClient();

  await sql`
    CREATE TABLE IF NOT EXISTS rate_limits (
      key TEXT PRIMARY KEY,
      count INTEGER NOT NULL,
      reset_at BIGINT NOT NULL
    )
  `;

  await sql`
    CREATE INDEX IF NOT EXISTS idx_rate_limits_reset_at ON rate_limits(reset_at)
  `;
}

export function getClientIp(req: any): string {
  const forwarded = req.headers?.['x-forwarded-for'];
  if (forwarded) {
    const ips = (Array.isArray(forwarded) ? forwarded[0] : forwarded).split(',');
    return ips[0].trim();
  }
  const realIp = req.headers?.['x-real-ip'];
  if (realIp) {
    return Array.isArray(realIp) ? realIp[0] : realIp;
  }
  return req.socket?.remoteAddress || req.connection?.remoteAddress || 'unknown';
}

export async function checkRateLimit(identifier: string, config: RateLimitConfig): Promise<RateLimitResult> {
  const { windowMs, maxAttempts, keyPrefix = 'ratelimit' } = config;
  const key = `${keyPrefix}:${identifier}`;
  const now = Date.now();
  const resetAt = now + windowMs;

  if (USE_TMP_STORAGE) {
    const store = getMemoryStore();
    const record = store.get(key);

    if (!record || record.reset_at < now) {
      const newRecord: RateLimitRecord = { key, count: 1, reset_at: resetAt };
      store.set(key, newRecord);
      return {
        allowed: true,
        remaining: maxAttempts - 1,
        resetAt,
        retryAfterSeconds: Math.ceil(windowMs / 1000),
      };
    }

    if (record.count >= maxAttempts) {
      return {
        allowed: false,
        remaining: 0,
        resetAt: record.reset_at,
        retryAfterSeconds: Math.ceil((record.reset_at - now) / 1000),
      };
    }

    record.count++;
    store.set(key, record);
    return {
      allowed: true,
      remaining: maxAttempts - record.count,
      resetAt: record.reset_at,
      retryAfterSeconds: Math.ceil((record.reset_at - now) / 1000),
    };
  }

  await ensureRateLimitsTable();
  const sql = getClient();

  try {
    const result = await sql`
      SELECT key, count, reset_at
      FROM rate_limits
      WHERE key = ${key}
      LIMIT 1
    `;

    if (!result[0] || result[0].reset_at < now) {
      await sql`
        INSERT INTO rate_limits (key, count, reset_at)
        VALUES (${key}, 1, ${resetAt})
        ON CONFLICT (key) DO UPDATE SET count = 1, reset_at = ${resetAt}
      `;
      return {
        allowed: true,
        remaining: maxAttempts - 1,
        resetAt,
        retryAfterSeconds: Math.ceil(windowMs / 1000),
      };
    }

    const row = result[0];
    if (row.count >= maxAttempts) {
      return {
        allowed: false,
        remaining: 0,
        resetAt: row.reset_at,
        retryAfterSeconds: Math.ceil((row.reset_at - now) / 1000),
      };
    }

    const newCount = row.count + 1;
    await sql`
      UPDATE rate_limits
      SET count = ${newCount}
      WHERE key = ${key}
    `;

    return {
      allowed: true,
      remaining: maxAttempts - newCount,
      resetAt: row.reset_at,
      retryAfterSeconds: Math.ceil((row.reset_at - now) / 1000),
    };
  } catch (error) {
    console.error('[rateLimit] Database error, falling back to memory:', error);
    const store = getMemoryStore();
    const record = store.get(key);

    if (!record || record.reset_at < now) {
      const newRecord: RateLimitRecord = { key, count: 1, reset_at: resetAt };
      store.set(key, newRecord);
      return {
        allowed: true,
        remaining: maxAttempts - 1,
        resetAt,
        retryAfterSeconds: Math.ceil(windowMs / 1000),
      };
    }

    if (record.count >= maxAttempts) {
      return {
        allowed: false,
        remaining: 0,
        resetAt: record.reset_at,
        retryAfterSeconds: Math.ceil((record.reset_at - now) / 1000),
      };
    }

    record.count++;
    store.set(key, record);
    return {
      allowed: true,
      remaining: maxAttempts - record.count,
      resetAt: record.reset_at,
      retryAfterSeconds: Math.ceil((record.reset_at - now) / 1000),
    };
  }
}

export async function resetRateLimit(identifier: string, keyPrefix: string = 'ratelimit'): Promise<void> {
  const key = `${keyPrefix}:${identifier}`;

  if (USE_TMP_STORAGE) {
    const store = getMemoryStore();
    store.delete(key);
    return;
  }

  const sql = getClient();
  try {
    await sql`DELETE FROM rate_limits WHERE key = ${key}`;
  } catch (error) {
    console.error('[rateLimit] Failed to reset rate limit:', error);
    const store = getMemoryStore();
    store.delete(key);
  }
}

export async function adminLoginRateLimit(ip: string): Promise<RateLimitResult> {
  return checkRateLimit(ip, {
    windowMs: 15 * 60 * 1000,
    maxAttempts: 5,
    keyPrefix: 'admin-login',
  });
}