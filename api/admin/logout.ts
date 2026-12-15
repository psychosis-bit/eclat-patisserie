import type { VercelRequest, VercelResponse } from '@vercel/node';
import { revokeAdminSessionByToken } from '../lib/adminSessions.js';
import { clearCsrfCookie } from '../lib/csrf.js';

function getCookieValue(cookieHeader: string | undefined, name: string): string | null {
  if (!cookieHeader) return null;
  const cookies = cookieHeader.split(';').map(c => c.trim());
  for (const cookie of cookies) {
    if (cookie.startsWith(`${name}=`)) {
      return cookie.slice(name.length + 1);
    }
  }
  return null;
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

  // Read admin_session cookie
  const cookieHeader = req.headers.cookie;
  const token = getCookieValue(cookieHeader, 'admin_session');

  // If session exists, revoke it in the database
  if (token) {
    await revokeAdminSessionByToken(token);
  }

  // Clear admin_session cookie
  const clearSessionCookie = 'admin_session=; HttpOnly; Path=/; SameSite=Lax; Max-Age=0';
  appendSetCookie(res, clearSessionCookie);

  // Clear CSRF cookies
  clearCsrfCookie(res);

  return res.status(200).json({
    success: true,
    message: 'Logged out successfully',
  });
}