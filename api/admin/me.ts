import type { VercelRequest, VercelResponse } from '@vercel/node';
import { verifyAdminSessionByToken } from '../lib/adminSessions.js';
import { issueCsrfTokens } from '../lib/csrf.js';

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

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'GET') {
    return res.status(405).json({
      success: false,
      message: 'Method not allowed',
    });
  }

  // Read admin_session cookie
  const cookieHeader = req.headers.cookie;
  const token = getCookieValue(cookieHeader, 'admin_session');

  if (!token) {
    return res.status(401).json({
      success: false,
      authenticated: false,
      message: 'Unauthorized',
    });
  }

  // Verify session
  const session = await verifyAdminSessionByToken(token);
  if (!session) {
    return res.status(401).json({
      success: false,
      authenticated: false,
      message: 'Unauthorized',
    });
  }

  // Issue fresh CSRF tokens
  const { token: csrfToken } = issueCsrfTokens(res);

  return res.status(200).json({
    success: true,
    authenticated: true,
    csrfToken,
    expiresAt: session.expiresAt,
  });
}