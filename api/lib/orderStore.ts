import { promises as fs } from 'fs';
import path from 'path';

// --- Type Definitions (duplicated from src/lib/schemas.ts for API compatibility) ---

interface CakeSize {
  id: string;
  name: string;
  servings: number;
  price: number;
  diameter: number;
  height: number;
  tiers: number;
}

interface CustomizationOptions {
  size: string;
  tiers: number;
  flavor: string;
  frostingColor: string;
  decorationStyle: string;
  personalizedText?: string;
  toppings: string[];
}

interface CartItemInput {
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

interface CustomerInfoInput {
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
  pickupLocation?: string;
}

interface CreateOrderInput {
  items: CartItemInput[];
  customer: CustomerInfoInput;
  subtotal: number;
  tax: number;
  deliveryFee: number;
  total: number;
}

interface OrderResponse {
  success: boolean;
  orderId?: string;
  orderRef?: string;
  message?: string;
  errors?: Record<string, string[]>;
}

type OrderStatus = 'pending' | 'confirmed' | 'baking' | 'out_for_delivery' | 'completed' | 'cancelled';
type PaymentStatus = 'unpaid' | 'paid' | 'refunded';

interface StoredOrder extends CreateOrderInput {
  orderId: string;
  orderRef: string;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  stripeSessionId?: string;
  createdAt: string;
}

// --- Configuration ---

const IS_VERCEL = process.env.VERCEL === '1';
const IS_PRODUCTION = process.env.NODE_ENV === 'production';

// Support Vercel's custom connection prefixes (e.g., STORAGE_DATABASE_URL, STORAGE_POSTGRES_URL)
function getDatabaseUrl(): string | undefined {
  return (
    process.env.DATABASE_URL ||
    process.env.POSTGRES_URL ||
    process.env.STORAGE_DATABASE_URL ||
    process.env.STORAGE_POSTGRES_URL ||
    Object.entries(process.env).find(([k, v]) => 
      (k.endsWith('_DATABASE_URL') || k.endsWith('_POSTGRES_URL')) && 
      !k.includes('NON_POOLING') && 
      Boolean(v)
    )?.[1]
  );
}

const DATABASE_URL = getDatabaseUrl();
const USE_TMP_STORAGE = (IS_VERCEL || IS_PRODUCTION) && !DATABASE_URL && !process.env.SUPABASE_URL;

const DATA_DIR = USE_TMP_STORAGE
  ? '/tmp'
  : path.resolve(process.cwd(), 'data');

const ORDERS_FILE = path.join(DATA_DIR, 'orders.json');

if (USE_TMP_STORAGE) {
  console.warn('[orderStore] No DATABASE_URL/SUPABASE_URL set — using ephemeral /tmp/orders.json on Vercel. Orders will be lost on cold starts. Set a database env var for persistence.');
}

// --- Production Adapters ---

interface OrderAdapter {
  saveOrder(order: StoredOrder): Promise<void>;
  getOrderByRef(orderRef: string): Promise<StoredOrder | null>;
  getOrderById(orderId: string): Promise<StoredOrder | null>;
  listOrders(): Promise<StoredOrder[]>;
  updateOrderStatus(idOrRef: string, status: OrderStatus): Promise<StoredOrder | null>;
  getOrderByRefAndEmail(orderRef: string, email: string): Promise<StoredOrder | null>;
  markOrderPaid(orderIdOrSessionId: string, stripeSessionId: string): Promise<StoredOrder | null>;
}

// JSON File Adapter (Development / Fallback)
class JsonFileAdapter implements OrderAdapter {
  private async ensureDataDir(): Promise<void> {
    try {
      await fs.access(DATA_DIR);
    } catch {
      await fs.mkdir(DATA_DIR, { recursive: true });
    }
  }

  private async readOrders(): Promise<StoredOrder[]> {
    await this.ensureDataDir();
    try {
      const content = await fs.readFile(ORDERS_FILE, 'utf-8');
      return JSON.parse(content) as StoredOrder[];
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code === 'ENOENT') {
        return [];
      }
      throw error;
    }
  }

  private async writeOrders(orders: StoredOrder[]): Promise<void> {
    await this.ensureDataDir();
    await fs.writeFile(ORDERS_FILE, JSON.stringify(orders, null, 2), 'utf-8');
  }

