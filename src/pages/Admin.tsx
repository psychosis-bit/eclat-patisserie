import { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Eye, EyeOff, Search, RefreshCw, LogOut, 
  ChevronDown, Calendar, Clock, MapPin, Phone, Mail,
  Package, CheckCircle, AlertCircle, XCircle, Loader2,
  DollarSign, Users, ShoppingBag, ArrowLeft
} from 'lucide-react';
import { useToast } from '../components/ui/Toast';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Select } from '../components/ui/Select';

type OrderStatus = 'pending' | 'confirmed' | 'baking' | 'out_for_delivery' | 'completed' | 'cancelled';

interface CustomerInfo {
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

interface CartItem {
  id: string;
  cakeId: string;
  name: string;
  price: number;
  quantity: number;
  size: {
    id: string;
    name: string;
    servings: number;
    price: number;
    diameter: number;
    height: number;
    tiers: number;
  };
  image: string;
  customizations?: {
    size: string;
    tiers: number;
    flavor: string;
    frostingColor: string;
    decorationStyle: string;
    personalizedText?: string;
    toppings: string[];
  };
  isCustom?: boolean;
}

type PaymentStatus = 'unpaid' | 'paid' | 'refunded';

interface Order {
  orderId: string;
  orderRef: string;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  customer: CustomerInfo;
  items: CartItem[];
  subtotal: number;
  tax: number;
  deliveryFee: number;
  total: number;
  createdAt: string;
}

interface MeResponse {
  success: boolean;
  authenticated: boolean;
  csrfToken?: string;
  expiresAt?: number;
  message?: string;
}

interface LoginResponse {
  success: boolean;
  csrfToken?: string;
  expiresAt?: number;
  message?: string;
  retryAfterSeconds?: number;
}

interface OrdersResponse {
  success: boolean;
  orders?: Order[];
  message?: string;
}

interface StatusUpdateResponse {
  success: boolean;
  order?: Order;
  message?: string;
}

const STATUS_LABELS: Record<OrderStatus, string> = {
  pending: 'Pending',
  confirmed: 'Confirmed',
  baking: 'Baking',
  out_for_delivery: 'Out for Delivery',
  completed: 'Completed',
  cancelled: 'Cancelled',
};

const STATUS_COLORS: Record<OrderStatus, string> = {
  pending: 'bg-eclat-gold/20 text-eclat-gold border-eclat-gold/30',
  confirmed: 'bg-blue-100 text-blue-700 border-blue-200',
  baking: 'bg-orange-100 text-orange-700 border-orange-200',
  out_for_delivery: 'bg-purple-100 text-purple-700 border-purple-200',
  completed: 'bg-green-100 text-green-700 border-green-200',
  cancelled: 'bg-red-100 text-red-700 border-red-200',
};

const PAYMENT_STATUS_COLORS: Record<PaymentStatus, string> = {
  unpaid: 'bg-amber-100 text-amber-700 border-amber-200',
  paid: 'bg-green-100 text-green-700 border-green-200',
  refunded: 'bg-blue-100 text-blue-700 border-blue-200',
};

const PAYMENT_STATUS_LABELS: Record<PaymentStatus, string> = {
  unpaid: 'Unpaid',
  paid: 'Paid',
  refunded: 'Refunded',
};

const STATUS_ICONS: Record<OrderStatus, React.ReactNode> = {
  pending: <Clock className="w-4 h-4" />,
  confirmed: <CheckCircle className="w-4 h-4" />,
  baking: <Package className="w-4 h-4" />,
  out_for_delivery: <AlertCircle className="w-4 h-4" />,
  completed: <CheckCircle className="w-4 h-4" />,
  cancelled: <XCircle className="w-4 h-4" />,
};

const STATUSES: OrderStatus[] = ['pending', 'confirmed', 'baking', 'out_for_delivery', 'completed', 'cancelled'];

export default function Admin() {
  const { toast } = useToast();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [orders, setOrders] = useState<Order[]>([]);
  const [filteredOrders, setFilteredOrders] = useState<Order[]>([]);
  const [statusFilter, setStatusFilter] = useState<OrderStatus | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [expandedOrderId, setExpandedOrderId] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const csrfTokenRef = useRef<string | null>(null);

  const applyFilters = useCallback((orderList: Order[]) => {
    let result = orderList;
    
    if (statusFilter !== 'all') {
      result = result.filter(o => o.status === statusFilter);
    }
    
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(o => 
        o.orderRef.toLowerCase().includes(query) ||
        o.customer.name.toLowerCase().includes(query) ||
        o.customer.email.toLowerCase().includes(query)
      );
    }
    
    setFilteredOrders(result);
  }, [statusFilter, searchQuery]);

