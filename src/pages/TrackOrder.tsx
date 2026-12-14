import { useState, useEffect, useCallback } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Truck, MapPin, Calendar, Clock, Package, 
  CheckCircle, AlertCircle, XCircle, Loader2,
  DollarSign, ArrowLeft
} from 'lucide-react';
import { useToast } from '../components/ui/Toast';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';

type OrderStatus = 'pending' | 'confirmed' | 'baking' | 'out_for_delivery' | 'completed' | 'cancelled';
type PaymentStatus = 'unpaid' | 'paid' | 'refunded';

interface TrackOrderItem {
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
}

interface TrackOrderResponse {
  success: boolean;
  order?: {
    orderRef: string;
    status: OrderStatus;
    paymentStatus: PaymentStatus;
    createdAt: string;
    deliveryType: 'delivery' | 'pickup';
    preferredDate: string;
    preferredTime: string;
    deliveryCity?: string;
    deliveryZipCode?: string;
    items: TrackOrderItem[];
    subtotal: number;
    tax: number;
    deliveryFee: number;
    total: number;
  };
  message?: string;
}

const PAYMENT_STATUS_LABELS: Record<PaymentStatus, string> = {
  unpaid: 'Payment Pending',
  paid: 'Paid',
  refunded: 'Refunded',
};

const PAYMENT_STATUS_COLORS: Record<PaymentStatus, string> = {
  unpaid: 'bg-amber-100 text-amber-700 border-amber-200',
  paid: 'bg-green-100 text-green-700 border-green-200',
  refunded: 'bg-blue-100 text-blue-700 border-blue-200',
};

const STATUS_STEPS: Array<{ key: OrderStatus; label: string; icon: React.ReactNode }> = [
  { key: 'pending', label: 'Order Placed', icon: <Package className="w-5 h-5" /> },
  { key: 'confirmed', label: 'Confirmed', icon: <CheckCircle className="w-5 h-5" /> },
  { key: 'baking', label: 'Baking & Decorating', icon: <Package className="w-5 h-5" /> },
  { key: 'out_for_delivery', label: 'Out for Delivery', icon: <Truck className="w-5 h-5" /> },
  { key: 'completed', label: 'Completed', icon: <CheckCircle className="w-5 h-5" /> },
];

const STATUS_COLORS: Record<OrderStatus, string> = {
  pending: 'bg-eclat-gold/20 text-eclat-gold border-eclat-gold/30',
  confirmed: 'bg-blue-100 text-blue-700 border-blue-200',
  baking: 'bg-orange-100 text-orange-700 border-orange-200',
  out_for_delivery: 'bg-purple-100 text-purple-700 border-purple-200',
  completed: 'bg-green-100 text-green-700 border-green-200',
  cancelled: 'bg-red-100 text-red-700 border-red-200',
};

const STATUS_LABELS: Record<OrderStatus, string> = {
  pending: 'Order Placed',
  confirmed: 'Confirmed',
  baking: 'Baking & Decorating',
  out_for_delivery: 'Out for Delivery',
  completed: 'Completed',
  cancelled: 'Cancelled',
};

