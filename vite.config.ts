import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { promises as fs } from 'fs'
import path from 'path'

// Cake data for dev middleware (mirrors src/data/cakes.ts)
const cakes = [
  { id: 'velvet-dream', name: 'Velvet Dream', price: 85, category: 'signature' },
  { id: 'midnight-chocolate', name: 'Midnight Chocolate', price: 110, category: 'signature' },
  { id: 'strawberry-elegance', name: 'Strawberry Elegance', price: 95, category: 'signature' },
  { id: 'golden-bloom', name: 'Golden Bloom', price: 145, category: 'signature' },
  { id: 'raspberry-cloud', name: 'Raspberry Cloud', price: 105, category: 'signature' },
  { id: 'royal-wedding', name: 'Royal Wedding', price: 450, category: 'wedding' },
  { id: 'lemon-lavender', name: 'Lemon Lavender Dream', price: 90, category: 'signature' },
  { id: 'pistachio-rose', name: 'Pistachio Rose', price: 120, category: 'signature' },
  { id: 'caramel-praline', name: 'Salted Caramel Praline', price: 100, category: 'signature' },
]

const cakeSizes = [
  { id: 'small', name: 'Intimate (6")', servings: 8, price: 0, diameter: 6, height: 4, tiers: 1 },
  { id: 'medium', name: 'Classic (8")', servings: 16, price: 25, diameter: 8, height: 4, tiers: 1 },
  { id: 'large', name: 'Grand (10")', servings: 24, price: 50, diameter: 10, height: 4, tiers: 1 },
  { id: 'two-tier', name: 'Two-Tier', servings: 40, price: 120, diameter: 10, height: 8, tiers: 2 },
  { id: 'three-tier', name: 'Three-Tier', servings: 70, price: 250, diameter: 12, height: 12, tiers: 3 },
]

function isCustomCake(cakeId: string): boolean {
  return cakeId.startsWith('custom-')
}

// Import shared pricing functions from api/lib (Node.js compatible)
async function getPricingModule() {
  return import('./api/lib/pricing.ts')
}

// Import admin session and CSRF utilities for dev middleware
async function getAdminSessionModule() {
  return import('./api/lib/adminSessions.ts');
}

async function getCsrfModule() {
  return import('./api/lib/csrf.ts');
}

async function getOrderStoreModule() {
  return import('./api/lib/orderStore.ts');
}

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

function isSameOrigin(req: { headers: Record<string, string | string[] | undefined> }): boolean {
  const origin = req.headers.origin;
  const host = req.headers.host;
  if (!origin || !host) return true;
  try {
    const originUrl = new URL(Array.isArray(origin) ? origin[0] : origin);
    const hostValue = Array.isArray(host) ? host[0] : host;
    // Allow localhost variants
    if (originUrl.host === hostValue) return true;
    // Allow localhost with/without port
    if (originUrl.hostname === 'localhost' && hostValue.startsWith('localhost')) return true;
    if (originUrl.hostname === '127.0.0.1' && hostValue.startsWith('127.0.0.1')) return true;
    return false;
  } catch {
    return false;
  }
}

// Shared in-memory admin session store for dev mode
const adminSessionsStore = new Map<string, { token: string; expiresAt: number; ip: string; userAgent?: string }>();

function getAdminSessionsStore() {
  return adminSessionsStore;
}

// Shared in-memory order store for dev mode
const ordersStore = new Map<string, any>();

