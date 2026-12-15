import type { VercelRequest, VercelResponse } from '@vercel/node';
import { getClientIp, adminLoginRateLimit, resetRateLimit } from '../lib/rateLimit.js';
import { createAdminSession } from '../lib/adminSessions.js';
import { issueCsrfTokens } from '../lib/csrf.js';

function isSameOrigin(req: VercelRequest): boolean {
  const origin = req.headers.origin;
  const host = req.headers.host;
  if (!origin || !host) return true; // Allow if headers missing (e.g., server-to-server)
  try {
    const originUrl = new URL(origin);
    return originUrl.host === host;
  } catch {
    return false;
  }
}

function appendSetCookie(res: VercelResponse, cookie: string): void {
  const existing = res.getHeader('Set-Cookie');
  if (existing === undefined) {
    res.setHeader('Set-Cookie', cookie);
  } else if (Array.isArray(existing)) {
    res.setHeader('Set-Cookie', [...existing, cookie]);
  } else {
    res.setHeader('Set-Cookie', [existing, cookie]);
  }
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({
      success: false,
      message: 'Method not allowed',
    });
  }

  // Origin check
  if (!isSameOrigin(req)) {
    return res.status(403).json({
      success: false,
      message: 'Cross-origin request not allowed',
    });
  }

  // Rate limiting
  const ip = getClientIp(req);
  const rateLimit = await adminLoginRateLimit(ip);
  if (!rateLimit.allowed) {
    res.setHeader('Retry-After', String(rateLimit.retryAfterSeconds));
    return res.status(429).json({
      success: false,
      message: 'Too many login attempts. Please try again later.',
      retryAfterSeconds: rateLimit.retryAfterSeconds,
    });
  }

  // Validate password
  const { password } = req.body as { password?: string };
  if (!password || typeof password !== 'string' || password.trim() === '') {
    return res.status(400).json({
      success: false,
      message: 'Password is required',
    });
  }

  // Create admin session
  const session = await createAdminSession(password.trim(), ip, req.headers['user-agent'] as string | undefined);
  if (!session) {
    return res.status(401).json({
      success: false,
      message: 'Invalid password',
    });
  }

  // Reset rate limit on successful login
  await resetRateLimit(ip, 'admin-login');

  // Set admin_session cookie
  const isSecure = process.env.NODE_ENV === 'production' || process.env.VERCEL === '1';
  const sessionCookie = `admin_session=${session.token}; HttpOnly; Path=/; SameSite=Lax; Max-Age=86400${isSecure ? '; Secure' : ''}`;
  appendSetCookie(res, sessionCookie);

  // Issue CSRF tokens (appends to Set-Cookie)
  const { token: csrfToken } = issueCsrfTokens(res);

  return res.status(200).json({
    success: true,
    csrfToken,
    expiresAt: session.expiresAt,
  });
}