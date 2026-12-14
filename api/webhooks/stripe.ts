import type { VercelRequest, VercelResponse } from '@vercel/node';
import Stripe from 'stripe';
import { markOrderPaid } from '../lib/orderStore.js';
import { getNotificationAdapters } from '../lib/orderStore.js';

// Disable Vercel's automatic body parsing so we can verify the raw Stripe signature
export const config = {
  api: {
    bodyParser: false,
  },
};

const stripeSecretKey = process.env.STRIPE_SECRET_KEY;
const stripeWebhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

if (!stripeSecretKey) {
  console.warn('[stripe-webhook] STRIPE_SECRET_KEY not configured - webhook will not work');
}

if (!stripeWebhookSecret) {
  console.warn('[stripe-webhook] STRIPE_WEBHOOK_SECRET not configured - webhook will not verify signatures');
}

const stripe = stripeSecretKey ? new Stripe(stripeSecretKey, { apiVersion: '2024-04-10' }) : null;

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  if (!stripe || !stripeWebhookSecret) {
    console.error('[stripe-webhook] Stripe not configured properly');
    return res.status(500).json({ error: 'Stripe not configured' });
  }

  // Get the raw body for signature verification
  const rawBody = await new Promise<string>((resolve, reject) => {
    let data = '';
    req.on('data', chunk => { data += chunk; });
    req.on('end', () => resolve(data));
    req.on('error', reject);
  });

  const signature = req.headers['stripe-signature'] as string;
  
  let event: Stripe.Event;
  
  try {
    event = stripe.webhooks.constructEvent(rawBody, signature, stripeWebhookSecret);
  } catch (err: any) {
    console.error('[stripe-webhook] Signature verification failed:', err.message);
    return res.status(400).json({ error: `Webhook signature verification failed: ${err.message}` });
  }

  // Handle the event
  try {
    switch (event.type) {
      case 'checkout.session.completed': {
        const session = event.data.object as Stripe.Checkout.Session;
        
        console.log('[stripe-webhook] Checkout session completed:', session.id);
        
        // Extract order ID from metadata
        const orderId = session.metadata?.orderId;
        const orderRef = session.metadata?.orderRef;
        const stripeSessionId = session.id;
        
        if (!orderId && !orderRef) {
          console.error('[stripe-webhook] No orderId or orderRef in session metadata');
          break;
        }
        
        // Mark order as paid
        const order = await markOrderPaid(orderId || orderRef || '', stripeSessionId);
        
        if (order) {
          console.log('[stripe-webhook] Order marked as paid:', order.orderRef);
          
          // Trigger bakery notification if not already sent
          // We can track this via a flag on the order or just send if paymentStatus changed
          // For now, always notify - the notification adapters handle deduplication
          const notifiers = getNotificationAdapters();
          for (const notifier of notifiers) {
            notifier.sendOrderNotification({
              ...order,
              paymentStatus: 'paid',
            }).catch(err => 
              console.warn('[stripe-webhook] Notification failed (non-blocking):', err)
            );
          }
        } else {
          console.error('[stripe-webhook] Failed to mark order as paid - order not found');
        }
        break;
      }
      
      case 'checkout.session.expired': {
        const session = event.data.object as Stripe.Checkout.Session;
        console.log('[stripe-webhook] Checkout session expired:', session.id);
        // Optionally mark order as expired or notify customer
        break;
      }
      
      case 'payment_intent.payment_failed': {
        const paymentIntent = event.data.object as Stripe.PaymentIntent;
        console.log('[stripe-webhook] Payment failed:', paymentIntent.id);
        // Optionally notify customer or update order
        break;
      }
      
      default:
        console.log('[stripe-webhook] Unhandled event type:', event.type);
    }
    
    return res.status(200).json({ received: true });
  } catch (error) {
    console.error('[stripe-webhook] Error handling event:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
}