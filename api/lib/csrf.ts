import { randomBytes, timingSafeEqual, createHash } from 'crypto';

const CSRF_TOKEN_BYTES = 32;
const CSRF_HEADER_NAME = 'x-csrf-token';
const CSRF_COOKIE_NAME = 'csrf_token';
const CSRF_HASH_COOKIE_NAME = 'csrf_hash';

const IS_SECURE = process.env.NODE_ENV === 'production' || process.env.VERCEL === '1';
const SECURE_SUFFIX = IS_SECURE ? '; Secure' : '';

function generateCsrfToken(): string {
  return randomBytes(CSRF_TOKEN_BYTES).toString('base64url');
}

function hashCsrfToken(token: string): string {
  return createHash('sha256').update(token).digest('hex');
}

function verifyCsrfToken(token: string, hash: string): boolean {
  const computedHash = hashCsrfToken(token);
  const tokenBuf = Buffer.from(computedHash);
  const hashBuf = Buffer.from(hash);
  return tokenBuf.length === hashBuf.length && timingSafeEqual(tokenBuf, hashBuf);
}

export function generateCsrfTokenPair(): { token: string; hash: string } {
  const token = generateCsrfToken();
  const hash = hashCsrfToken(token);
  return { token, hash };
}

export function verifyCsrfTokenPair(token: string, hash: string): boolean {
  return verifyCsrfToken(token, hash);
}

export const CSRF_COOKIE_OPTIONS = {
  httpOnly: true,
  secure: IS_SECURE,
  sameSite: 'lax' as const,
  path: '/',
  maxAge: 60 * 60 * 24, // 24 hours
};

function appendSetCookie(res: any, cookie: string): void {
  const existing = res.getHeader('Set-Cookie');
  if (existing === undefined) {
    res.setHeader('Set-Cookie', cookie);
  } else if (Array.isArray(existing)) {
    res.setHeader('Set-Cookie', [...existing, cookie]);
  } else {
    res.setHeader('Set-Cookie', [existing, cookie]);
  }
}

export function setCsrfCookie(res: any, token: string): void {
  const cookie = `${CSRF_COOKIE_NAME}=${token}; HttpOnly${SECURE_SUFFIX}; SameSite=Lax; Path=/; Max-Age=86400`;
  appendSetCookie(res, cookie);
}

export function clearCsrfCookie(res: any): void {
  const clearOptions = `HttpOnly${SECURE_SUFFIX}; SameSite=Lax; Path=/; Max-Age=0`;
  appendSetCookie(res, `${CSRF_COOKIE_NAME}=; ${clearOptions}`);
  appendSetCookie(res, `${CSRF_HASH_COOKIE_NAME}=; ${clearOptions}`);
}

export function getCsrfTokenFromRequest(req: any): string | null {
  // Read ONLY the x-csrf-token request header (no cookie fallback)
  const headerToken = req.headers?.[CSRF_HEADER_NAME];
  if (headerToken) {
    return Array.isArray(headerToken) ? headerToken[0] : headerToken;
  }
  return null;
}

export function getCsrfHashFromRequest(req: any): string | null {
  // CSRF token hash is stored in an HttpOnly cookie for verification
  const cookieHeader = req.headers?.cookie || '';
  const cookies = cookieHeader.split(';').map((c: string) => c.trim());
  for (const cookie of cookies) {
    if (cookie.startsWith(`${CSRF_HASH_COOKIE_NAME}=`)) {
      return cookie.slice(CSRF_HASH_COOKIE_NAME.length + 1);
    }
  }
  return null;
}

export function verifyCsrfRequest(req: any): boolean {
  // Require non-empty x-csrf-token header
  const token = getCsrfTokenFromRequest(req);
  if (!token || token.length === 0) {
    return false;
  }

  const hash = getCsrfHashFromRequest(req);
  if (!hash || hash.length === 0) {
    return false;
  }

  return verifyCsrfTokenPair(token, hash);
}

export function csrfProtection(req: any, _res: any): boolean {
  // Skip CSRF for safe methods
  if (['GET', 'HEAD', 'OPTIONS'].includes(req.method)) {
    return true;
  }

  return verifyCsrfRequest(req);
}

// Middleware factory for express-like handlers
export function createCsrfMiddleware() {
  return (req: any, res: any, next: () => void) => {
    if (!csrfProtection(req, res)) {
      res.statusCode = 403;
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify({ success: false, message: 'Invalid CSRF token' }));
      return;
    }
    next();
  };
}

// Generate and set CSRF token cookies (call on GET /admin routes)
// Returns { token } so the frontend can send it in the x-csrf-token header
export function issueCsrfTokens(res: any): { token: string } {
  const { token, hash } = generateCsrfTokenPair();

  const cookieOptions = `HttpOnly${SECURE_SUFFIX}; SameSite=Lax; Path=/; Max-Age=86400`;
  appendSetCookie(res, `${CSRF_COOKIE_NAME}=${token}; ${cookieOptions}`);
  appendSetCookie(res, `${CSRF_HASH_COOKIE_NAME}=${hash}; ${cookieOptions}`);

  return { token };
}