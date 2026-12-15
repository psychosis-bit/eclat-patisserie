import type { VercelRequest, VercelResponse } from '@vercel/node';
import { listOrders, updateOrderStatus } from '../lib/orderStore.js';
import { verifyAdminSessionByToken } from '../lib/adminSessions.js';
import { csrfProtection } from '../lib/csrf.js';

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

async function authenticateSession(req: VercelRequest): Promise<boolean> {
  const cookieHeader = req.headers.cookie;
  const token = getCookieValue(cookieHeader, 'admin_session');
  if (!token) return false;
  const session = await verifyAdminSessionByToken(token);
  return session !== null;
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  // Authenticate via admin_session cookie
  const authenticated = await authenticateSession(req);
  if (!authenticated) {
    return res.status(401).json({
      success: false,
      message: 'Unauthorized',
    });
  }

  // CSRF protection + Origin check for state-changing methods
  const isStateChanging = !['GET', 'HEAD', 'OPTIONS'].includes(req.method ?? '');
  if (isStateChanging) {
    if (!csrfProtection(req, res)) {
      return res.status(403).json({
        success: false,
        message: 'Invalid CSRF token',
      });
    }
    if (!isSameOrigin(req)) {
      return res.status(403).json({
        success: false,
        message: 'Cross-origin request not allowed',
      });
    }
  }

  try {
    if (req.method === 'GET') {
      const orders = await listOrders();
      return res.status(200).json({
        success: true,
        orders,
      });
    }

    if (req.method === 'PATCH') {
      const { id, status } = req.body as { id?: string; status?: string };

      if (!id || !status) {
        return res.status(400).json({
          success: false,
          message: 'Missing required fields: id and status',
        });
      }

      const validStatuses = ['pending', 'confirmed', 'baking', 'out_for_delivery', 'completed', 'cancelled'];
      if (!validStatuses.includes(status)) {
        return res.status(400).json({
          success: false,
          message: `Invalid status. Must be one of: ${validStatuses.join(', ')}`,
        });
      }

      const order = await updateOrderStatus(id, status as any);

      if (!order) {
        return res.status(404).json({
          success: false,
          message: 'Order not found',
        });
      }

      return res.status(200).json({
        success: true,
        order,
      });
    }

    return res.status(405).json({
      success: false,
      message: 'Method not allowed',
    });
  } catch (error) {
    console.error('Admin API error:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error',
    });
  }
}