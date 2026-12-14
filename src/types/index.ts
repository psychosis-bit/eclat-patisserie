export interface Cake {
  id: string;
  name: string;
  description: string;
  shortDescription: string;
  price: number;
  originalPrice?: number;
  images: string[];
  category: CakeCategory;
  flavors: string[];
  sizes: CakeSize[];
  decorations: string[];
  ingredients: string[];
  allergens: string[];
  featured: boolean;
  rating: number;
  reviewCount: number;
  tags: string[];
}

export type CakeCategory = 
  | 'signature' 
  | 'wedding' 
  | 'birthday' 
  | 'anniversary' 
  | 'graduation' 
  | 'corporate' 
  | 'custom';

export interface CakeSize {
  id: string;
  name: string;
  servings: number;
  price: number;
  diameter: number;
  height: number;
  tiers: number;
}

export interface CartItem {
  id: string;
  cakeId: string;
  name: string;
  price: number;
  quantity: number;
  size: CakeSize;
  image: string;
  customizations?: CustomizationOptions;
  isCustom?: boolean;
}

export interface CustomizationOptions {
  size: string;
  tiers: number;
  flavor: string;
  frostingColor: string;
  decorationStyle: string;
  personalizedText?: string;
  toppings: string[];
}

export interface Order {
  id: string;
  items: CartItem[];
  customer: CustomerInfo;
  subtotal: number;
  tax: number;
  deliveryFee: number;
  total: number;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  stripeSessionId?: string;
  createdAt: Date;
  deliveryDate?: Date;
  deliveryType: 'delivery' | 'pickup';
}

export type PaymentStatus = 'unpaid' | 'paid' | 'refunded';

export type OrderStatus = 'pending' | 'confirmed' | 'baking' | 'out_for_delivery' | 'completed' | 'cancelled';

export interface CustomerInfo {
  name: string;
  phone: string;
  email: string;
  address?: string;
  city?: string;
  zipCode?: string;
  deliveryType: 'delivery' | 'pickup';
  preferredDate: string;
  preferredTime: string;
  instructions?: string;
}

export interface Review {
  id: string;
  cakeId: string;
  customerName: string;
  rating: number;
  comment: string;
  cakeName: string;
  date: Date;
  verified: boolean;
}

export interface Occasion {
  id: string;
  name: string;
  description: string;
  image: string;
  cakeCount: number;
  featuredCakes: string[];
}

export interface NavigationItem {
  label: string;
  href: string;
  children?: NavigationItem[];
}