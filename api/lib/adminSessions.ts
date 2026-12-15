import { neon } from '@neondatabase/serverless';
import { createHash, randomBytes, timingSafeEqual } from 'crypto';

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

interface AdminSession {
  id: string;
  createdAt: number;
  expiresAt: number;
  ip?: string;
  userAgent?: string;
  revoked: boolean;
}

interface SessionRecord {
  id: string;
  token_hash: string;
  created_at: number;
  expires_at: number;
  ip: string | null;
  user_agent: string | null;
  revoked: boolean;
}

const SESSION_TTL_MS = 24 * 60 * 60 * 1000; // 24 hours
const SESSION_TOKEN_BYTES = 32;
const TOKEN_HASH_ALGO = 'sha256';

let memorySessions: Map<string, SessionRecord> | null = null;

function getMemoryStore(): Map<string, SessionRecord> {
  if (!memorySessions) {
    memorySessions = new Map();
    // Cleanup expired sessions every 5 minutes
    setInterval(() => {
      const now = Date.now();
      for (const [id, session] of memorySessions!.entries()) {
        if (session.expires_at < now || session.revoked) {
          memorySessions!.delete(id);
        }
      }
    }, 5 * 60 * 1000);
  }
  return memorySessions;
}

function hashToken(token: string): string {
  return createHash(TOKEN_HASH_ALGO).update(token).digest('hex');
}

function generateSessionToken(): string {
  return randomBytes(SESSION_TOKEN_BYTES).toString('base64url');
}

function verifyTokenHash(token: string, hash: string): boolean {
  const computedHash = hashToken(token);
  // Use timingSafeEqual to prevent timing attacks
  const tokenBuf = Buffer.from(computedHash);
  const hashBuf = Buffer.from(hash);
  return tokenBuf.length === hashBuf.length && timingSafeEqual(tokenBuf, hashBuf);
}

function safeTimingEqual(a: Buffer, b: Buffer): boolean {
  return a.length === b.length && timingSafeEqual(a, b);
}

function getClient() {
  if (!DATABASE_URL) {
    throw new Error('DATABASE_URL not configured');
  }
  return neon(DATABASE_URL);
}

async function ensureAdminSessionsTable(): Promise<void> {
  if (USE_TMP_STORAGE) return;
  
  const sql = getClient();
  
  await sql`
    CREATE TABLE IF NOT EXISTS admin_sessions (
      id TEXT PRIMARY KEY,
      token_hash TEXT NOT NULL UNIQUE,
      created_at BIGINT NOT NULL,
      expires_at BIGINT NOT NULL,
      ip TEXT,
      user_agent TEXT,
      revoked BOOLEAN NOT NULL DEFAULT FALSE
    )
  `;
  
  await sql`
    CREATE INDEX IF NOT EXISTS idx_admin_sessions_token_hash ON admin_sessions(token_hash)
  `;
  
  await sql`
    CREATE INDEX IF NOT EXISTS idx_admin_sessions_expires_at ON admin_sessions(expires_at)
  `;
  
  await sql`
    CREATE INDEX IF NOT EXISTS idx_admin_sessions_revoked ON admin_sessions(revoked)
  `;
}

export async function createAdminSession(
  password: string,
  ip?: string,
  userAgent?: string
): Promise<{ sessionId: string; token: string; expiresAt: number } | null> {
  // Verify admin password
  const expectedPassword = process.env.ADMIN_PASSWORD;
  if (!expectedPassword) {
    console.error('[adminSessions] ADMIN_PASSWORD not configured');
    return null;
  }
  
  const passwordBuf = Buffer.from(password);
  const expectedBuf = Buffer.from(expectedPassword);
  if (!safeTimingEqual(passwordBuf, expectedBuf)) {
    return null;
  }

  const sessionId = randomBytes(16).toString('hex');
  const token = generateSessionToken();
  const tokenHash = hashToken(token);
  const now = Date.now();
  const expiresAt = now + SESSION_TTL_MS;

  if (USE_TMP_STORAGE) {
    await ensureAdminSessionsTable(); // Initialize memory store
    const store = getMemoryStore();
    const record: SessionRecord = {
      id: sessionId,
      token_hash: tokenHash,
      created_at: Date.now(),
      expires_at: expiresAt,
      ip: ip || null,
      user_agent: userAgent || null,
      revoked: false,
    };
    store.set(sessionId, record);
    return { sessionId, token, expiresAt };
  }

  await ensureAdminSessionsTable();
  const sql = getClient();
  
  try {
    await sql`
      INSERT INTO admin_sessions (id, token_hash, created_at, expires_at, ip, user_agent, revoked)
      VALUES (${sessionId}, ${tokenHash}, ${Date.now()}, ${expiresAt}, ${ip}, ${userAgent}, FALSE)
    `;
    return { sessionId, token, expiresAt };
  } catch (error) {
    console.error('[adminSessions] Failed to create session:', error);
    return null;
  }
}

