import type { VercelRequest, VercelResponse } from '@vercel/node';
import { getOrderByRefAndEmail } from '../lib/orderStore.js';

interface TrackResponse {
  success: boolean;
  order?: {
    orderRef: string;
    status: string;
    createdAt: string;
    deliveryType: 'delivery' | 'pickup';
    preferredDate: string;
    preferredTime: string;
    deliveryCity?: string;
    deliveryZipCode?: string;
    items: Array<{
      name: string;
      size: string;
      quantity: number;
      price: number;
      customizations?: {
        flavor?: string;
        frostingColor?: string;
        decorationStyle?: string;
        personalizedText?: string;
        toppings?: string[];
      };
    }>;
    subtotal: number;
    tax: number;
    deliveryFee: number;
    total: number;
  };
  message?: string;
}

function sanitizeOrderForTracking(order: any): TrackResponse['order'] {
  return {
    orderRef: order.orderRef,
    status: order.status,
    createdAt: order.createdAt,
    deliveryType: order.customer.deliveryType,
    preferredDate: order.customer.preferredDate,
    preferredTime: order.customer.preferredTime,
    deliveryCity: order.customer.deliveryType === 'delivery' ? order.customer.city : undefined,
    deliveryZipCode: order.customer.deliveryType === 'delivery' ? order.customer.zipCode : undefined,
    items: order.items.map((item: any) => ({
      name: item.name,
      size: item.size?.name || 'Custom',
      quantity: item.quantity,
      price: item.price,
      customizations: item.customizations ? {
        flavor: item.customizations.flavor,
        frostingColor: item.customizations.frostingColor,
        decorationStyle: item.customizations.decorationStyle,
        personalizedText: item.customizations.personalizedText,
        toppings: item.customizations.toppings,
      } : undefined,
    })),
    subtotal: order.subtotal,
    tax: order.tax,
    deliveryFee: order.deliveryFee,
    total: order.total,
  };
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  try {
    // Support both GET (query params) and POST (body)
    let orderRef: string | undefined;
    let email: string | undefined;

    if (req.method === 'GET') {
      orderRef = req.query.ref as string | undefined;
      email = req.query.email as string | undefined;
    } else if (req.method === 'POST') {
      orderRef = req.body?.orderRef;
      email = req.body?.email;
    } else {
      return res.status(405).json({
        success: false,
        message: 'Method not allowed. Use GET or POST.',
      } as TrackResponse);
    }

    // Validate inputs
    if (!orderRef || !email) {
      return res.status(400).json({
        success: false,
        message: 'Missing required parameters: orderRef (or ref) and email are required.',
      } as TrackResponse);
    }

    const normalizedRef = orderRef.trim().toUpperCase();
    const normalizedEmail = email.trim().toLowerCase();

    if (!normalizedRef.startsWith('EC-')) {
      return res.status(400).json({
        success: false,
        message: 'Invalid order reference format. Expected format: EC-XXXXXX-XXXXXX',
      } as TrackResponse);
    }

    // Lookup order
    const order = await getOrderByRefAndEmail(normalizedRef, normalizedEmail);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'No order found matching that reference and email. Please check your details and try again.',
      } as TrackResponse);
    }

    // Return sanitized order details
    return res.status(200).json({
      success: true,
      order: sanitizeOrderForTracking(order),
    } as TrackResponse);
  } catch (error) {
    console.error('Order tracking API error:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error. Please try again later.',
    } as TrackResponse);
  }
}