function getOrdersStore() {
  return ordersStore;
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    // Vite dev middleware for /api/orders
    {
      name: 'api-orders-middleware',
      configureServer(server) {
        server.middlewares.use('/api/orders', async (req, res) => {
          if (req.method !== 'POST') {
            res.statusCode = 405
            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify({ success: false, message: 'Method not allowed' }))
            return
          }

          try {
            // Read request body
            const body = await new Promise<string>((resolve) => {
              let data = ''
              req.on('data', chunk => data += chunk)
              req.on('end', () => resolve(data))
            })

            const parsedBody = JSON.parse(body)

            // Validate using inline schema (aligned with src/lib/schemas.ts and api/orders.ts)
            const validation = validateOrder(parsedBody, cakes, cakeSizes)
            
            if (!validation.success) {
              res.statusCode = 400
              res.setHeader('Content-Type', 'application/json')
              res.end(JSON.stringify({
                success: false,
                message: 'Validation failed',
                errors: validation.errors,
              }))
              return
            }

            const input = validation.data

            // Recalculate totals server-side using shared pricing logic
            const pricing = await getPricingModule()
            const serverTotals = calculateServerTotals(input.items, cakes, cakeSizes, pricing)
            
            const tolerance = 0.01
            if (
              Math.abs(input.subtotal - serverTotals.subtotal) > tolerance ||
              Math.abs(input.tax - serverTotals.tax) > tolerance ||
              Math.abs(input.deliveryFee - serverTotals.deliveryFee) > tolerance ||
              Math.abs(input.total - serverTotals.total) > tolerance
            ) {
              console.warn('[dev] Client/server total mismatch:', { client: input, server: serverTotals })
              input.subtotal = serverTotals.subtotal
              input.tax = serverTotals.tax
              input.deliveryFee = serverTotals.deliveryFee
              input.total = serverTotals.total
            }

            // Persist order
            const result = await persistOrder(input)
            
            if (!result.success || !result.order) {
              res.statusCode = 500
              res.setHeader('Content-Type', 'application/json')
              res.end(JSON.stringify({ success: false, message: result.message || 'Failed to create order' }))
              return
            }
            
            const order = result.order
            const stripeSecretKey = process.env.STRIPE_SECRET_KEY
            const origin = req.headers.origin || `http://${req.headers.host}`
            
            if (stripeSecretKey && order) {
              // Create Stripe Checkout Session
              try {
                const Stripe = (await import('stripe')).default
                const stripe = new Stripe(stripeSecretKey)
                
                const lineItems = order.items.map((item: any) => ({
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
                
                const session = await stripe.checkout.sessions.create({
                  mode: 'payment',
                  line_items: lineItems,
                  client_reference_id: order.orderId,
                  metadata: {
                    orderId: order.orderId,
                    orderRef: order.orderRef,
                  },
                  customer_email: order.customer.email,
                  success_url: `${origin}/checkout?success=1&ref=${order.orderRef}&email=${encodeURIComponent(order.customer.email)}&session_id={CHECKOUT_SESSION_ID}`,
                  cancel_url: `${origin}/checkout?canceled=1&ref=${order.orderRef}`,
                })
                
                // Save stripe session ID on the order (update the file)
                const ORDERS_FILE = path.join(path.resolve(process.cwd(), 'data'), 'orders.json')
                const content = await fs.readFile(ORDERS_FILE, 'utf-8')
                const orders = JSON.parse(content)
                const orderIndex = orders.findIndex((o: any) => o.orderId === order.orderId)
                if (orderIndex !== -1) {
                  orders[orderIndex].stripeSessionId = session.id
                  await fs.writeFile(ORDERS_FILE, JSON.stringify(orders, null, 2), 'utf-8')
                }
                
                res.writeHead(201, { 'Content-Type': 'application/json' })
                return res.end(JSON.stringify({
                  success: true,
                  orderId: order.orderId,
                  orderRef: order.orderRef,
                  checkoutUrl: session.url,
                }))
              } catch (stripeError) {
                console.error('[dev] Stripe session creation failed:', stripeError)
                // Fall through to return order without checkout URL
              }
            }
            
            // No Stripe configured or Stripe failed - return order without checkout URL
            res.statusCode = 201
            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify({ success: true, orderId: order.orderId, orderRef: order.orderRef }))
          } catch (error) {
            console.error('[dev] Order API error:', error)
            res.statusCode = 500
            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify({ success: false, message: 'Internal server error' }))
          }
        })
      },
    },
    // Vite dev middleware for /api/admin/orders
    {
      name: 'api-admin-orders-middleware',
      configureServer(server) {
        server.middlewares.use('/api/admin/orders', async (req, res) => {
          // Authenticate via admin_session cookie (in-memory for dev)
          const cookieHeader = req.headers.cookie;
          const sessionToken = getCookieValue(cookieHeader, 'admin_session');
          
          if (!sessionToken) {
            res.statusCode = 401;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ success: false, message: 'Unauthorized' }));
            return;
          }

          const adminSessions = getAdminSessionsStore();
          const session = adminSessions.get(sessionToken);
          if (!session || session.expiresAt < Date.now()) {
            res.statusCode = 401;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ success: false, message: 'Unauthorized' }));
            return;
          }

          // CSRF + Origin check for state-changing methods
          const isStateChanging = !['GET', 'HEAD', 'OPTIONS'].includes(req.method ?? '');
          if (isStateChanging) {
            const { csrfProtection } = await getCsrfModule();
            if (!csrfProtection(req, res)) {
              res.statusCode = 403;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ success: false, message: 'Invalid CSRF token' }));
              return;
            }
            if (!isSameOrigin(req)) {
              res.statusCode = 403;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ success: false, message: 'Cross-origin request not allowed' }));
              return;
            }
          }

          try {
            // In-memory order store for dev
            const ordersStore = getOrdersStore();

            if (req.method === 'GET') {
              const orders = Array.from(ordersStore.values());
              res.statusCode = 200;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ success: true, orders }));
              return;
            }

            if (req.method === 'PATCH') {
              const body = await new Promise<string>((resolve) => {
                let data = '';
                req.on('data', chunk => data += chunk);
                req.on('end', () => resolve(data));
              });
              const { id, status } = JSON.parse(body);

              if (!id || !status) {
                res.statusCode = 400;
                res.setHeader('Content-Type', 'application/json');
                res.end(JSON.stringify({ success: false, message: 'Missing required fields: id and status' }));
                return;
              }

              const validStatuses = ['pending', 'confirmed', 'baking', 'out_for_delivery', 'completed', 'cancelled'];
              if (!validStatuses.includes(status)) {
                res.statusCode = 400;
                res.setHeader('Content-Type', 'application/json');
                res.end(JSON.stringify({ success: false, message: `Invalid status. Must be one of: ${validStatuses.join(', ')}` }));
                return;
              }

              const order = ordersStore.get(id);
              if (!order) {
                res.statusCode = 404;
                res.setHeader('Content-Type', 'application/json');
                res.end(JSON.stringify({ success: false, message: 'Order not found' }));
                return;
              }

              order.status = status;
              ordersStore.set(id, order);

              res.statusCode = 200;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ success: true, order }));
              return;
            }

            res.statusCode = 405;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ success: false, message: 'Method not allowed' }));
          } catch (error) {
            console.error('[dev] Admin API error:', error);
            res.statusCode = 500;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ success: false, message: 'Internal server error' }));
          }
        });
      },
    },
    // Vite dev middleware for /api/admin/me
    {
      name: 'api-admin-me-middleware',
      configureServer(server) {
        server.middlewares.use('/api/admin/me', async (req, res) => {
          const { issueCsrfTokens } = await getCsrfModule();
          const cookieHeader = req.headers.cookie;
          const sessionToken = getCookieValue(cookieHeader, 'admin_session');

          if (req.method !== 'GET') {
            res.statusCode = 405;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ success: false, message: 'Method not allowed' }));
            return;
          }

          if (!sessionToken) {
            res.statusCode = 401;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ success: false, authenticated: false, message: 'Unauthorized' }));
            return;
          }

          // In-memory admin session store for dev (shared with login middleware)
          const adminSessions = getAdminSessionsStore();
          const session = adminSessions.get(sessionToken);
          if (!session || session.expiresAt < Date.now()) {
            res.statusCode = 401;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ success: false, authenticated: false, message: 'Unauthorized' }));
            return;
          }

          const { token: csrfToken } = issueCsrfTokens(res);
          res.statusCode = 200;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ success: true, authenticated: true, csrfToken, expiresAt: session.expiresAt }));
        });
      },
    },
    // Vite dev middleware for /api/admin/login
    {
      name: 'api-admin-login-middleware',
      configureServer(server) {
        // In-memory rate limit store for dev (since no DATABASE_URL in dev)
        const loginRateLimits = new Map<string, { count: number; resetAt: number }>();
        const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
        const MAX_ATTEMPTS = 5;

        function getClientIp(req: any): string {
          const forwarded = req.headers?.['x-forwarded-for'];
          if (forwarded) {
            const ips = (Array.isArray(forwarded) ? forwarded[0] : forwarded).split(',');
            return ips[0].trim();
          }
          const realIp = req.headers?.['x-real-ip'];
          if (realIp) {
            return Array.isArray(realIp) ? realIp[0] : realIp;
          }
          return req.socket?.remoteAddress || req.connection?.remoteAddress || 'unknown';
        }

        function checkRateLimit(ip: string): { allowed: boolean; retryAfterSeconds: number } {
          const now = Date.now();
          const record = loginRateLimits.get(ip);
          if (!record || record.resetAt < now) {
            loginRateLimits.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
            return { allowed: true, retryAfterSeconds: Math.ceil(RATE_LIMIT_WINDOW_MS / 1000) };
          }
          if (record.count >= MAX_ATTEMPTS) {
            return { allowed: false, retryAfterSeconds: Math.ceil((record.resetAt - now) / 1000) };
          }
          record.count++;
          return { allowed: true, retryAfterSeconds: Math.ceil((record.resetAt - now) / 1000) };
        }

        function resetRateLimit(ip: string): void {
          loginRateLimits.delete(ip);
        }

        const SESSION_TTL_MS = 24 * 60 * 60 * 1000; // 24 hours
        const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'eclat-admin-2026';

        function createDevAdminSession(password: string, ip?: string, userAgent?: string) {
          if (password !== ADMIN_PASSWORD) return null;
          const token = Math.random().toString(36).substring(2) + Date.now().toString(36);
          const expiresAt = Date.now() + SESSION_TTL_MS;
          const session = { token, expiresAt, ip: ip || 'unknown', userAgent };
          adminSessionsStore.set(token, session);
          return { token, expiresAt };
        }

        function verifyDevAdminSession(token: string) {
          const session = adminSessionsStore.get(token);
          if (!session || session.expiresAt < Date.now()) return null;
          return { token: session.token, expiresAt: session.expiresAt };
        }

        function revokeDevAdminSession(token: string) {
          return adminSessionsStore.delete(token);
        }

        server.middlewares.use('/api/admin/login', async (req, res) => {
          const { issueCsrfTokens } = await getCsrfModule();

          if (req.method !== 'POST') {
            res.statusCode = 405;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ success: false, message: 'Method not allowed' }));
            return;
          }

          const origin = req.headers.origin;
          const host = req.headers.host;
          if (origin && host) {
            try {
              const originUrl = new URL(Array.isArray(origin) ? origin[0] : origin);
              if (originUrl.host !== (Array.isArray(host) ? host[0] : host)) {
                res.statusCode = 403;
                res.setHeader('Content-Type', 'application/json');
                res.end(JSON.stringify({ success: false, message: 'Cross-origin request not allowed' }));
                return;
              }
            } catch {
              res.statusCode = 403;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ success: false, message: 'Cross-origin request not allowed' }));
              return;
            }
          }

          const ip = getClientIp(req);
          const rateLimit = checkRateLimit(ip);
          if (!rateLimit.allowed) {
            res.setHeader('Retry-After', String(rateLimit.retryAfterSeconds));
            res.statusCode = 429;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ success: false, message: 'Too many login attempts. Please try again later.', retryAfterSeconds: rateLimit.retryAfterSeconds }));
            return;
          }

          const body = await new Promise<string>((resolve) => {
            let data = '';
            req.on('data', chunk => data += chunk);
            req.on('end', () => resolve(data));
          });
          const { password } = JSON.parse(body) as { password?: string };
          if (!password || typeof password !== 'string' || password.trim() === '') {
            res.statusCode = 400;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ success: false, message: 'Password is required' }));
            return;
          }

          const session = createDevAdminSession(password.trim(), ip, req.headers['user-agent'] as string | undefined);
          if (!session) {
            res.statusCode = 401;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ success: false, message: 'Invalid password' }));
            return;
          }

          resetRateLimit(ip);

          const isSecure = process.env.NODE_ENV === 'production' || process.env.VERCEL === '1';
          const secureSuffix = isSecure ? '; Secure' : '';
          const sessionCookie = `admin_session=${session.token}; HttpOnly${secureSuffix}; Path=/; SameSite=Lax; Max-Age=86400`;
          
          const existing = res.getHeader('Set-Cookie');
          if (existing === undefined) {
            res.setHeader('Set-Cookie', sessionCookie);
          } else if (Array.isArray(existing)) {
            res.setHeader('Set-Cookie', [...existing, sessionCookie]);
          } else {
            res.setHeader('Set-Cookie', [existing, sessionCookie]);
          }

          const { token: csrfToken } = issueCsrfTokens(res);

          res.statusCode = 200;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ success: true, csrfToken, expiresAt: session.expiresAt }));
        });
      },
    },
    // Vite dev middleware for /api/admin/logout
    {
      name: 'api-admin-logout-middleware',
      configureServer(server) {
        server.middlewares.use('/api/admin/logout', async (req, res) => {
          const { clearCsrfCookie } = await getCsrfModule();

          if (req.method !== 'POST') {
            res.statusCode = 405;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ success: false, message: 'Method not allowed' }));
            return;
          }

          const cookieHeader = req.headers.cookie;
          const token = getCookieValue(cookieHeader, 'admin_session');

          // In-memory admin session store for dev (shared with login middleware)
          const adminSessions = getAdminSessionsStore();
          if (token) {
            adminSessions.delete(token);
          }

          const clearSessionCookie = 'admin_session=; HttpOnly; Path=/; SameSite=Lax; Max-Age=0';
          
          const existing = res.getHeader('Set-Cookie');
          if (existing === undefined) {
            res.setHeader('Set-Cookie', clearSessionCookie);
          } else if (Array.isArray(existing)) {
            res.setHeader('Set-Cookie', [...existing, clearSessionCookie]);
          } else {
            res.setHeader('Set-Cookie', [existing, clearSessionCookie]);
          }

          clearCsrfCookie(res);

          res.statusCode = 200;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ success: true, message: 'Logged out successfully' }));
        });
      },
    },
    // Vite dev middleware for /api/orders/track
    {
      name: 'api-orders-track-middleware',
      configureServer(server) {
        server.middlewares.use('/api/orders/track', async (req, res) => {
          try {
            // Support both GET (query params) and POST (body)
            let orderRef: string | undefined;
            let email: string | undefined;

            if (req.method === 'GET') {
              const url = new URL(req.url || '', `http://${req.headers.host}`);
              orderRef = url.searchParams.get('ref') || url.searchParams.get('orderRef') || undefined;
              email = url.searchParams.get('email') || undefined;
            } else if (req.method === 'POST') {
              const body = await new Promise<string>((resolve) => {
                let data = ''
                req.on('data', chunk => data += chunk)
                req.on('end', () => resolve(data))
              })
              const parsedBody = JSON.parse(body)
              orderRef = parsedBody.orderRef || parsedBody.ref
              email = parsedBody.email
            } else {
              res.statusCode = 405
              res.setHeader('Content-Type', 'application/json')
              res.end(JSON.stringify({ success: false, message: 'Method not allowed. Use GET or POST.' }))
              return
            }

            // Validate inputs
            if (!orderRef || !email) {
              res.statusCode = 400
              res.setHeader('Content-Type', 'application/json')
              res.end(JSON.stringify({ success: false, message: 'Missing required parameters: orderRef (or ref) and email are required.' }))
              return
            }

            const normalizedRef = orderRef.trim().toUpperCase()
            const normalizedEmail = email.trim().toLowerCase()

            if (!normalizedRef.startsWith('EC-')) {
              res.statusCode = 400
              res.setHeader('Content-Type', 'application/json')
              res.end(JSON.stringify({ success: false, message: 'Invalid order reference format. Expected format: EC-XXXXXX-XXXXXX' }))
              return
            }

            // Import orderStore and lookup
            const { getOrderByRefAndEmail } = await import('./api/lib/orderStore.ts')
            const order = await getOrderByRefAndEmail(normalizedRef, normalizedEmail)

            if (!order) {
              res.statusCode = 404
              res.setHeader('Content-Type', 'application/json')
              res.end(JSON.stringify({ success: false, message: 'No order found matching that reference and email. Please check your details and try again.' }))
              return
            }

            // Sanitize order for public tracking
            const sanitizedOrder = {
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
            }

            res.statusCode = 200
            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify({ success: true, order: sanitizedOrder }))
          } catch (error) {
            console.error('[dev] Order tracking API error:', error)
            res.statusCode = 500
            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify({ success: false, message: 'Internal server error. Please try again later.' }))
          }
        })
      },
    },
    // Vite dev middleware for /api/webhooks/stripe
    {
      name: 'api-webhooks-stripe-middleware',
      configureServer(server) {
        server.middlewares.use('/api/webhooks/stripe', async (req, res) => {
          if (req.method !== 'POST') {
            res.statusCode = 405
            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify({ error: 'Method not allowed' }))
            return
          }

          // For dev, we'll just log and return success without full Stripe verification
          // In production, this would use Stripe's constructEvent with the webhook secret
          console.log('[dev] Stripe webhook received (dev mode - no signature verification)')
          
          try {
            const body = await new Promise<string>((resolve) => {
              let data = ''
              req.on('data', chunk => data += chunk)
              req.on('end', () => resolve(data))
            })
            
            const event = JSON.parse(body)
            
            // Handle checkout.session.completed in dev mode
            if (event.type === 'checkout.session.completed') {
              const session = event.data.object
              const orderId = session.metadata?.orderId
              const stripeSessionId = session.id
              
              if (orderId) {
                const { markOrderPaid } = await import('./api/lib/orderStore.ts')
                const order = await markOrderPaid(orderId, stripeSessionId)
                if (order) {
                  console.log('[dev] Order marked as paid via webhook:', order.orderRef)
                }
              }
            }
            
            res.statusCode = 200
            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify({ received: true }))
          } catch (error) {
            console.error('[dev] Stripe webhook error:', error)
            res.statusCode = 500
            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify({ error: 'Internal server error' }))
          }
        })
      },
    },
  ],
})

