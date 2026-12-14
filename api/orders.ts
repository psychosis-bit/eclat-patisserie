import type { VercelRequest, VercelResponse } from '@vercel/node';
import { createOrderSchema, type CreateOrderInput, type OrderResponse, type CartItemInput, isCustomCake } from '../src/lib/schemas.js';
import { createOrder } from './lib/orderStore.js';
import { cakes, cakeSizes } from '../src/data/cakes.js';
import { calculateCustomCakePrice, calculateOrderTotals, verifyClientTotals } from './lib/pricing.js';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({
      success: false,
      message: 'Method not allowed',
    } as OrderResponse);
  }

  try {
    const validation = createOrderSchema.safeParse(req.body);
    
    if (!validation.success) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: validation.error.flatten().fieldErrors,
      } as OrderResponse);
    }

    const input: CreateOrderInput = validation.data;
    
    // Recalculate totals server-side (don't trust client)
    const serverTotals = calculateServerTotals(input.items, cakes, cakeSizes);
    
    // Verify client totals match (allow small floating point difference)
    if (!verifyClientTotals(input, serverTotals)) {
      console.warn('Client/server total mismatch:', { client: input, server: serverTotals });
      // Use server totals for the order
      input.subtotal = serverTotals.subtotal;
      input.tax = serverTotals.tax;
      input.deliveryFee = serverTotals.deliveryFee;
      input.total = serverTotals.total;
    }
    
    const result = await createOrder(input);
    
    if (result.success) {
      // Get the created order to include in response
      const { getOrderById } = await import('./lib/orderStore.js');
      const order = await getOrderById(result.orderId!);
      
      // Check if Stripe is configured
      const stripeSecretKey = process.env.STRIPE_SECRET_KEY;
      const origin = req.headers.origin || `https://${req.headers.host}`;
      
      if (stripeSecretKey && order) {
        // Create Stripe Checkout Session
        const Stripe = (await import('stripe')).default;
        const stripe = new Stripe(stripeSecretKey, { apiVersion: '2024-04-10' });
        
        const lineItems = order.items.map(item => ({
          price_data: {
            currency: 'usd',
            product_data: {
              name: item.name,
              description: `${item.size?.name || 'Custom'} - ${item.quantity}×`,
            },
            unit_amount: Math.round(item.price * 100), // Stripe expects cents
          },
          quantity: item.quantity,
        }));
        
        // Add tax as a separate line item if needed (or use Stripe's tax calculation)
        // For simplicity, we include tax in the total
        const session = await stripe.checkout.sessions.create({
          mode: 'payment',
          payment_method_types: ['card'],
          line_items: lineItems,
          client_reference_id: order.orderId,
          metadata: {
            orderId: order.orderId,
            orderRef: order.orderRef,
          },
          customer_email: order.customer.email,
          success_url: `${origin}/checkout?success=1&ref=${order.orderRef}&email=${encodeURIComponent(order.customer.email)}&session_id={CHECKOUT_SESSION_ID}`,
          cancel_url: `${origin}/checkout?canceled=1&ref=${order.orderRef}`,
        });
        
        // Save stripe session ID on the order
        await updateOrderStripeSession(order.orderId, session.id);
        
        return res.status(201).json({
          success: true,
          orderId: order.orderId,
          orderRef: order.orderRef,
          checkoutUrl: session.url,
        } as OrderResponse & { checkoutUrl: string });
      }
      
      // No Stripe configured - return order without checkout URL
      return res.status(201).json(result);
    } else {
      return res.status(500).json(result);
    }
  } catch (error) {
    const err = error as Error;
    console.error('Order API error:', err);
    console.error('Stack trace:', err.stack);
    return res.status(500).json({
      success: false,
      message: 'Internal server error',
      details: err.message,
    } as OrderResponse & { details?: string });
  }
}

// Helper to update stripe session ID on order
async function updateOrderStripeSession(orderId: string, sessionId: string) {
  const { createOrder } = await import('./lib/orderStore.js');
  // We need a more direct way - use the adapter directly
  const { getAdapter } = await import('./lib/orderStore.js');
  const adapter = getAdapter();
  const order = await adapter.getOrderById(orderId);
  if (order) {
    order.stripeSessionId = sessionId;
    await adapter.saveOrder(order);
  }
}

function calculateServerTotals(items: CartItemInput[], cakes: any[], cakeSizes: any[]): { subtotal: number; tax: number; deliveryFee: number; total: number } {
  const pricedItems = items.map(item => {
    let unitPrice = item.price;
    
    if (isCustomCake(item.cakeId)) {
      // For custom cakes, recalculate from customizations if available
      if (item.customizations && item.size) {
        const { unitPrice: calculated } = calculateCustomCakePrice({ size: item.size, customizations: item.customizations });
        unitPrice = calculated;
      }
      // If no customizations, trust the client price (but log warning)
      if (!item.customizations) {
        console.warn('Custom cake missing customizations, trusting client price:', item.cakeId);
      }
    } else {
      // Standard cakes: recalculate from catalog
      const cake = cakes.find(c => c.id === item.cakeId);
      if (!cake) return { price: item.price, quantity: item.quantity };
      
      const size = cakeSizes.find(s => s.id === item.size.id);
      if (!size) return { price: item.price, quantity: item.quantity };
      
      let calculatedPrice = cake.price + size.price;
      
      if (item.customizations) {
        const { unitPrice: customPrice } = calculateCustomCakePrice({ size, customizations: item.customizations });
        calculatedPrice = customPrice;
      }
      
      unitPrice = calculatedPrice;
    }
    
    return { price: unitPrice, quantity: item.quantity };
  });
  
  return calculateOrderTotals(pricedItems);
}