// Minimal type definitions to avoid cross-project import issues
interface CustomizationOptions {
  size: string;
  tiers: number;
  flavor: string;
  frostingColor: string;
  decorationStyle: string;
  personalizedText?: string;
  toppings: string[];
}

interface CakeSize {
  id: string;
  name: string;
  servings: number;
  price: number;
  diameter: number;
  height: number;
  tiers: number;
}

export const TAX_RATE = 0.08;
export const DELIVERY_FEE = 25;
export const FREE_DELIVERY_THRESHOLD = 200;

export const PREMIUM_FLAVORS = [
  'Dark Chocolate 70%',
  'Pistachio',
  'Salted Caramel',
] as const;

export const PREMIUM_DECORATIONS = [
  'Gold Leaf',
  'Sugar Flowers',
  'Mirror Glaze',
  'Ruffled',
] as const;

export const STANDARD_FROSTING_COLORS = ['Ivory', 'White'] as const;

export interface CustomCakePricingInput {
  size: CakeSize;
  customizations: CustomizationOptions;
}

export interface PriceBreakdown {
  basePrice: number;
  tierSurcharge: number;
  flavorSurcharge: number;
  frostingSurcharge: number;
  decorationSurcharge: number;
  personalizationSurcharge: number;
  toppingsSurcharge: number;
  unitPrice: number;
}

export function calculateCustomCakePrice(input: CustomCakePricingInput): PriceBreakdown {
  const { size, customizations } = input;
  
  const basePrice = size.price;
  let tierSurcharge = 0;
  let flavorSurcharge = 0;
  let frostingSurcharge = 0;
  let decorationSurcharge = 0;
  let personalizationSurcharge = 0;
  let toppingsSurcharge = 0;

  if (customizations.tiers === 2) tierSurcharge = 80;
  if (customizations.tiers === 3) tierSurcharge = 200;

  if (PREMIUM_FLAVORS.includes(customizations.flavor as typeof PREMIUM_FLAVORS[number])) {
    flavorSurcharge = 15;
  }

  if (
    customizations.frostingColor &&
    !STANDARD_FROSTING_COLORS.includes(customizations.frostingColor as typeof STANDARD_FROSTING_COLORS[number])
  ) {
    frostingSurcharge = 10;
  }

  if (PREMIUM_DECORATIONS.some(d => customizations.decorationStyle.includes(d))) {
    decorationSurcharge = 30;
  }

  if (customizations.personalizedText) {
    personalizationSurcharge = 15;
  }

  toppingsSurcharge = customizations.toppings.length * 5;

  const unitPrice = basePrice + tierSurcharge + flavorSurcharge + frostingSurcharge + decorationSurcharge + personalizationSurcharge + toppingsSurcharge;

  return {
    basePrice,
    tierSurcharge,
    flavorSurcharge,
    frostingSurcharge,
    decorationSurcharge,
    personalizationSurcharge,
    toppingsSurcharge,
    unitPrice,
  };
}

export function calculateOrderTotals(items: Array<{ price: number; quantity: number }>): {
  subtotal: number;
  tax: number;
  deliveryFee: number;
  total: number;
} {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const tax = subtotal * TAX_RATE;
  const deliveryFee = subtotal > FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
  const total = subtotal + tax + deliveryFee;
  return { subtotal, tax, deliveryFee, total };
}

export function verifyClientTotals(
  client: { subtotal: number; tax: number; deliveryFee: number; total: number },
  server: { subtotal: number; tax: number; deliveryFee: number; total: number },
  tolerance = 0.01
): boolean {
  return (
    Math.abs(client.subtotal - server.subtotal) <= tolerance &&
    Math.abs(client.tax - server.tax) <= tolerance &&
    Math.abs(client.deliveryFee - server.deliveryFee) <= tolerance &&
    Math.abs(client.total - server.total) <= tolerance
  );
}