function calculateServerTotals(items: any[], cakes: any[], cakeSizes: any[], pricing: any) {
  const pricedItems = items.map(item => {
    let unitPrice = item.price
    
    if (isCustomCake(item.cakeId)) {
      // For custom cakes, recalculate from customizations if available
      if (item.customizations && item.size) {
        const { unitPrice: calculated } = pricing.calculateCustomCakePrice({ size: item.size, customizations: item.customizations })
        unitPrice = calculated
      }
      if (!item.customizations) {
        console.warn('[dev] Custom cake missing customizations, trusting client price:', item.cakeId)
      }
    } else {
      // Standard cakes: recalculate from catalog
      const cake = cakes.find((c: any) => c.id === item.cakeId)
      if (!cake) return { price: item.price, quantity: item.quantity }
      
      const size = cakeSizes.find((s: any) => s.id === item.size.id)
      if (!size) return { price: item.price, quantity: item.quantity }
      
      let calculatedPrice = cake.price + size.price
      
      if (item.customizations) {
        const { unitPrice: customPrice } = pricing.calculateCustomCakePrice({ size, customizations: item.customizations })
        calculatedPrice = customPrice
      }
      
      unitPrice = calculatedPrice
    }
    
    return { price: unitPrice, quantity: item.quantity }
  })
  
  return pricing.calculateOrderTotals(pricedItems)
}