export async function verifyAdminSession(sessionId: string): Promise<AdminSession | null> {
  const now = Date.now();
  
  if (USE_TMP_STORAGE) {
    const store = getMemoryStore();
    const record = store.get(sessionId);
    if (!record || record.revoked || record.expires_at < now) {
      return null;
    }
    return {
      id: record.id,
      createdAt: record.created_at,
      expiresAt: record.expires_at,
      ip: record.ip || undefined,
      userAgent: record.user_agent || undefined,
      revoked: record.revoked,
    };
  }

  const sql = getClient();
  const result = await sql`
    SELECT id, created_at, expires_at, ip, user_agent, revoked
    FROM admin_sessions
    WHERE id = ${sessionId} AND revoked = FALSE AND expires_at > ${now}
    LIMIT 1
  `;
  
  if (!result[0]) return null;
  
  const row = result[0];
  return {
    id: row.id,
    createdAt: row.created_at,
    expiresAt: row.expires_at,
    ip: row.ip || undefined,
    userAgent: row.user_agent || undefined,
    revoked: row.revoked,
  };
}

export async function verifyAdminSessionByToken(token: string): Promise<AdminSession | null> {
  const now = Date.now();
  const tokenHash = hashToken(token);
  
  if (USE_TMP_STORAGE) {
    const store = getMemoryStore();
    for (const record of store.values()) {
      if (!record.revoked && record.expires_at > now && verifyTokenHash(token, record.token_hash)) {
        return {
          id: record.id,
          createdAt: record.created_at,
          expiresAt: record.expires_at,
          ip: record.ip || undefined,
          userAgent: record.user_agent || undefined,
          revoked: record.revoked,
        };
      }
    }
    return null;
  }

  const sql = getClient();
  const result = await sql`
    SELECT id, created_at, expires_at, ip, user_agent, revoked, token_hash
    FROM admin_sessions
    WHERE token_hash = ${tokenHash} AND revoked = FALSE AND expires_at > ${now}
    LIMIT 1
  `;
  
  if (!result[0]) return null;
  
  const row = result[0];
  // Double-check with constant-time comparison (defense in depth)
  if (!verifyTokenHash(token, row.token_hash)) return null;
  
  return {
    id: row.id,
    createdAt: row.created_at,
    expiresAt: row.expires_at,
    ip: row.ip || undefined,
    userAgent: row.user_agent || undefined,
    revoked: row.revoked,
  };
}

export async function revokeAdminSession(sessionId: string): Promise<boolean> {
  if (USE_TMP_STORAGE) {
    const store = getMemoryStore();
    const record = store.get(sessionId);
    if (record) {
      record.revoked = true;
      return true;
    }
    return false;
  }

  const sql = getClient();
  const result = await sql`
    UPDATE admin_sessions
    SET revoked = TRUE
    WHERE id = ${sessionId} AND revoked = FALSE
    RETURNING id
  `;
  return result.length > 0;
}

export async function revokeAdminSessionByToken(token: string): Promise<boolean> {
  const tokenHash = hashToken(token);
  
  if (USE_TMP_STORAGE) {
    const store = getMemoryStore();
    for (const [_id, record] of store.entries()) {
      if (!record.revoked && verifyTokenHash(token, record.token_hash)) {
        record.revoked = true;
        return true;
      }
    }
    return false;
  }

  const sql = getClient();
  const result = await sql`
    UPDATE admin_sessions
    SET revoked = TRUE
    WHERE token_hash = ${tokenHash} AND revoked = FALSE
    RETURNING id
  `;
  return result.length > 0;
}

export async function cleanupExpiredSessions(): Promise<number> {
  const now = Date.now();
  
  if (USE_TMP_STORAGE) {
    const store = getMemoryStore();
    let count = 0;
    for (const [id, record] of store.entries()) {
      if (record.expires_at < now || record.revoked) {
        store.delete(id);
        count++;
      }
    }
    return count;
  }

  const sql = getClient();
  const result = await sql`
    DELETE FROM admin_sessions
    WHERE expires_at < ${now} OR revoked = TRUE
    RETURNING id
  `;
  return result.length;
}

export async function getSessionStats(): Promise<{ active: number; expired: number; revoked: number }> {
  const now = Date.now();
  
  if (USE_TMP_STORAGE) {
    getMemoryStore();
    let active = 0, expired = 0, revoked = 0;
    for (const record of memorySessions!.values()) {
      if (record.revoked) revoked++;
      else if (record.expires_at < now) expired++;
      else active++;
    }
    return { active, expired, revoked };
  }

  const sql = getClient();
  const result = await sql`
    SELECT 
      COUNT(*) FILTER (WHERE revoked = FALSE AND expires_at > ${now}) AS active,
      COUNT(*) FILTER (WHERE expires_at < ${now}) AS expired,
      COUNT(*) FILTER (WHERE revoked = TRUE) AS revoked
    FROM admin_sessions
  `;
  
  return {
    active: Number(result[0]?.active ?? 0),
    expired: Number(result[0]?.expired ?? 0),
    revoked: Number(result[0]?.revoked ?? 0),
  };
}