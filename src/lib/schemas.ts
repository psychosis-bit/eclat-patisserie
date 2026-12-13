import { z } from 'zod';
import type { CakeSize, CustomizationOptions } from '../types';

export const cakeSizeSchema: z.ZodType<CakeSize> = z.object({
  id: z.string(),
  name: z.string(),
  servings: z.number().int().positive(),
  price: z.number().nonnegative(),
  diameter: z.number().positive(),
  height: z.number().positive(),
  tiers: z.number().int().positive(),
});

export const customizationOptionsSchema: z.ZodType<CustomizationOptions> = z.object({
  size: z.string(),
  tiers: z.number().int().min(1).max(3),
  flavor: z.string().min(1),
  frostingColor: z.string().min(1),
  decorationStyle: z.string().min(1),
  personalizedText: z.string().max(30).optional(),
  toppings: z.array(z.string()),
});

export const cartItemSchema = z.object({
  id: z.string(),
  cakeId: z.string(),
  name: z.string(),
  price: z.number().nonnegative(),
  quantity: z.number().int().positive().max(10),
  size: cakeSizeSchema,
  image: z.string().url(),
  customizations: customizationOptionsSchema.optional(),
  isCustom: z.boolean().optional(),
});

export const customerInfoSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  phone: z.string().min(7, 'Valid phone number required').regex(/^[\d\s\-+().]+$/, 'Invalid phone format'),
  email: z.string().email('Valid email required'),
  address: z.string().optional(),
  city: z.string().optional(),
  zipCode: z.string().min(3).max(12).optional(),
  deliveryType: z.enum(['delivery', 'pickup']),
  preferredDate: z.string().min(1, 'Preferred date is required'),
  preferredTime: z.string().min(1, 'Preferred time is required'),
  instructions: z.string().max(500).optional(),
  pickupLocation: z.string().optional(),
});

export const createOrderSchema = z.object({
  items: z.array(cartItemSchema).min(1, 'At least one item required'),
  customer: customerInfoSchema,
  subtotal: z.number().nonnegative(),
  tax: z.number().nonnegative(),
  deliveryFee: z.number().nonnegative(),
  total: z.number().nonnegative(),
});

export type CreateOrderInput = z.infer<typeof createOrderSchema>;
export type CustomerInfoInput = z.infer<typeof customerInfoSchema>;
export type CartItemInput = z.infer<typeof cartItemSchema>;

export const orderResponseSchema = z.object({
  success: z.boolean(),
  orderId: z.string().optional(),
  orderRef: z.string().optional(),
  message: z.string().optional(),
  errors: z.record(z.string(), z.array(z.string())).optional(),
});

export type OrderResponse = z.infer<typeof orderResponseSchema>;

export function generateOrderRef(): string {
  const timestamp = Date.now().toString(36).toUpperCase();
  const random = Math.random().toString(36).substring(2, 8).toUpperCase();
  return `EC-${timestamp}-${random}`;
}

export function isCustomCake(cakeId: string): boolean {
  return cakeId.startsWith('custom-');
}