import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, Menu, X, ChevronDown } from 'lucide-react';
import { useCartStore } from '../../stores/cartStore';
import { Button } from '../ui/Button';

const navigationLinks = [
  { label: 'Home', href: '/' },
  { label: 'Our Cakes', href: '/cakes' },
  { label: 'Custom Orders', href: '/customizer' },
  { label: 'Track Order', href: '/track' },
  { label: 'Our Story', href: '/#story' },
  { label: 'Contact', href: '/#contact' },
];

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { getTotalItems } = useCartStore();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  const cartCount = getTotalItems();

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out
          ${scrolled 
            ? 'bg-eclat-cream/95 backdrop-blur-md border-b border-eclat-ivory shadow-[0_4px_20px_-4px_rgba(61,43,31,0.08)]' 
            : 'bg-transparent'
          }`}
      >
        <nav className="max-w-7xl mx-auto navbar-mobile py-4" aria-label="Main navigation">
          <div className="flex items-center justify-between min-w-0">
            <Link
              to="/"
              className="font-serif text-xl md:text-2xl font-medium text-eclat-chocolate tracking-tight
                hover:opacity-80 transition-opacity flex-shrink-0 truncate"
              aria-label="ÉCLAT PATISSERIE - Home"
            >
              ÉCLAT PATISSERIE
            </Link>

            <div className="hidden md:flex items-center gap-6 md:gap-10">
              {navigationLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className={`relative font-medium text-sm tracking-wider uppercase transition-colors duration-300 whitespace-nowrap
                    ${location.pathname === link.href || (link.href !== '/' && location.pathname.startsWith(link.href))
                      ? 'text-eclat-chocolate'
                      : 'text-eclat-chocolate/70 hover:text-eclat-chocolate'
                    }`}
                >
                  {link.label}
                  {location.pathname === link.href || (link.href !== '/' && location.pathname.startsWith(link.href)) && (
                    <motion.div
                      layoutId="navIndicator"
                      className="absolute bottom-[-6px] left-0 right-0 h-0.5 bg-eclat-gold rounded-full"
                      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                    />
                  )}
                </Link>
              ))}
            </div>

            <div className="flex items-center gap-4">
              <button
                onClick={() => setCartOpen(true)}
                className="relative p-2 text-eclat-chocolate hover:text-eclat-gold transition-colors"
                aria-label={`Shopping cart${cartCount > 0 ? ` with ${cartCount} items` : ''}`}
              >
                <ShoppingCart className="w-6 h-6" />
                {cartCount > 0 && (
                  <motion.span
                    animate={{ scale: [1, 1.2, 1] }}
                    className="absolute -top-1 -right-1 w-5 h-5 bg-eclat-gold text-eclat-dark-chocolate text-xs font-bold rounded-full flex items-center justify-center"
                  >
                    {cartCount > 99 ? '99+' : cartCount}
                  </motion.span>
                )}
              </button>

              <button
                className="md:hidden p-2 text-eclat-chocolate hover:text-eclat-gold transition-colors"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="md:hidden overflow-hidden border-t border-eclat-ivory pt-6 mt-6"
              >
                <div className="flex flex-col gap-4">
                  {navigationLinks.map((link) => (
                    <Link
                      key={link.href}
                      to={link.href}
                      className={`px-4 py-3 text-base font-medium uppercase tracking-wider rounded-lg transition-colors truncate
                        ${location.pathname === link.href || (link.href !== '/' && location.pathname.startsWith(link.href))
                          ? 'bg-eclat-ivory text-eclat-chocolate'
                          : 'text-eclat-chocolate/70 hover:text-eclat-chocolate hover:bg-eclat-ivory/50'
                        }`}
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </nav>
      </motion.header>

      <CartDrawer isOpen={cartOpen} onClose={() => setCartOpen(false)} navigate={navigate} />
    </>
  );
}

function CartDrawer({ isOpen, onClose, navigate }: { isOpen: boolean; onClose: () => void; navigate: (path: string) => void }) {
  const { items, getSubtotal, removeItem, updateQuantity, clearCart } = useCartStore();
  const subtotal = getSubtotal();
  const tax = subtotal * 0.08;
  const deliveryFee = subtotal > 200 ? 0 : 25;
  const total = subtotal + tax + deliveryFee;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-eclat-charcoal/50 backdrop-blur-sm z-40"
            onClick={onClose}
            aria-hidden="true"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-eclat-cream z-50 shadow-2xl flex flex-col"
            role="dialog"
            aria-label="Shopping cart"
          >
            <div className="flex items-center justify-between p-6 border-b border-eclat-ivory">
              <h2 className="font-serif text-xl font-medium text-eclat-chocolate">Your Order</h2>
              <button
                onClick={onClose}
                className="p-2 text-eclat-chocolate/60 hover:text-eclat-chocolate transition-colors"
                aria-label="Close cart"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              {items.length === 0 ? (
                <div className="text-center py-12">
                  <ShoppingCart className="w-12 h-12 text-eclat-chocolate/30 mx-auto mb-4" />
                  <p className="text-eclat-chocolate/60">Your cart is empty</p>
                  <p className="text-sm text-eclat-chocolate/40 mt-1">Add some delicious cakes to get started</p>
                </div>
              ) : (
                <div className="space-y-6">
                  {items.map((item) => (
                    <div key={item.id} className="flex gap-4">
                      <div className="relative w-20 h-20 flex-shrink-0 rounded-lg overflow-hidden">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-medium text-eclat-chocolate truncate">{item.name}</h3>
                        <p className="text-sm text-eclat-chocolate/50 mt-0.5">
                          {item.size.name} • {item.size.servings} servings
                        </p>
                        <p className="text-eclat-chocolate font-medium mt-1">
                          ${item.price.toFixed(2)}
                        </p>
                        <div className="flex items-center gap-2 mt-3">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="w-8 h-8 rounded-lg border border-eclat-ivory flex items-center justify-center text-eclat-chocolate hover:bg-eclat-ivory transition-colors"
                            aria-label="Decrease quantity"
                          >
                            <ChevronDown className="w-4 h-4 rotate-180" />
                          </button>
                          <span className="w-10 text-center font-medium text-eclat-chocolate">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="w-8 h-8 rounded-lg border border-eclat-ivory flex items-center justify-center text-eclat-chocolate hover:bg-eclat-ivory transition-colors"
                            aria-label="Increase quantity"
                          >
                            <ChevronDown className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => removeItem(item.id)}
                            className="ml-auto text-eclat-chocolate/50 hover:text-eclat-chocolate text-sm"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}

                  <div className="border-t border-eclat-ivory pt-6 mt-6">
                    <Button
                      variant="secondary"
                      fullWidth
                      onClick={clearCart}
                      disabled={items.length === 0}
                    >
                      Clear Cart
                    </Button>
                  </div>
                </div>
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-eclat-ivory p-6 space-y-4">
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between text-eclat-chocolate/70">
                    <span>Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-eclat-chocolate/70">
                    <span>Tax (8%)</span>
                    <span>${tax.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-eclat-chocolate/70">
                    <span>Delivery</span>
                    <span>{deliveryFee === 0 ? 'Free' : `$${deliveryFee.toFixed(2)}`}</span>
                  </div>
                  {deliveryFee === 0 && (
                    <p className="text-xs text-eclat-gold text-center">Free delivery on orders over $200</p>
                  )}
                </div>
                <div className="border-t border-eclat-ivory pt-4">
                  <div className="flex justify-between text-lg font-medium text-eclat-chocolate">
                    <span>Total</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>
                <Button
                  variant="primary"
                  fullWidth
                  size="lg"
                  onClick={() => {
                    onClose();
                    navigate('/checkout');
                  }}
                >
                  Proceed to Checkout
                </Button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}