  async saveOrder(order: StoredOrder): Promise<void> {
    const orders = await this.readOrders();
    orders.push(order);
    await this.writeOrders(orders);
  }

  async getOrderByRef(orderRef: string): Promise<StoredOrder | null> {
    const orders = await this.readOrders();
    return orders.find(o => o.orderRef === orderRef) || null;
  }

  async getOrderById(orderId: string): Promise<StoredOrder | null> {
    const orders = await this.readOrders();
    return orders.find(o => o.orderId === orderId) || null;
  }

  async listOrders(): Promise<StoredOrder[]> {
    const orders = await this.readOrders();
    return orders.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  async updateOrderStatus(idOrRef: string, status: OrderStatus): Promise<StoredOrder | null> {
    const orders = await this.readOrders();
    const index = orders.findIndex(o => o.orderId === idOrRef || o.orderRef === idOrRef);
    if (index === -1) return null;
    orders[index].status = status;
    await this.writeOrders(orders);
    return orders[index];
  }

  async getOrderByRefAndEmail(orderRef: string, email: string): Promise<StoredOrder | null> {
    const orders = await this.readOrders();
    const normalizedRef = orderRef.trim().toUpperCase();
    const normalizedEmail = email.trim().toLowerCase();
    return orders.find(o => 
      o.orderRef.toUpperCase() === normalizedRef && 
      o.customer.email.toLowerCase() === normalizedEmail
    ) || null;
  }

  async markOrderPaid(orderIdOrSessionId: string, stripeSessionId: string): Promise<StoredOrder | null> {
    const orders = await this.readOrders();
    const index = orders.findIndex(o => o.orderId === orderIdOrSessionId || o.stripeSessionId === orderIdOrSessionId || o.orderRef === orderIdOrSessionId);
    if (index === -1) return null;
    orders[index].paymentStatus = 'paid';
    orders[index].stripeSessionId = stripeSessionId;
    if (orders[index].status === 'pending') {
      orders[index].status = 'confirmed';
    }
    await this.writeOrders(orders);
    return orders[index];
  }
}

// Neon/PostgreSQL Adapter (Production)
class NeonAdapter implements OrderAdapter {
  private sql: any;
  private initialized = false;

  constructor() {
    // Lazy-load to avoid build-time dependency issues
  }

  private async ensureInitialized() {
    if (this.initialized) return;
    
    const { neon } = await import('@neondatabase/serverless');
    // Use the resolved DATABASE_URL (supports Vercel custom prefixes)
    const databaseUrl = DATABASE_URL!;
    this.sql = neon(databaseUrl);
    this.initialized = true;
    
    // Idempotent table creation with full schema
    await this.ensureOrdersTable();
  }

  private async ensureOrdersTable() {
    await this.sql`
      CREATE TABLE IF NOT EXISTS orders (
        order_id TEXT PRIMARY KEY,
        order_ref TEXT UNIQUE NOT NULL,
        status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'baking', 'out_for_delivery', 'completed', 'cancelled')),
        payment_status TEXT NOT NULL DEFAULT 'unpaid' CHECK (payment_status IN ('unpaid', 'paid', 'refunded')),
        stripe_session_id TEXT,
        delivery_method TEXT NOT NULL DEFAULT 'delivery',
        preferred_date TEXT,
        preferred_time TEXT,
        special_instructions TEXT,
        customer JSONB NOT NULL,
        items JSONB NOT NULL,
        subtotal NUMERIC(10,2) NOT NULL,
        tax NUMERIC(10,2) NOT NULL,
        delivery_fee NUMERIC(10,2) NOT NULL,
        total NUMERIC(10,2) NOT NULL,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      )
    `;
    
    // Add any missing columns idempotently
    await this.sql`
      ALTER TABLE orders 
      ADD COLUMN IF NOT EXISTS payment_status TEXT NOT NULL DEFAULT 'unpaid' CHECK (payment_status IN ('unpaid', 'paid', 'refunded')),
      ADD COLUMN IF NOT EXISTS stripe_session_id TEXT,
      ADD COLUMN IF NOT EXISTS delivery_method TEXT NOT NULL DEFAULT 'delivery',
      ADD COLUMN IF NOT EXISTS preferred_date TEXT,
      ADD COLUMN IF NOT EXISTS preferred_time TEXT,
      ADD COLUMN IF NOT EXISTS special_instructions TEXT,
      ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    `;
    
    // Add status check constraint if not exists (for existing tables)
    try {
      await this.sql`
        ALTER TABLE orders DROP CONSTRAINT IF EXISTS orders_status_check;
        ALTER TABLE orders ADD CONSTRAINT orders_status_check CHECK (status IN ('pending', 'confirmed', 'baking', 'out_for_delivery', 'completed', 'cancelled'));
      `;
    } catch {
      // Ignore if constraint already exists
    }
    
    // Add payment_status check constraint if not exists
    try {
      await this.sql`
        ALTER TABLE orders DROP CONSTRAINT IF EXISTS orders_payment_status_check;
        ALTER TABLE orders ADD CONSTRAINT orders_payment_status_check CHECK (payment_status IN ('unpaid', 'paid', 'refunded'));
      `;
    } catch {
      // Ignore if constraint already exists
    }
  }

