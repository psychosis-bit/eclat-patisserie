import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ChevronLeft, Truck, MapPin, CreditCard, CheckCircle, Loader2, AlertCircle } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Select } from '../components/ui/Select';
import { useCartStore } from '../stores/cartStore';
import { useToast } from '../components/ui/Toast';
import { customerInfoSchema, type CustomerInfoInput } from '../lib/schemas';
import type { CartItem } from '../types';

type CheckoutFormData = CustomerInfoInput;

const deliveryTimeSlots = [
  '9:00 AM - 11:00 AM',
  '11:00 AM - 1:00 PM',
  '1:00 PM - 3:00 PM',
  '3:00 PM - 5:00 PM',
  '5:00 PM - 7:00 PM',
];

const pickupTimeSlots = [
  '9:00 AM - 10:00 AM',
  '10:00 AM - 11:00 AM',
  '11:00 AM - 12:00 PM',
  '12:00 PM - 1:00 PM',
  '1:00 PM - 2:00 PM',
  '2:00 PM - 3:00 PM',
  '3:00 PM - 4:00 PM',
  '4:00 PM - 5:00 PM',
];

export default function Checkout() {
  const navigate = useNavigate();
  const { items, getSubtotal, clearCart } = useCartStore();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderConfirmed, setOrderConfirmed] = useState<{ orderRef: string; orderId: string; email: string } | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const subtotal = getSubtotal();
  const tax = subtotal * 0.08;
  const deliveryFee = subtotal > 200 ? 0 : 25;
  const total = subtotal + tax + deliveryFee;

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    setError,
    formState: { errors },
  } = useForm<CheckoutFormData>({
    resolver: zodResolver(customerInfoSchema),
    defaultValues: {
      deliveryType: 'delivery',
      preferredDate: '',
      preferredTime: '',
    },
  });

  const deliveryType = watch('deliveryType');

  useEffect(() => {
    setValue('preferredTime', '');
  }, [deliveryType, setValue]);

  const timeSlots = deliveryType === 'delivery' ? deliveryTimeSlots : pickupTimeSlots;

  const minDate = new Date();
  minDate.setDate(minDate.getDate() + 1);
  const minDateStr = minDate.toISOString().split('T')[0];

  const maxDate = new Date();
  maxDate.setDate(maxDate.getDate() + 30);
  const maxDateStr = maxDate.toISOString().split('T')[0];

  const handleOrderSubmit = async (data: CheckoutFormData) => {
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items,
          customer: data,
          subtotal,
          tax,
          deliveryFee,
          total,
        }),
      });

      const result = await response.json();

      if (result.success) {
        setOrderConfirmed({
          orderRef: result.orderRef!,
          orderId: result.orderId!,
          email: data.email,
        });
        clearCart();
        toast('Order placed successfully!', 'success');
      } else {
        // Map server validation errors to form fields
        if (result.errors) {
          Object.entries(result.errors).forEach(([field, messages]) => {
            const message = Array.isArray(messages) ? messages[0] : messages;
            // Map server field names to react-hook-form field names
            const fieldMap: Record<string, string> = {
              'customer.name': 'name',
              'customer.email': 'email',
              'customer.phone': 'phone',
              'customer.address': 'address',
              'customer.city': 'city',
              'customer.zipCode': 'zipCode',
              'customer.deliveryType': 'deliveryType',
              'customer.preferredDate': 'preferredDate',
              'customer.preferredTime': 'preferredTime',
              'customer.pickupLocation': 'pickupLocation',
              'customer.instructions': 'instructions',
            };
            const formField = fieldMap[field] || field;
            setError(formField as any, { type: 'server', message });
          });
          
          // Build a user-friendly error summary
          const errorMessages = Object.values(result.errors).flat();
          setSubmitError(errorMessages.join('; ') || result.message || 'Validation failed');
        } else {
          setSubmitError(result.message || 'Failed to place order. Please try again.');
        }
        toast(result.message || 'Failed to place order', 'error');
      }
    } catch {
      setSubmitError('Network error. Please check your connection and try again.');
      toast('Network error. Please try again.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Only show empty cart fallback if there's no confirmed order
  if (items.length === 0 && !orderConfirmed) {
    return (
      <div className="min-h-screen bg-eclat-cream">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="pt-32 pb-16 lg:pt-40 lg:pb-24 px-6 flex items-center justify-center min-h-[60vh]"
        >
          <div className="text-center px-6">
            <h1 className="font-serif text-4xl text-eclat-charcoal mb-4">Your Cart is Empty</h1>
            <p className="text-eclat-chocolate/60 mb-8">Add some delicious cakes before checking out.</p>
            <Button variant="primary" href="/cakes">
              Browse Cakes
            </Button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-eclat-cream">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="pt-32 pb-16 lg:pt-40 lg:pb-24 px-6"
      >
        <div className="max-w-7xl mx-auto">
          <motion.nav
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-10"
            aria-label="Breadcrumb"
          >
            <ol className="flex items-center gap-2 text-sm text-eclat-chocolate/50">
              <li><Link to="/" className="hover:text-eclat-chocolate transition-colors">Home</Link></li>
              <li><ChevronLeft className="w-4 h-4 flex-shrink-0 rotate-180" /></li>
              <li><Link to="/cakes" className="hover:text-eclat-chocolate transition-colors">Our Cakes</Link></li>
              <li><ChevronLeft className="w-4 h-4 flex-shrink-0 rotate-180" /></li>
              <li><span className="text-eclat-chocolate font-medium">Checkout</span></li>
            </ol>
          </motion.nav>

          <AnimatePresence mode="wait">
            {!orderConfirmed ? (
              <motion.div
                key="checkout-form"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
              >
                <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
                  <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1, duration: 0.6 }}
                    className="lg:col-span-2 space-y-8"
                  >
                    <div>
                      <h1 className="font-serif text-3xl md:text-4xl font-medium text-eclat-charcoal mb-2">Checkout</h1>
                      <p className="text-eclat-chocolate/60">Enter your details to complete your order</p>
                    </div>

                    <form onSubmit={handleSubmit(handleOrderSubmit)} className="space-y-8" noValidate>
                      <section aria-labelledby="contact-heading" className="bg-eclat-ivory/50 rounded-2xl p-6 border border-eclat-ivory">
                        <h2 id="contact-heading" className="font-serif text-xl font-medium text-eclat-charcoal mb-6 flex items-center gap-2">
                          <svg className="w-5 h-5 text-eclat-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                          </svg>
                          Contact Information
                        </h2>
                        <div className="grid sm:grid-cols-2 gap-4">
                          <div className="sm:col-span-2">
                            <label htmlFor="name" className="block text-sm font-medium text-eclat-chocolate mb-1">Full Name *</label>
                            <Input
                              id="name"
                              {...register('name')}
                              placeholder="John Doe"
                              error={errors.name?.message}
                            />
                          </div>
                          <div>
                            <label htmlFor="email" className="block text-sm font-medium text-eclat-chocolate mb-1">Email *</label>
                            <Input
                              id="email"
                              type="email"
                              {...register('email')}
                              placeholder="john@example.com"
                              error={errors.email?.message}
                            />
                          </div>
                          <div>
                            <label htmlFor="phone" className="block text-sm font-medium text-eclat-chocolate mb-1">Phone *</label>
                            <Input
                              id="phone"
                              type="tel"
                              {...register('phone')}
                              placeholder="(555) 123-4567"
                              error={errors.phone?.message}
                            />
                          </div>
                        </div>
                      </section>

                      <section aria-labelledby="delivery-heading" className="bg-eclat-ivory/50 rounded-2xl p-6 border border-eclat-ivory">
                        <h2 id="delivery-heading" className="font-serif text-xl font-medium text-eclat-charcoal mb-6 flex items-center gap-2">
                          {deliveryType === 'delivery' ? (
                            <>
                              <Truck className="w-5 h-5 text-eclat-gold" />
                              Delivery Details
                            </>
                          ) : (
                            <>
                              <MapPin className="w-5 h-5 text-eclat-gold" />
                              Pickup Details
                            </>
                          )}
                        </h2>
                        <div className="space-y-4">
                          <div>
                            <label className="block text-sm font-medium text-eclat-chocolate mb-1">
                              {deliveryType === 'delivery' ? 'Delivery Address *' : 'Pickup Location'}
                            </label>
                            <Input
                              id={deliveryType === 'delivery' ? 'address' : 'pickupLocation'}
                              {...register(deliveryType === 'delivery' ? 'address' : 'pickupLocation')}
                              placeholder={deliveryType === 'delivery' ? '123 Main St, Apt 4B' : 'Store location will be confirmed'}
                              error={deliveryType === 'delivery' ? errors.address?.message : errors.pickupLocation?.message}
                              disabled={deliveryType !== 'delivery'}
                            />
                          </div>
                          {deliveryType === 'delivery' && (
                            <div className="grid sm:grid-cols-2 gap-4">
                              <div>
                                <label htmlFor="city" className="block text-sm font-medium text-eclat-chocolate mb-1">City *</label>
                                <Input
                                  id="city"
                                  {...register('city')}
                                  placeholder="New York"
                                  error={errors.city?.message}
                                />
                              </div>
                              <div>
                                <label htmlFor="zipCode" className="block text-sm font-medium text-eclat-chocolate mb-1">ZIP Code *</label>
                                <Input
                                  id="zipCode"
                                  {...register('zipCode')}
                                  placeholder="10001"
                                  error={errors.zipCode?.message}
                                />
                              </div>
                            </div>
                          )}
                          <div className="grid sm:grid-cols-2 gap-4">
                            <div>
                              <label htmlFor="preferredDate" className="block text-sm font-medium text-eclat-chocolate mb-1">Preferred Date *</label>
                              <Input
                                id="preferredDate"
                                type="date"
                                {...register('preferredDate')}
                                min={minDateStr}
                                max={maxDateStr}
                                error={errors.preferredDate?.message}
                              />
                            </div>
                            <div>
                              <label htmlFor="preferredTime" className="block text-sm font-medium text-eclat-chocolate mb-1">Preferred Time *</label>
                              <Select
                                id="preferredTime"
                                {...register('preferredTime')}
                                options={timeSlots.map(t => ({ value: t, label: t }))}
                                placeholder="Select time"
                                error={errors.preferredTime?.message}
                              />
                            </div>
                          </div>
                          <div>
                            <label htmlFor="instructions" className="block text-sm font-medium text-eclat-chocolate mb-1">Special Instructions</label>
                            <textarea
                              id="instructions"
                              {...register('instructions')}
                              rows={3}
                              className="input-field resize-none"
                              placeholder="Gate code, dietary notes, etc."
                            />
                          </div>
                        </div>
                      </section>

                      <section aria-labelledby="delivery-method-heading" className="bg-eclat-ivory/50 rounded-2xl p-6 border border-eclat-ivory">
                        <h2 id="delivery-method-heading" className="font-serif text-xl font-medium text-eclat-charcoal mb-4">Delivery Method</h2>
                        <div className="grid sm:grid-cols-2 gap-4">
                          <label className={`relative cursor-pointer p-4 rounded-xl border-2 transition-all ${
                            deliveryType === 'delivery'
                              ? 'border-eclat-gold bg-eclat-gold/5'
                              : 'border-eclat-ivory hover:border-eclat-gold/50'
                          }`}>
                            <input
                              type="radio"
                              value="delivery"
                              {...register('deliveryType')}
                              className="sr-only"
                            />
                            <div className="flex items-center gap-3">
                              <Truck className="w-6 h-6 text-eclat-gold" />
                              <div>
                                <p className="font-medium text-eclat-chocolate">Delivery</p>
                                <p className="text-sm text-eclat-chocolate/50">
                                  {subtotal > 200 ? 'Free (order over $200)' : `$${deliveryFee.toFixed(2)} fee`}
                                </p>
                              </div>
                            </div>
                          </label>
                          <label className={`relative cursor-pointer p-4 rounded-xl border-2 transition-all ${
                            deliveryType === 'pickup'
                              ? 'border-eclat-gold bg-eclat-gold/5'
                              : 'border-eclat-ivory hover:border-eclat-gold/50'
                          }`}>
                            <input
                              type="radio"
                              value="pickup"
                              {...register('deliveryType')}
                              className="sr-only"
                            />
                            <div className="flex items-center gap-3">
                              <MapPin className="w-6 h-6 text-eclat-gold" />
                              <div>
                                <p className="font-medium text-eclat-chocolate">Pickup</p>
                                <p className="text-sm text-eclat-chocolate/50">Free from our bakery</p>
                              </div>
                            </div>
                          </label>
                        </div>
                      </section>

                      {submitError && (
                        <motion.div
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="p-4 rounded-xl bg-red-50 border border-red-200 flex items-center gap-3 text-red-700"
                          role="alert"
                        >
                          <AlertCircle className="w-5 h-5 flex-shrink-0" />
                          <p>{submitError}</p>
                        </motion.div>
                      )}

                      <Button
                        type="submit"
                        variant="primary"
                        size="xl"
                        fullWidth
                        loading={isSubmitting}
                        className="pt-4 pb-4 text-lg"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                            Placing Order...
                          </>
                        ) : (
                          <>
                            <CreditCard className="w-5 h-5 mr-2" />
                            Place Order - ${total.toFixed(2)}
                          </>
                        )}
                      </Button>
                    </form>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2, duration: 0.6 }}
                    className="lg:col-span-1"
                  >
                    <div className="sticky top-24 bg-eclat-ivory/50 rounded-2xl p-6 border border-eclat-ivory space-y-4">
                      <h3 className="font-serif text-xl font-medium text-eclat-charcoal border-b border-eclat-ivory pb-4">Order Summary</h3>
                      
                      <div className="space-y-3 max-h-64 overflow-y-auto pr-2">
                        {items.map((item: CartItem) => (
                          <div key={item.id} className="flex gap-3">
                            <div className="w-16 h-16 flex-shrink-0 rounded-lg overflow-hidden">
                              <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <h4 className="font-medium text-eclat-chocolate truncate">{item.name}</h4>
                              <p className="text-sm text-eclat-chocolate/50">{item.size.name} • {item.size.servings} servings</p>
                              <p className="text-sm text-eclat-chocolate/50">Qty: {item.quantity}</p>
                            </div>
                            <span className="font-medium text-eclat-chocolate self-center">
                              ${(item.price * item.quantity).toFixed(2)}
                            </span>
                          </div>
                        ))}
                      </div>

                      <div className="border-t border-eclat-ivory pt-4 space-y-2">
                        <div className="flex justify-between text-sm text-eclat-chocolate/70">
                          <span>Subtotal</span>
                          <span>${subtotal.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-sm text-eclat-chocolate/70">
                          <span>Tax (8%)</span>
                          <span>${tax.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-sm text-eclat-chocolate/70">
                          <span>{deliveryType === 'delivery' ? 'Delivery' : 'Pickup'}</span>
                          <span>{deliveryFee === 0 ? 'Free' : `$${deliveryFee.toFixed(2)}`}</span>
                        </div>
                        {deliveryFee === 0 && deliveryType === 'delivery' && (
                          <p className="text-xs text-eclat-gold text-center">Free delivery on orders over $200</p>
                        )}
                        <div className="border-t border-eclat-ivory pt-3">
                          <div className="flex justify-between font-medium text-lg text-eclat-chocolate">
                            <span>Total</span>
                            <span>${total.toFixed(2)}</span>
                          </div>
                        </div>
                      </div>

                      <div className="p-4 bg-eclat-gold/10 rounded-xl border border-eclat-gold/30">
                        <p className="text-sm text-eclat-dark-chocolate text-center">
                          Your order will be confirmed via email. Changes accepted up to 24 hours before delivery/pickup.
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="confirmation"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5 }}
                className="max-w-2xl mx-auto text-center"
              >
                <div className="bg-eclat-ivory/50 rounded-3xl p-12 border border-eclat-ivory">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, type: 'spring', stiffness: 200, damping: 15 }}
                    className="w-20 h-20 mx-auto mb-6 bg-eclat-gold/20 rounded-full flex items-center justify-center"
                  >
                    <CheckCircle className="w-10 h-10 text-eclat-gold" />
                  </motion.div>
                  
                  <h1 className="font-serif text-3xl md:text-4xl font-medium text-eclat-charcoal mb-4">Order Confirmed!</h1>
                  <p className="text-eclat-chocolate/60 mb-6">Thank you for your order. We've sent a confirmation email with all the details.</p>
                  
                  <div className="bg-eclat-cream rounded-2xl p-6 mb-8 border border-eclat-ivory">
                    <p className="text-sm text-eclat-chocolate/50 mb-1">Order Reference</p>
                    <p className="font-serif text-2xl font-medium text-eclat-chocolate tracking-wider">{orderConfirmed.orderRef}</p>
                    <p className="text-xs text-eclat-chocolate/40 mt-2">Order ID: {orderConfirmed.orderId}</p>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Button variant="primary" size="lg" fullWidth onClick={() => navigate('/')}>
                      Continue Shopping
                    </Button>
                    <Button variant="secondary" size="lg" fullWidth onClick={() => navigate('/cakes')}>
                      Browse More Cakes
                    </Button>
                    <Button 
                      variant="gold" 
                      size="lg" 
                      fullWidth 
                      onClick={() => navigate(`/track?ref=${encodeURIComponent(orderConfirmed.orderRef)}&email=${encodeURIComponent(orderConfirmed.email)}`)}
                    >
                      Track Your Order
                    </Button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}