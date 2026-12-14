import type { VercelRequest, VercelResponse } from '@vercel/node';
import { listOrders, updateOrderStatus } from '../lib/orderStore.js';

const ADMIN_PASSWORD = (process.env.ADMIN_PASSWORD || (process.env.NODE_ENV !== 'production' ? 'eclat-admin-2026' : '')).trim();

function checkAuth(req: VercelRequest): boolean {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return false;
  }
  const token = authHeader.slice(7).trim();
  return token === ADMIN_PASSWORD;
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (!checkAuth(req)) {
    return res.status(401).json({
      success: false,
      message: 'Unauthorized',
    });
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