export default function TrackOrder() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [order, setOrder] = useState<TrackOrderResponse['order'] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [formRef, setFormRef] = useState<string>('');
  const [formEmail, setFormEmail] = useState<string>('');

  // Initialize form from URL params
  useEffect(() => {
    const ref = searchParams.get('ref') || searchParams.get('orderRef');
    const email = searchParams.get('email');
    if (ref) setFormRef(ref);
    if (email) setFormEmail(email);
  }, [searchParams]);

  const handleTrack = useCallback(async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    
    const ref = formRef.trim();
    const email = formEmail.trim().toLowerCase();
    
    if (!ref || !email) {
      toast('Please enter both order reference and email', 'error');
      return;
    }
    
    if (!ref.toUpperCase().startsWith('EC-')) {
      toast('Invalid order reference format. Expected: EC-XXXXXX-XXXXXX', 'error');
      return;
    }

    setIsLoading(true);
    setError(null);
    setOrder(null);

    try {
      const response = await fetch('/api/orders/track', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderRef: ref, email }),
      });
      
      const data: TrackOrderResponse = await response.json();
      
      if (data.success && data.order) {
        setOrder(data.order);
        // Update URL with params for shareable link
        setSearchParams({ ref: ref.toUpperCase(), email });
        toast('Order found!', 'success');
      } else {
        setError(data.message || 'Order not found');
        toast(data.message || 'Order not found', 'error');
      }
    } catch {
      setError('Failed to look up order. Please try again.');
      toast('Failed to look up order', 'error');
    } finally {
      setIsLoading(false);
    }
  }, [formRef, formEmail, toast, setSearchParams]);

  // Auto-submit if both params present on mount
  useEffect(() => {
    if (formRef && formEmail) {
      handleTrack();
    }
  }, [formRef, formEmail, handleTrack]);

  const handleClear = () => {
    setFormRef('');
    setFormEmail('');
    setOrder(null);
    setError(null);
    setSearchParams({});
  };

  const getStepIndex = (status: OrderStatus): number => {
    return STATUS_STEPS.findIndex(s => s.key === status);
  };

  return (
    <div className="min-h-screen bg-eclat-cream">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-40 bg-eclat-cream/95 backdrop-blur-md border-b border-eclat-ivory">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link to="/" className="font-serif text-xl font-medium text-eclat-charcoal hover:opacity-80 transition-opacity">
            ÉCLAT PATISSERIE
          </Link>
          <Link to="/" className="text-sm text-eclat-chocolate/60 hover:text-eclat-chocolate transition-colors">
            ← Back to Shop
          </Link>
        </div>
      </header>

      <main className="pt-24 pb-16 px-6">
        <div className="max-w-3xl mx-auto">
          {/* Search Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-eclat-ivory/50 rounded-3xl p-6 lg:p-8 border border-eclat-ivory mb-8"
          >
            <div className="text-center mb-8">
              <div className="w-16 h-16 mx-auto mb-4 bg-eclat-gold/20 rounded-full flex items-center justify-center">
                <Truck className="w-8 h-8 text-eclat-gold" />
              </div>
              <h1 className="font-serif text-3xl lg:text-4xl font-medium text-eclat-charcoal mb-2">
                Track Your Order
              </h1>
              <p className="text-eclat-chocolate/60">
                Enter your order reference and email to see real-time status updates
              </p>
            </div>

            <form onSubmit={handleTrack} className="space-y-4 max-w-md mx-auto" noValidate>
              <div>
                <label htmlFor="order-ref" className="block text-sm font-medium text-eclat-chocolate mb-1">
                  Order Reference
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-eclat-chocolate/40 font-mono text-sm">
                    EC-
                  </span>
                  <Input
                    id="order-ref"
                    value={formRef}
                    onChange={(e) => setFormRef(e.target.value.toUpperCase())}
                    placeholder="XXXXXX-XXXXXX"
                    className="pl-14 text-uppercase tracking-wider"
                    maxLength={15}
                    disabled={isLoading}
                  />
                </div>
                <p className="text-xs text-eclat-chocolate/40 mt-1">Format: EC-XXXXXX-XXXXXX</p>
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-eclat-chocolate mb-1">
                  Email Address
                </label>
                <Input
                  id="email"
                  type="email"
                  value={formEmail}
                  onChange={(e) => setFormEmail(e.target.value.toLowerCase())}
                  placeholder="you@example.com"
                  disabled={isLoading}
                />
              </div>

              {error && (
                <motion.p
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-red-600 text-sm flex items-center gap-2 bg-red-50 px-4 py-3 rounded-lg border border-red-200"
                  role="alert"
                >
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  {error}
                </motion.p>
              )}

              <div className="flex gap-3 pt-2">
                <Button
                  type="submit"
                  variant="primary"
                  fullWidth
                  size="lg"
                  loading={isLoading}
                  className="flex-1"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                      Looking up...
                    </>
                  ) : (
                    'Track Order'
                  )}
                </Button>
                {order && (
                  <Button
                    type="button"
                    variant="secondary"
                    fullWidth
                    onClick={handleClear}
                    className="flex-1"
                  >
                    New Search
                  </Button>
                )}
              </div>
            </form>
          </motion.div>

          {/* Order Details */}
          <AnimatePresence mode="wait">
            {order ? (
              <motion.div
                key="order-details"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
              >
                {/* Status Timeline */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1, duration: 0.5 }}
                  className="bg-eclat-ivory/50 rounded-3xl p-6 lg:p-8 border border-eclat-ivory mb-8"
                >
                  <div className="flex items-center justify-between mb-8">
                    <div>
                      <h2 className="font-serif text-2xl font-medium text-eclat-charcoal">
                        Order <span className="text-eclat-gold">{order.orderRef}</span>
                      </h2>
                      <p className="text-eclat-chocolate/60 mt-1">
                        Placed {new Date(order.createdAt).toLocaleDateString('en-US', { 
                          weekday: 'long', 
                          year: 'numeric', 
                          month: 'long', 
                          day: 'numeric' 
                        })}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className={STATUS_COLORS[order.status] + ' px-4 py-2 rounded-full text-sm font-medium flex items-center gap-2 whitespace-nowrap'}>
                        {STATUS_STEPS.find(s => s.key === order.status)?.icon}
                        {STATUS_LABELS[order.status]}
                      </div>
                      
                      <div className={PAYMENT_STATUS_COLORS[order.paymentStatus || 'unpaid'] + ' px-4 py-2 rounded-full text-sm font-medium flex items-center gap-2 whitespace-nowrap'}>
                        {order.paymentStatus === 'paid' ? (
                          <CheckCircle className="w-4 h-4" />
                        ) : order.paymentStatus === 'refunded' ? (
                          <ArrowLeft className="w-4 h-4" />
                        ) : (
                          <AlertCircle className="w-4 h-4" />
                        )}
                        {PAYMENT_STATUS_LABELS[order.paymentStatus || 'unpaid']}
                      </div>
                    </div>
                  </div>

                  {/* Progress Timeline */}
                  <div className="relative">
                    <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-eclat-ivory" style={{ transform: 'translateX(-50%)' }} />
                    <div className="relative flex items-start justify-between">
                      {STATUS_STEPS.map((step, index) => {
                        const isCompleted = getStepIndex(order.status) >= index;
                        const isCurrent = getStepIndex(order.status) === index;
                        const isCancelled = order.status === 'cancelled';
                        
                        return (
                          <motion.div
                            key={step.key}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.15 + index * 0.1, duration: 0.4 }}
                            className="relative flex flex-col items-center w-1/5"
                          >
                            <div className={`
                              w-12 h-12 rounded-full flex items-center justify-center border-3 transition-all duration-300 relative z-10
                              ${isCompleted 
                                ? 'bg-eclat-gold border-eclat-gold text-eclat-cream' 
                                : isCurrent 
                                  ? 'bg-eclat-cream border-eclat-gold text-eclat-gold ring-4 ring-eclat-gold/20' 
                                  : 'bg-eclat-cream border-eclat-ivory text-eclat-chocolate/30'
                              }
                              ${isCancelled && !isCompleted ? 'border-red-300 text-red-400' : ''}
                            `}>
                              {isCompleted ? (
                                <CheckCircle className="w-6 h-6" />
                              ) : isCurrent ? (
                                <Loader2 className="w-6 h-6 animate-spin" />
                              ) : (
                                step.icon
                              )}
                            </div>
                            <div className="absolute top-[50px] left-1/2 w-px h-12 bg-eclat-ivory" style={{ transform: 'translateX(-50%)' }} />
                            <p className={`
                              mt-3 text-center text-sm font-medium w-32
                              ${isCompleted ? 'text-eclat-gold' : isCurrent ? 'text-eclat-charcoal' : 'text-eclat-chocolate/40'}
                              ${isCancelled && !isCompleted ? 'text-red-400' : ''}
                            `}>
                              {isCancelled && index > 0 ? 'Cancelled' : step.label}
                            </p>
                          </motion.div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Cancelled Banner */}
                  {order.status === 'cancelled' && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-8 p-4 rounded-xl bg-red-50 border border-red-200 flex items-center gap-3 text-red-700"
                      role="alert"
                    >
                      <XCircle className="w-6 h-6 flex-shrink-0" />
                      <div>
                        <p className="font-medium">This order has been cancelled</p>
                        <p className="text-sm text-red-600 mt-1">If you have questions, please contact us at <a href="mailto:orders@eclat-patisserie.com" className="underline hover:text-red-700">orders@eclat-patisserie.com</a></p>
                      </div>
                    </motion.div>
                  )}
                </motion.div>

                {/* Order Info & Items */}
                <div className="grid lg:grid-cols-3 gap-6">
                  {/* Delivery Info */}
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2, duration: 0.5 }}
                    className="lg:col-span-1 space-y-6"
                  >
                    <div className="bg-eclat-ivory/50 rounded-2xl p-6 border border-eclat-ivory">
                      <h3 className="font-serif text-xl font-medium text-eclat-charcoal mb-4 flex items-center gap-2">
                        <Truck className="w-5 h-5 text-eclat-gold" />
                        Delivery Details
                      </h3>
                      <div className="space-y-4">
                        <div className="flex items-center gap-3 p-3 bg-eclat-cream rounded-xl border border-eclat-ivory">
                          <div className="w-10 h-10 bg-eclat-gold/20 rounded-xl flex items-center justify-center">
                            {order.deliveryType === 'delivery' ? <Truck className="w-5 h-5 text-eclat-gold" /> : <MapPin className="w-5 h-5 text-eclat-gold" />}
                          </div>
                          <div>
                            <p className="text-sm text-eclat-chocolate/50">Method</p>
                            <p className="font-medium text-eclat-charcoal capitalize">{order.deliveryType}</p>
                          </div>
                        </div>

                        {order.deliveryType === 'delivery' && order.deliveryCity && (
                          <div className="flex items-center gap-3 p-3 bg-eclat-cream rounded-xl border border-eclat-ivory">
                            <div className="w-10 h-10 bg-eclat-gold/20 rounded-xl flex items-center justify-center">
                              <MapPin className="w-5 h-5 text-eclat-gold" />
                            </div>
                            <div>
                              <p className="text-sm text-eclat-chocolate/50">Address</p>
                              <p className="font-medium text-eclat-charcoal">
                                {order.deliveryCity} {order.deliveryZipCode}
                              </p>
                            </div>
                          </div>
                        )}

                        <div className="flex items-center gap-3 p-3 bg-eclat-cream rounded-xl border border-eclat-ivory">
                          <div className="w-10 h-10 bg-eclat-gold/20 rounded-xl flex items-center justify-center">
                            <Calendar className="w-5 h-5 text-eclat-gold" />
                          </div>
                          <div>
                            <p className="text-sm text-eclat-chocolate/50">Preferred Date</p>
                            <p className="font-medium text-eclat-charcoal">
                              {new Date(order.preferredDate).toLocaleDateString('en-US', { 
                                weekday: 'long', 
                                year: 'numeric', 
                                month: 'long', 
                                day: 'numeric' 
                              })}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-3 p-3 bg-eclat-cream rounded-xl border border-eclat-ivory">
                          <div className="w-10 h-10 bg-eclat-gold/20 rounded-xl flex items-center justify-center">
                            <Clock className="w-5 h-5 text-eclat-gold" />
                          </div>
                          <div>
                            <p className="text-sm text-eclat-chocolate/50">Preferred Time</p>
                            <p className="font-medium text-eclat-charcoal">{order.preferredTime}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>

                  {/* Items & Totals */}
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2, duration: 0.5 }}
                    className="lg:col-span-2 space-y-6"
                  >
                    <div className="bg-eclat-ivory/50 rounded-2xl p-6 border border-eclat-ivory">
                      <h3 className="font-serif text-xl font-medium text-eclat-charcoal mb-4 flex items-center gap-2">
                        <Package className="w-5 h-5 text-eclat-gold" />
                        Your Cakes
                      </h3>
                      <div className="space-y-4">
                        {order.items.map((item, index) => (
                          <motion.div
                            key={item.name + index}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 + index * 0.1, duration: 0.4 }}
                            className="bg-eclat-cream rounded-xl p-4 border border-eclat-ivory"
                          >
                            <div className="flex items-start gap-4">
                              <div className="w-16 h-16 flex-shrink-0 rounded-lg overflow-hidden bg-eclat-ivory">
                                <div className="w-full h-full bg-gradient-to-br from-eclat-gold/20 to-eclat-soft-gold/20 flex items-center justify-center">
                                  <Package className="w-8 h-8 text-eclat-gold/50" />
                                </div>
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 mb-1">
                                  <h4 className="font-medium text-eclat-charcoal truncate">{item.name}</h4>
                                  {item.customizations && (
                                    <span className="px-2 py-0.5 text-xs font-medium bg-eclat-gold/20 text-eclat-gold rounded-full">
                                      Custom
                                    </span>
                                  )}
                                </div>
                                <div className="space-y-1 text-sm text-eclat-chocolate/60">
                                  <p className="flex items-center gap-1.5">
                                    <Package className="w-3.5 h-3.5" /> Size: {item.size} ({item.quantity}×)
                                  </p>
                                  <p className="flex items-center gap-1.5">
                                    <span className="font-medium">Unit:</span> ${item.price.toFixed(2)} × Qty: {item.quantity} = <span className="font-medium">${(item.price * item.quantity).toFixed(2)}</span>
                                  </p>
                                  
                                  {item.customizations && (
                                    <div className="mt-2 pt-2 border-t border-eclat-ivory space-y-1">
                                      <p className="font-medium text-eclat-chocolate/70 text-xs uppercase tracking-wider">Customizations:</p>
                                      {item.customizations.flavor && (
                                        <p className="text-xs"><span className="font-medium">Flavor:</span> {item.customizations.flavor}</p>
                                      )}
                                      {item.customizations.frostingColor && (
                                        <p className="text-xs"><span className="font-medium">Frosting:</span> {item.customizations.frostingColor}</p>
                                      )}
                                      {item.customizations.decorationStyle && (
                                        <p className="text-xs"><span className="font-medium">Decoration:</span> {item.customizations.decorationStyle}</p>
                                      )}
                                      {item.customizations.personalizedText && (
                                        <p className="text-xs"><span className="font-medium">Inscription:</span> "{item.customizations.personalizedText}"</p>
                                      )}
                                      {item.customizations.toppings && item.customizations.toppings.length > 0 && (
                                        <p className="text-xs"><span className="font-medium">Toppings:</span> {item.customizations.toppings.join(', ')}</p>
                                      )}
                                    </div>
                                  )}
                                </div>
                              </div>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </div>

                    {/* Totals */}
                    <div className="bg-eclat-ivory/50 rounded-2xl p-6 border border-eclat-ivory">
                      <h3 className="font-serif text-xl font-medium text-eclat-charcoal mb-4 flex items-center gap-2">
                        <DollarSign className="w-5 h-5 text-eclat-gold" />
                        Order Summary
                      </h3>
                      <div className="space-y-2">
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
                        <div className="border-t border-eclat-ivory pt-3">
                          <div className="flex justify-between font-medium text-lg text-eclat-charcoal">
                            <span>Total</span>
                            <span>${order.total.toFixed(2)}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}