  private async getClient() {
    if (!this.initialized) {
      await this.ensureInitialized();
    }
    return this.sql;
  }

  async saveOrder(order: StoredOrder): Promise<void> {
    const sql = await this.getClient();
    await sql`
      INSERT INTO orders (order_id, order_ref, status, payment_status, stripe_session_id, delivery_method, preferred_date, preferred_time, special_instructions, customer, items, subtotal, tax, delivery_fee, total, created_at, updated_at)
      VALUES (${order.orderId}, ${order.orderRef}, ${order.status}, ${order.paymentStatus}, ${order.stripeSessionId}, ${order.customer.deliveryType || 'delivery'}, ${order.customer.preferredDate || null}, ${order.customer.preferredTime || null}, ${order.customer.instructions || null}, ${JSON.stringify(order.customer)}, ${JSON.stringify(order.items)}, ${order.subtotal}, ${order.tax}, ${order.deliveryFee}, ${order.total}, ${order.createdAt}, NOW())
      ON CONFLICT (order_id) DO UPDATE SET
        status = EXCLUDED.status,
        payment_status = EXCLUDED.payment_status,
        stripe_session_id = EXCLUDED.stripe_session_id,
        delivery_method = EXCLUDED.delivery_method,
        preferred_date = EXCLUDED.preferred_date,
        preferred_time = EXCLUDED.preferred_time,
        special_instructions = EXCLUDED.special_instructions,
        customer = EXCLUDED.customer,
        items = EXCLUDED.items,
        subtotal = EXCLUDED.subtotal,
        tax = EXCLUDED.tax,
        delivery_fee = EXCLUDED.delivery_fee,
        total = EXCLUDED.total,
        updated_at = NOW()
    `;
  }

  async getOrderByRef(orderRef: string): Promise<StoredOrder | null> {
    const sql = await this.getClient();
    const result = await sql`SELECT * FROM orders WHERE order_ref = ${orderRef} LIMIT 1`;
    return result[0] ? this.mapRow(result[0]) : null;
  }

  async getOrderById(orderId: string): Promise<StoredOrder | null> {
    const sql = await this.getClient();
    const result = await sql`SELECT * FROM orders WHERE order_id = ${orderId} LIMIT 1`;
    return result[0] ? this.mapRow(result[0]) : null;
  }

  async listOrders(): Promise<StoredOrder[]> {
    const sql = await this.getClient();
    const result = await sql`SELECT * FROM orders ORDER BY created_at DESC`;
    return result.map((row: any) => this.mapRow(row));
  }

  async updateOrderStatus(idOrRef: string, status: OrderStatus): Promise<StoredOrder | null> {
    const sql = await this.getClient();
    const result = await sql`
      UPDATE orders SET status = ${status} WHERE order_id = ${idOrRef} OR order_ref = ${idOrRef}
      RETURNING *
    `;
    return result[0] ? this.mapRow(result[0]) : null;
  }

  async getOrderByRefAndEmail(orderRef: string, email: string): Promise<StoredOrder | null> {
    const sql = await this.getClient();
    const normalizedRef = orderRef.trim().toUpperCase();
    const normalizedEmail = email.trim().toLowerCase();
    const result = await sql`
      SELECT * FROM orders 
      WHERE UPPER(order_ref) = ${normalizedRef} 
      AND LOWER(customer->>'email') = ${normalizedEmail}
      LIMIT 1
    `;
    return result[0] ? this.mapRow(result[0]) : null;
  }