function validateOrder(body: any, cakes: any[], cakeSizes: any[]) {
  const errors: Record<string, string[]> = {}
  
  if (!body.items || !Array.isArray(body.items) || body.items.length === 0) {
    errors.items = ['At least one item required']
  } else {
    for (let i = 0; i < body.items.length; i++) {
      const item = body.items[i]
      if (!item.cakeId || (!isCustomCake(item.cakeId) && !cakes.find((c: any) => c.id === item.cakeId))) {
        errors[`items[${i}].cakeId`] = ['Invalid cake ID']
      }
      if (!item.size?.id || !cakeSizes.find((s: any) => s.id === item.size.id)) {
        errors[`items[${i}].size`] = ['Invalid size']
      }
      if (!item.quantity || item.quantity < 1 || item.quantity > 10) {
        errors[`items[${i}].quantity`] = ['Quantity must be 1-10']
      }
    }
  }
  
  if (!body.customer) {
    errors.customer = ['Customer info required']
  } else {
    const c = body.customer
    if (!c.name || c.name.length < 2) errors['customer.name'] = ['Name must be at least 2 characters']
    if (!c.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c.email)) errors['customer.email'] = ['Valid email required']
    if (!c.phone || c.phone.length < 7) errors['customer.phone'] = ['Valid phone required']
    if (!c.deliveryType || !['delivery', 'pickup'].includes(c.deliveryType)) errors['customer.deliveryType'] = ['Invalid delivery type']
    if (!c.preferredDate) errors['customer.preferredDate'] = ['Preferred date required']
    if (!c.preferredTime) errors['customer.preferredTime'] = ['Preferred time required']
    if (c.deliveryType === 'delivery' && !c.address) errors['customer.address'] = ['Address required for delivery']
    if (c.zipCode && (c.zipCode.length < 3 || c.zipCode.length > 12)) errors['customer.zipCode'] = ['Invalid postal code']
  }
  
  if (typeof body.subtotal !== 'number' || body.subtotal < 0) errors.subtotal = ['Invalid subtotal']
  if (typeof body.tax !== 'number' || body.tax < 0) errors.tax = ['Invalid tax']
  if (typeof body.deliveryFee !== 'number' || body.deliveryFee < 0) errors.deliveryFee = ['Invalid delivery fee']
  if (typeof body.total !== 'number' || body.total < 0) errors.total = ['Invalid total']
  
  if (Object.keys(errors).length > 0) {
    return { success: false, errors }
  }
  
  return { success: true, data: body }
}

async function persistOrder(input: any) {
  const DATA_DIR = path.resolve(process.cwd(), 'data')
  const ORDERS_FILE = path.join(DATA_DIR, 'orders.json')
  
  try {
    await fs.access(DATA_DIR)
  } catch {
    await fs.mkdir(DATA_DIR, { recursive: true })
  }
  
  let orders: any[] = []
  try {
    const content = await fs.readFile(ORDERS_FILE, 'utf-8')
    orders = JSON.parse(content)
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== 'ENOENT') throw error
  }
  
  const orderId = `ord_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`
  const orderRef = generateOrderRef()
  
  const newOrder = {
    ...input,
    orderId,
    orderRef,
    status: 'pending',
    paymentStatus: 'unpaid',
    createdAt: new Date().toISOString(),
  }
  
  orders.push(newOrder)
  await fs.writeFile(ORDERS_FILE, JSON.stringify(orders, null, 2), 'utf-8')
  
  return { success: true, orderId, orderRef, message: 'Order created successfully', order: newOrder }
}

function generateOrderRef(): string {
  const timestamp = Date.now().toString(36).toUpperCase()
  const random = Math.random().toString(36).substring(2, 8).toUpperCase()
  return `EC-${timestamp}-${random}`
}