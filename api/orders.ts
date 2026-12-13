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
      return res.status(201).json(result);
    } else {
      return res.status(500).json(result);
    }
  } catch (error) {
    console.error('Order API error:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error',
    } as OrderResponse);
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