  async markOrderPaid(orderIdOrSessionId: string, stripeSessionId: string): Promise<StoredOrder | null> {
    const sql = await this.getClient();
    const result = await sql`
      UPDATE orders 
      SET payment_status = 'paid', 
          stripe_session_id = ${stripeSessionId},
          status = CASE WHEN status = 'pending' THEN 'confirmed' ELSE status END
      WHERE order_id = ${orderIdOrSessionId} 
         OR stripe_session_id = ${orderIdOrSessionId}
         OR order_ref = ${orderIdOrSessionId}
      RETURNING *
    `;
    return result[0] ? this.mapRow(result[0]) : null;
  }

  private mapRow(row: any): StoredOrder {
    return {
      orderId: row.order_id,
      orderRef: row.order_ref,
      status: row.status,
      paymentStatus: row.payment_status || 'unpaid',
      stripeSessionId: row.stripe_session_id,
      customer: row.customer,
      items: row.items,
      subtotal: Number(row.subtotal),
      tax: Number(row.tax),
      deliveryFee: Number(row.delivery_fee),
      total: Number(row.total),
      createdAt: row.created_at,
      updatedAt: row.updated_at,
    } as StoredOrder;
  }
}

// Supabase Adapter (Production)
class SupabaseAdapter implements OrderAdapter {
  private client: any;

  constructor() {
    // Lazy-load to avoid build-time dependency issues
  }

  private async getClient() {
    if (!this.client) {
      const { createClient } = await import('@supabase/supabase-js');
      this.client = createClient(
        process.env.SUPABASE_URL!,
        process.env.SUPABASE_SERVICE_ROLE_KEY!
      );
    }
    return this.client;
  }

  async saveOrder(order: StoredOrder): Promise<void> {
    const client = await this.getClient();
    const { error } = await client
      .from('orders')
      .upsert({
        order_id: order.orderId,
        order_ref: order.orderRef,
        status: order.status,
        payment_status: order.paymentStatus,
        stripe_session_id: order.stripeSessionId,
        customer: order.customer,
        items: order.items,
        subtotal: order.subtotal,
        tax: order.tax,
        delivery_fee: order.deliveryFee,
        total: order.total,
        created_at: order.createdAt,
      }, { onConflict: 'order_id' });
    if (error) throw error;
  }

  async getOrderByRef(orderRef: string): Promise<StoredOrder | null> {
    const client = await this.getClient();
    const { data, error } = await client
      .from('orders')
      .select('*')
      .eq('order_ref', orderRef)
      .single();
    if (error || !data) return null;
    return this.mapRow(data);
  }

  async getOrderById(orderId: string): Promise<StoredOrder | null> {
    const client = await this.getClient();
    const { data, error } = await client
      .from('orders')
      .select('*')
      .eq('order_id', orderId)
      .single();
    if (error || !data) return null;
    return this.mapRow(data);
  }

  async listOrders(): Promise<StoredOrder[]> {
    const client = await this.getClient();
    const { data, error } = await client
      .from('orders')
      .select('*')
      .order('created_at', { ascending: false });
    if (error || !data) return [];
    return data.map((row: any) => this.mapRow(row));
  }

  async updateOrderStatus(idOrRef: string, status: OrderStatus): Promise<StoredOrder | null> {
    const client = await this.getClient();
    const { data, error } = await client
      .from('orders')
      .update({ status })
      .or(`order_id.eq.${idOrRef},order_ref.eq.${idOrRef}`)
      .select()
      .single();
    if (error || !data) return null;
    return this.mapRow(data);
  }

  async getOrderByRefAndEmail(orderRef: string, email: string): Promise<StoredOrder | null> {
    const client = await this.getClient();
    const normalizedRef = orderRef.trim().toUpperCase();
    const normalizedEmail = email.trim().toLowerCase();
    const { data, error } = await client
      .from('orders')
      .select('*')
      .eq('order_ref', normalizedRef)
      .ilike('customer->>email', normalizedEmail)
      .single();
    if (error || !data) return null;
    return this.mapRow(data);
  }