  const fetchOrders = useCallback(async () => {
    setIsRefreshing(true);
    try {
      const response = await fetch('/api/admin/orders', {
        credentials: 'include',
      });
      if (response.ok) {
        const data = await response.json() as OrdersResponse;
        if (data.success && data.orders) {
          setOrders(data.orders);
          applyFilters(data.orders);
        }
      } else if (response.status === 401) {
        setIsAuthenticated(false);
        csrfTokenRef.current = null;
        toast('Session expired. Please sign in again.', 'error');
      }
    } catch (error) {
      console.error('Failed to fetch orders:', error);
      toast('Failed to load orders', 'error');
    } finally {
      setIsRefreshing(false);
    }
  }, [applyFilters, toast]);

  // Check for existing session on mount
  useEffect(() => {
    let mounted = true;
    const checkAuth = async () => {
      try {
        const response = await fetch('/api/admin/me', {
          credentials: 'include',
        });
        if (response.ok) {
          const data = await response.json() as MeResponse;
          if (data.success && data.authenticated) {
            csrfTokenRef.current = data.csrfToken || null;
            if (mounted) {
              setIsAuthenticated(true);
              await fetchOrders();
            }
          } else {
            if (mounted) {
              setIsAuthenticated(false);
              csrfTokenRef.current = null;
            }
          }
        } else {
          if (mounted) {
            setIsAuthenticated(false);
            csrfTokenRef.current = null;
          }
        }
      } catch (error) {
        console.error('Auth check failed:', error);
        if (mounted) {
          setIsAuthenticated(false);
          csrfTokenRef.current = null;
        }
      } finally {
        if (mounted) {
          setIsCheckingAuth(false);
        }
      }
    };
    checkAuth();
    return () => { mounted = false; };
  }, [fetchOrders]);