  async markOrderPaid(orderIdOrSessionId: string, stripeSessionId: string): Promise<StoredOrder | null> {
    const client = await this.getClient();
    const { data, error } = await client
      .from('orders')
      .update({
        payment_status: 'paid',
        stripe_session_id: stripeSessionId,
        status: 'confirmed',
      })
      .or(`order_id.eq.${orderIdOrSessionId},stripe_session_id.eq.${orderIdOrSessionId},order_ref.eq.${orderIdOrSessionId}`)
      .select()
      .single();
    if (error || !data) return null;
    return this.mapRow(data);
  }

  private mapRow(row: any): StoredOrder {
    return {
      orderId: row.order_id,
      orderRef: row.order_ref,
      status: row.status,
      paymentStatus: row.payment_status || 'unpaid',
      stripeSessionId: row.stripe_session_id,
      customer: row.customer,
      items: row.items,
      subtotal: Number(row.subtotal),
      tax: Number(row.tax),
      deliveryFee: Number(row.delivery_fee),
      total: Number(row.total),
      createdAt: row.created_at,
      updatedAt: row.updated_at,
    } as StoredOrder;
  }
}

// --- Notification Adapters ---

interface NotificationAdapter {
  sendOrderNotification(order: StoredOrder): Promise<void>;
}

class WebhookNotificationAdapter implements NotificationAdapter {
  async sendOrderNotification(order: StoredOrder): Promise<void> {
    const webhookUrl = process.env.ORDER_WEBHOOK_URL;
    if (!webhookUrl) return;

    const payload = formatOrderNotification(order);
    
    try {
      const response = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!response.ok) {
        console.warn('Webhook notification failed:', response.status, await response.text());
      }
    } catch (error) {
      console.warn('Webhook notification error:', error);
    }
  }
}

class ResendNotificationAdapter implements NotificationAdapter {
  async sendOrderNotification(order: StoredOrder): Promise<void> {
    const apiKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.BAKERY_NOTIFY_EMAIL;
    if (!apiKey || !toEmail) return;

    const { Resend } = await import('resend');
    const resend = new Resend(apiKey);

    const html = formatOrderEmailHtml(order);
    
    try {
      await resend.emails.send({
        from: 'ÉCLAT Patisserie <orders@eclat-patisserie.com>',
        to: toEmail,
        subject: `New Order: ${order.orderRef}`,
        html,
      });
    } catch (error) {
      console.warn('Resend notification error:', error);
    }
  }
}

// --- Adapter Factory ---

function createOrderAdapter(): OrderAdapter {
  // Priority: Neon > Supabase > JSON File
  if (process.env.DATABASE_URL) {
    console.log('[orderStore] Using Neon/PostgreSQL adapter');
    return new NeonAdapter();
  }
  if (process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY) {
    console.log('[orderStore] Using Supabase adapter');
    return new SupabaseAdapter();
  }
  if (USE_TMP_STORAGE) {
    console.log('[orderStore] Using JSON file adapter (Vercel ephemeral /tmp)');
  } else {
    console.log('[orderStore] Using JSON file adapter (development)');
  }
  return new JsonFileAdapter();
}

function createNotificationAdapters(): NotificationAdapter[] {
  const adapters: NotificationAdapter[] = [];
  
  if (process.env.ORDER_WEBHOOK_URL) {
    adapters.push(new WebhookNotificationAdapter());
  }
  if (process.env.RESEND_API_KEY && process.env.BAKERY_NOTIFY_EMAIL) {
    adapters.push(new ResendNotificationAdapter());
  }
  
  return adapters;
}

// --- Formatting Helpers ---

function formatOrderNotification(order: StoredOrder): any {
  const itemsSummary = order.items.map((item: any) => 
    `${item.quantity}x ${item.name} (${item.size?.name || 'Custom'}) - $${(item.price * item.quantity).toFixed(2)}`
  ).join('\n');

  return {
    text: `🎂 New Order: ${order.orderRef}`,
    blocks: [
      { type: 'header', text: { type: 'plain_text', text: `🎂 New Order: ${order.orderRef}` } },
      { type: 'section', fields: [
        { type: 'mrkdwn', text: `*Order ID:* ${order.orderId}` },
        { type: 'mrkdwn', text: `*Status:* ${order.status}` },
        { type: 'mrkdwn', text: `*Customer:* ${order.customer.name}` },
        { type: 'mrkdwn', text: `*Email:* ${order.customer.email}` },
        { type: 'mrkdwn', text: `*Phone:* ${order.customer.phone}` },
        { type: 'mrkdwn', text: `*Type:* ${order.customer.deliveryType}` },
      ]},
      { type: 'section', text: { type: 'mrkdwn', text: `*Delivery:* ${order.customer.deliveryType === 'delivery' ? order.customer.address + ', ' + order.customer.city + ' ' + order.customer.zipCode : 'Pickup at bakery'}` }},
      { type: 'section', text: { type: 'mrkdwn', text: `*Preferred:* ${order.customer.preferredDate} at ${order.customer.preferredTime}` }},
      { type: 'divider' },
      { type: 'section', text: { type: 'mrkdwn', text: `*Items:*\n${itemsSummary}` }},
      { type: 'section', fields: [
        { type: 'mrkdwn', text: `*Subtotal:* $${order.subtotal.toFixed(2)}` },
        { type: 'mrkdwn', text: `*Tax:* $${order.tax.toFixed(2)}` },
        { type: 'mrkdwn', text: `*Delivery:* $${order.deliveryFee.toFixed(2)}` },
        { type: 'mrkdwn', text: `*Total:* $${order.total.toFixed(2)}` },
      ]},
    ],
  };
}