  useEffect(() => {
    applyFilters(orders);
  }, [orders, applyFilters]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const response = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ password }),
      });
      const data = await response.json() as LoginResponse;
      if (response.ok && data.success) {
        csrfTokenRef.current = data.csrfToken || null;
        setIsAuthenticated(true);
        setPassword('');
        toast('Welcome to the Bakery Admin', 'success');
        await fetchOrders();
      } else if (response.status === 429) {
        const retryAfter = data.retryAfterSeconds 
          ? ` Please try again in ${data.retryAfterSeconds} seconds.`
          : '';
        toast(`Too many login attempts.${retryAfter}`, 'error');
      } else {
        toast(data.message || 'Invalid password', 'error');
      }
    } catch (error) {
      console.error('Login error:', error);
      toast('Login failed', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      const headers: Record<string, string> = { 'Content-Type': 'application/json' };
      if (csrfTokenRef.current) {
        headers['x-csrf-token'] = csrfTokenRef.current;
      }
      await fetch('/api/admin/logout', {
        method: 'POST',
        headers,
        credentials: 'include',
      });
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      csrfTokenRef.current = null;
      setIsAuthenticated(false);
      setOrders([]);
      setFilteredOrders([]);
      toast('Signed out successfully', 'info');
    }
  };

  const handleStatusChange = async (orderId: string, newStatus: OrderStatus) => {
    try {
      const headers: Record<string, string> = { 'Content-Type': 'application/json' };
      if (csrfTokenRef.current) {
        headers['x-csrf-token'] = csrfTokenRef.current;
      }
      const response = await fetch('/api/admin/orders', {
        method: 'PATCH',
        headers,
        credentials: 'include',
        body: JSON.stringify({ id: orderId, status: newStatus }),
      });
      if (response.ok) {
        const data = await response.json() as StatusUpdateResponse;
        if (data.success && data.order) {
          setOrders(prev => prev.map(o => o.orderId === orderId ? data.order! : o));
          toast(`Order ${data.order.orderRef} status updated to ${STATUS_LABELS[newStatus]}`, 'success');
        }
      } else if (response.status === 401) {
        csrfTokenRef.current = null;
        setIsAuthenticated(false);
        toast('Session expired. Please sign in again.', 'error');
      } else {
        toast('Failed to update status', 'error');
      }
    } catch (error) {
      console.error('Status update error:', error);
      toast('Failed to update status', 'error');
    }
  };

  const toggleExpand = (orderId: string) => {
    setExpandedOrderId(prev => prev === orderId ? null : orderId);
  };

  // KPI Calculations
  const kpis = useMemo(() => {
    const today = new Date().toISOString().split('T')[0];
    return {
      totalOrders: orders.length,
      pendingOrders: orders.filter(o => ['pending', 'confirmed', 'baking', 'out_for_delivery'].includes(o.status)).length,
      todaysDeliveries: orders.filter(o => 
        o.customer.preferredDate === today && 
        ['confirmed', 'baking', 'out_for_delivery'].includes(o.status)
      ).length,
      totalRevenue: orders.filter(o => o.status !== 'cancelled').reduce((sum, o) => sum + o.total, 0),
    };
  }, [orders]);

  if (isCheckingAuth) {
    return (
      <div className="min-h-screen bg-eclat-cream flex items-center justify-center pt-32 px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-md"
        >
          <div className="bg-eclat-ivory/50 rounded-3xl p-8 lg:p-12 border border-eclat-ivory shadow-xl">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-eclat-gold/20 rounded-full flex items-center justify-center">
                <Package className="w-8 h-8 text-eclat-gold" />
              </div>
              <Loader2 className="w-8 h-8 mx-auto text-eclat-gold animate-spin" />
              <p className="text-eclat-chocolate/60 mt-4">Checking session...</p>
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-eclat-cream flex items-center justify-center pt-32 px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-md"
        >
          <div className="bg-eclat-ivory/50 rounded-3xl p-8 lg:p-12 border border-eclat-ivory shadow-xl">
            <div className="text-center mb-8">
              <div className="w-16 h-16 mx-auto mb-4 bg-eclat-gold/20 rounded-full flex items-center justify-center">
                <Package className="w-8 h-8 text-eclat-gold" />
              </div>
              <h1 className="font-serif text-3xl lg:text-4xl font-medium text-eclat-charcoal mb-2">
                Bakery Admin
              </h1>
              <p className="text-eclat-chocolate/60">Enter password to access the orders dashboard</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-6">
              <div className="relative">
                <label htmlFor="admin-password" className="block text-sm font-medium text-eclat-chocolate mb-2">
                  Admin Password
                </label>
                <div className="relative">
                  <Input
                    id="admin-password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter admin password"
                    className="pr-12"
                    autoComplete="current-password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-[38px] text-eclat-chocolate/50 hover:text-eclat-chocolate transition-colors"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              <Button
                type="submit"
                variant="primary"
                fullWidth
                size="lg"
                loading={isLoading}
                className="py-4 text-lg"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Signing in...
                  </>
                ) : (
                  'Access Dashboard'
                )}
              </Button>
            </form>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-eclat-cream">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-40 bg-eclat-cream/95 backdrop-blur-md border-b border-eclat-ivory">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-eclat-gold/20 rounded-xl flex items-center justify-center">
              <Package className="w-5 h-5 text-eclat-gold" />
            </div>
            <div>
              <h1 className="font-serif text-xl font-medium text-eclat-charcoal">Bakery Admin</h1>
              <p className="text-xs text-eclat-chocolate/50">Orders Dashboard</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="secondary" size="sm" onClick={fetchOrders} loading={isRefreshing}>
              <RefreshCw className={isRefreshing ? 'w-4 h-4 animate-spin' : 'w-4 h-4'} />
              Refresh
            </Button>
            <Button variant="ghost" size="sm" onClick={handleLogout}>
              <LogOut className="w-4 h-4 mr-1" />
              Sign Out
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-24 pb-16 px-6">
        <div className="max-w-7xl mx-auto">
          {/* KPI Cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8"
          >
            <KpiCard
              icon={<ShoppingBag className="w-6 h-6" />}
              label="Total Orders"
              value={kpis.totalOrders}
              color="text-eclat-chocolate"
              bgColor="bg-eclat-ivory/50"
            />
            <KpiCard
              icon={<Clock className="w-6 h-6" />}
              label="Active Orders"
              value={kpis.pendingOrders}
              color="text-eclat-gold"
              bgColor="bg-eclat-gold/10"
            />
            <KpiCard
              icon={<Calendar className="w-6 h-6" />}
              label="Today's Deliveries"
              value={kpis.todaysDeliveries}
              color="text-blue-600"
              bgColor="bg-blue-50"
            />
            <KpiCard
              icon={<DollarSign className="w-6 h-6" />}
              label="Total Revenue"
              value={`$${kpis.totalRevenue.toFixed(2)}`}
              color="text-green-600"
              bgColor="bg-green-50"
            />
          </motion.div>

          {/* Filters */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="bg-eclat-ivory/50 rounded-2xl p-6 border border-eclat-ivory mb-8"
          >
            <div className="flex flex-col lg:flex-row lg:items-center gap-4">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-eclat-chocolate/40" />
                <Input
                  placeholder="Search by order ref, customer name, or email..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-12"
                />
              </div>
              <div className="flex items-center gap-3">
                <span className="text-sm text-eclat-chocolate/60">Status:</span>
                <Select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value as OrderStatus | 'all')}
                  options={[
                    { value: 'all', label: 'All Statuses' },
                    ...STATUSES.map(s => ({ value: s, label: STATUS_LABELS[s] }))
                  ]}
                  className="w-48"
                />
              </div>
            </div>
          </motion.div>

          {/* Orders List */}
          <AnimatePresence mode="popLayout">
            {filteredOrders.length === 0 ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-16"
              >
                <Package className="w-16 h-16 text-eclat-chocolate/20 mx-auto mb-4" />
                <h3 className="font-serif text-2xl text-eclat-charcoal mb-2">
                  {searchQuery || statusFilter !== 'all' ? 'No matching orders' : 'No orders yet'}
                </h3>
                <p className="text-eclat-chocolate/50">
                  {searchQuery || statusFilter !== 'all' 
                    ? 'Try adjusting your filters' 
                    : 'Customer orders will appear here'}
                </p>
              </motion.div>
            ) : (
              <motion.div
                key="list"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="space-y-4"
              >
                {filteredOrders.map((order) => (
                  <OrderCard
                    key={order.orderId}
                    order={order}
                    isExpanded={expandedOrderId === order.orderId}
                    onToggleExpand={toggleExpand}
                    onStatusChange={handleStatusChange}
                  />
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}

function KpiCard({ icon, label, value, color, bgColor }: { 
  icon: React.ReactNode; 
  label: string; 
  value: string | number; 
  color: string; 
  bgColor: string; 
}) {
  return (
    <div className={`rounded-2xl p-6 border border-eclat-ivory ${bgColor} flex items-center gap-4`}>
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${color}`}>
        {icon}
      </div>
      <div>
        <p className="text-sm text-eclat-chocolate/60">{label}</p>
        <p className="font-serif text-2xl lg:text-3xl font-medium text-eclat-charcoal mt-1">{value}</p>
      </div>
    </div>
  );
}

function OrderCard({ order, isExpanded, onToggleExpand, onStatusChange }: { 
  order: Order; 
  isExpanded: boolean; 
  onToggleExpand: (id: string) => void; 
  onStatusChange: (id: string, status: OrderStatus) => void; 
}) {
  const createdDate = new Date(order.createdAt);
  const preferredDate = new Date(order.customer.preferredDate);
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-eclat-ivory/50 rounded-2xl border border-eclat-ivory overflow-hidden"
    >
      {/* Card Header */}
      <button
        onClick={() => onToggleExpand(order.orderId)}
        className="w-full px-6 py-4 flex items-center justify-between gap-4 hover:bg-eclat-ivory transition-colors text-left"
        aria-expanded={isExpanded}
      >
        <div className="flex items-center gap-4 min-w-0 flex-1">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-eclat-gold/20 rounded-xl flex items-center justify-center">
              <Package className="w-5 h-5 text-eclat-gold" />
            </div>
            <div className="min-w-0">
              <p className="font-medium text-eclat-charcoal truncate">{order.orderRef}</p>
              <p className="text-sm text-eclat-chocolate/50">
                {createdDate.toLocaleDateString()} at {createdDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-3 flex-shrink-0">
            <div className="text-right hidden sm:block">
              <p className="text-sm text-eclat-chocolate/50">Total</p>
              <p className="font-serif text-lg font-medium text-eclat-charcoal">${order.total.toFixed(2)}</p>
            </div>
            
            <div className="flex items-center gap-2">
              <div className={STATUS_COLORS[order.status] + ' px-3 py-1.5 rounded-full text-sm font-medium flex items-center gap-1.5 whitespace-nowrap'}>
                {STATUS_ICONS[order.status]}
                {STATUS_LABELS[order.status]}
              </div>
              
              <div className={PAYMENT_STATUS_COLORS[order.paymentStatus || 'unpaid'] + ' px-3 py-1.5 rounded-full text-sm font-medium flex items-center gap-1.5 whitespace-nowrap'}>
                {order.paymentStatus === 'paid' ? (
                  <CheckCircle className="w-3.5 h-3.5" />
                ) : order.paymentStatus === 'refunded' ? (
                  <ArrowLeft className="w-3.5 h-3.5" />
                ) : (
                  <AlertCircle className="w-3.5 h-3.5" />
                )}
                {PAYMENT_STATUS_LABELS[order.paymentStatus || 'unpaid']}
              </div>
            </div>
            
            <ChevronDown 
              className={`w-5 h-5 text-eclat-chocolate/50 transition-transform ${isExpanded ? 'rotate-180' : ''}`} 
            />
          </div>
        </div>
      </button>

      {/* Expanded Content */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="border-t border-eclat-ivory bg-eclat-cream/50"
          >
            <div className="p-6 space-y-6">
              {/* Customer & Delivery Info */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <InfoSection title="Customer" icon={<Users className="w-5 h-5" />}>
                  <p className="font-medium text-eclat-charcoal">{order.customer.name}</p>
                  <p className="text-sm text-eclat-chocolate/60 flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5" /> {order.customer.email}
                  </p>
                  <p className="text-sm text-eclat-chocolate/60 flex items-center gap-1.5 mt-1">
                    <Phone className="w-3.5 h-3.5" /> {order.customer.phone}
                  </p>
                </InfoSection>

                <InfoSection title="Delivery" icon={<MapPin className="w-5 h-5" />}>
                  <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${
                    order.customer.deliveryType === 'delivery' 
                      ? 'bg-blue-100 text-blue-700' 
                      : 'bg-green-100 text-green-700'
                  }`}>
                    {order.customer.deliveryType === 'delivery' ? 'Delivery' : 'Pickup'}
                  </span>
                  {order.customer.deliveryType === 'delivery' && (
                    <p className="text-sm text-eclat-chocolate/60 mt-2">
                      {order.customer.address}, {order.customer.city} {order.customer.zipCode}
                    </p>
                  )}
                </InfoSection>

                <InfoSection title="Schedule" icon={<Calendar className="w-5 h-5" />}>
                  <p className="font-medium text-eclat-charcoal flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" />
                    {preferredDate.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
                  </p>
                  <p className="text-sm text-eclat-chocolate/60 flex items-center gap-1.5 mt-1">
                    <Clock className="w-3.5 h-3.5" /> {order.customer.preferredTime}
                  </p>
                </InfoSection>

                {order.customer.instructions && (
                  <InfoSection title="Special Instructions" icon={<AlertCircle className="w-5 h-5" />}>
                    <p className="text-sm text-eclat-chocolate/60 bg-eclat-ivory/50 p-3 rounded-lg">
                      {order.customer.instructions}
                    </p>
                  </InfoSection>
                )}
              </div>

              {/* Items */}
              <div>
                <h4 className="font-serif text-lg font-medium text-eclat-charcoal mb-4 flex items-center gap-2">
                  <Package className="w-5 h-5 text-eclat-gold" />
                  Items ({order.items.length})
                </h4>
                <div className="space-y-3">
                  {order.items.map((item, index) => (
                    <OrderItemCard key={item.id || index} item={item} />
                  ))}
                </div>
              </div>

              {/* Order Totals & Status Update */}
              <div className="grid md:grid-cols-3 gap-6 items-start">
                <div className="md:col-span-2">
                  <h4 className="font-serif text-lg font-medium text-eclat-charcoal mb-4">Order Summary</h4>
                  <div className="bg-eclat-ivory/50 rounded-xl p-4 space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-eclat-chocolate/70">Subtotal</span>
                      <span className="font-medium text-eclat-chocolate">${order.subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-eclat-chocolate/70">Tax (8%)</span>
                      <span className="font-medium text-eclat-chocolate">${order.tax.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-eclat-chocolate/70">Delivery</span>
                      <span className="font-medium text-eclat-chocolate">{order.deliveryFee === 0 ? 'Free' : `$${order.deliveryFee.toFixed(2)}`}</span>
                    </div>
                    <div className="border-t border-eclat-ivory pt-2 flex justify-between font-medium text-lg">
                      <span className="text-eclat-charcoal">Total</span>
                      <span className="text-eclat-charcoal">${order.total.toFixed(2)}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-serif text-lg font-medium text-eclat-charcoal mb-4">Update Status</h4>
                  <div className="bg-eclat-ivory/50 rounded-xl p-4 space-y-3">
                    <Select
                      value={order.status}
                      onChange={(e) => onStatusChange(order.orderId, e.target.value as OrderStatus)}
                      options={STATUSES.map(s => ({ value: s, label: STATUS_LABELS[s] }))}
                      className="w-full"
                    />
                    <p className="text-xs text-eclat-chocolate/50 text-center">
                      Current: <span className="font-medium text-eclat-charcoal">{STATUS_LABELS[order.status]}</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function InfoSection({ title, icon, children }: { title: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="bg-eclat-cream rounded-xl p-4 border border-eclat-ivory">
      <div className="flex items-center gap-2 text-eclat-gold mb-3">
        {icon}
        <h5 className="font-serif text-sm font-medium text-eclat-charcoal">{title}</h5>
      </div>
      <div>{children}</div>
    </div>
  );
}

function OrderItemCard({ item }: { item: CartItem }) {
  const isCustom = item.isCustom || item.cakeId.startsWith('custom-');
  
  return (
    <div className="bg-eclat-cream rounded-xl p-4 border border-eclat-ivory">
      <div className="flex items-start gap-4">
        <div className="w-16 h-16 flex-shrink-0 rounded-lg overflow-hidden bg-eclat-ivory">
          <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h5 className="font-medium text-eclat-charcoal truncate">{item.name}</h5>
            {isCustom && (
              <span className="px-2 py-0.5 text-xs font-medium bg-eclat-gold/20 text-eclat-gold rounded-full">
                Custom
              </span>
            )}
          </div>
          
          <div className="space-y-1 text-sm text-eclat-chocolate/60">
            <p className="flex items-center gap-1.5">
              <Package className="w-3.5 h-3.5" /> Size: {item.size.name} ({item.size.servings} servings)
            </p>
            <p className="flex items-center gap-1.5">
              <DollarSign className="w-3.5 h-3.5" /> Unit: ${item.price.toFixed(2)} × Qty: {item.quantity} = ${(item.price * item.quantity).toFixed(2)}
            </p>
            
            {item.customizations && (
              <div className="mt-2 pt-2 border-t border-eclat-ivory space-y-1">
                <p className="font-medium text-eclat-chocolate/70 text-xs uppercase tracking-wider">Customizations:</p>
                <p className="text-xs"><span className="font-medium">Flavor:</span> {item.customizations.flavor}</p>
                <p className="text-xs"><span className="font-medium">Frosting:</span> {item.customizations.frostingColor}</p>
                <p className="text-xs"><span className="font-medium">Decoration:</span> {item.customizations.decorationStyle}</p>
                {item.customizations.tiers > 1 && (
                  <p className="text-xs"><span className="font-medium">Tiers:</span> {item.customizations.tiers}</p>
                )}
                {item.customizations.personalizedText && (
                  <p className="text-xs"><span className="font-medium">Inscription:</span> "{item.customizations.personalizedText}"</p>
                )}
                {item.customizations.toppings.length > 0 && (
                  <p className="text-xs"><span className="font-medium">Toppings:</span> {item.customizations.toppings.join(', ')}</p>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}