function formatOrderEmailHtml(order: StoredOrder): string {
  const itemsHtml = order.items.map((item: any) => `
    <tr>
      <td style="padding: 12px; border-bottom: 1px solid #e8d5d5;">${item.quantity}x ${item.name}</td>
      <td style="padding: 12px; border-bottom: 1px solid #e8d5d5;">${item.size?.name || 'Custom'}</td>
      <td style="padding: 12px; border-bottom: 1px solid #e8d5d5; text-align: right;">$${(item.price * item.quantity).toFixed(2)}</td>
    </tr>
  `).join('');

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
    </head>
    <body style="font-family: Georgia, serif; max-width: 600px; margin: 0 auto; padding: 20px; background: #FFFDF8;">
      <div style="background: white; border-radius: 16px; padding: 32px; box-shadow: 0 4px 20px rgba(61,43,31,0.08);">
        <h1 style="color: #3D2B1F; font-family: 'Playfair Display', Georgia, serif; margin: 0 0 8px; font-size: 28px;">New Order Received</h1>
        <p style="color: #C9A876; font-size: 18px; margin: 0 0 24px;">${order.orderRef}</p>
        
        <div style="background: #F5F0E8; border-radius: 12px; padding: 20px; margin-bottom: 24px;">
          <h2 style="color: #3D2B1F; margin: 0 0 16px; font-size: 18px;">Customer Details</h2>
          <p style="margin: 4px 0; color: #3D2B1F;"><strong>Name:</strong> ${order.customer.name}</p>
          <p style="margin: 4px 0; color: #3D2B1F;"><strong>Email:</strong> ${order.customer.email}</p>
          <p style="margin: 4px 0; color: #3D2B1F;"><strong>Phone:</strong> ${order.customer.phone}</p>
          <p style="margin: 4px 0; color: #3D2B1F;"><strong>Type:</strong> ${order.customer.deliveryType === 'delivery' ? 'Delivery' : 'Pickup'}</p>
          ${order.customer.deliveryType === 'delivery' ? `
            <p style="margin: 4px 0; color: #3D2B1F;"><strong>Address:</strong> ${order.customer.address}, ${order.customer.city} ${order.customer.zipCode}</p>
          ` : ''}
          <p style="margin: 4px 0; color: #3D2B1F;"><strong>Preferred:</strong> ${order.customer.preferredDate} at ${order.customer.preferredTime}</p>
          ${order.customer.instructions ? `<p style="margin: 4px 0; color: #3D2B1F;"><strong>Notes:</strong> ${order.customer.instructions}</p>` : ''}
        </div>

        <h2 style="color: #3D2B1F; margin: 24px 0 16px; font-size: 18px;">Items</h2>
        <table style="width: 100%; border-collapse: collapse;">
          <thead>
            <tr style="background: #F5F0E8;">
              <th style="padding: 12px; text-align: left; color: #3D2B1F;">Item</th>
              <th style="padding: 12px; text-align: left; color: #3D2B1F;">Size</th>
              <th style="padding: 12px; text-align: right; color: #3D2B1F;">Total</th>
            </tr>
          </thead>
          <tbody>
            ${itemsHtml}
          </tbody>
        </table>

        <div style="margin-top: 24px; padding-top: 16px; border-top: 2px solid #C9A876;">
          <p style="margin: 4px 0; color: #3D2B1F;"><strong>Subtotal:</strong> $${order.subtotal.toFixed(2)}</p>
          <p style="margin: 4px 0; color: #3D2B1F;"><strong>Tax (8%):</strong> $${order.tax.toFixed(2)}</p>
          <p style="margin: 4px 0; color: #3D2B1F;"><strong>Delivery:</strong> ${order.deliveryFee === 0 ? 'Free' : '$' + order.deliveryFee.toFixed(2)}</p>
          <p style="margin: 16px 0 0; font-size: 20px; color: #3D2B1F;"><strong>Total: $${order.total.toFixed(2)}</strong></p>
        </div>

        <p style="margin-top: 32px; color: #999; font-size: 14px;">Order placed at ${new Date(order.createdAt).toLocaleString()}</p>
      </div>
    </body>
    </html>
  `;
}

// --- Public API ---

let adapter: OrderAdapter | null = null;
let notificationAdapters: NotificationAdapter[] | null = null;

function getAdapter(): OrderAdapter {
  if (!adapter) adapter = createOrderAdapter();
  return adapter;
}

function getNotificationAdapters(): NotificationAdapter[] {
  if (!notificationAdapters) notificationAdapters = createNotificationAdapters();
  return notificationAdapters;
}

export async function createOrder(input: CreateOrderInput): Promise<OrderResponse> {
  try {
    const orderAdapter = getAdapter();
    const notifiers = getNotificationAdapters();
    
    const orderId = `ord_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
    const orderRef = generateOrderRef();
    
    const newOrder: StoredOrder = {
      ...input,
      orderId,
      orderRef,
      status: 'pending',
      paymentStatus: 'unpaid',
      createdAt: new Date().toISOString(),
    };
    
    await orderAdapter.saveOrder(newOrder);
    
    // Fire-and-forget notifications (don't block order response)
    for (const notifier of notifiers) {
      notifier.sendOrderNotification(newOrder).catch(err => 
        console.warn('Notification failed (non-blocking):', err)
      );
    }
    
    return {
      success: true,
      orderId,
      orderRef,
      message: 'Order created successfully',
    };
  } catch (error) {
    console.error('Failed to create order:', error);
    return {
      success: false,
      message: 'Failed to create order. Please try again.',
    };
  }
}

export async function getOrderByRef(orderRef: string): Promise<StoredOrder | null> {
  const orderAdapter = getAdapter();
  return orderAdapter.getOrderByRef(orderRef);
}

export async function getOrderById(orderId: string): Promise<StoredOrder | null> {
  const orderAdapter = getAdapter();
  return orderAdapter.getOrderById(orderId);
}

export async function listOrders(): Promise<StoredOrder[]> {
  const orderAdapter = getAdapter();
  return orderAdapter.listOrders();
}

export async function updateOrderStatus(idOrRef: string, status: OrderStatus): Promise<StoredOrder | null> {
  const orderAdapter = getAdapter();
  return orderAdapter.updateOrderStatus(idOrRef, status);
}

export async function getOrderByRefAndEmail(orderRef: string, email: string): Promise<StoredOrder | null> {
  const orderAdapter = getAdapter();
  return orderAdapter.getOrderByRefAndEmail(orderRef, email);
}

export async function markOrderPaid(orderIdOrSessionId: string, stripeSessionId: string): Promise<StoredOrder | null> {
  const orderAdapter = getAdapter();
  return orderAdapter.markOrderPaid(orderIdOrSessionId, stripeSessionId);
}

function generateOrderRef(): string {
  const timestamp = Date.now().toString(36).toUpperCase();
  const random = Math.random().toString(36).substring(2, 8).toUpperCase();
  return `EC-${timestamp}-${random}`;
}