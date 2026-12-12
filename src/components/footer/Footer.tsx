import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Globe, MessageSquare, Mail, Heart } from 'lucide-react';

const footerLinks = {
  shop: [
    { label: 'All Cakes', href: '/cakes' },
    { label: 'Signature Collection', href: '/cakes?category=signature' },
    { label: 'Wedding Cakes', href: '/cakes?category=wedding' },
    { label: 'Birthday Cakes', href: '/cakes?category=birthday' },
    { label: 'Custom Orders', href: '/customizer' },
  ],
  company: [
    { label: 'Our Story', href: '/#story' },
    { label: 'Press & Media', href: '/press' },
    { label: 'Careers', href: '/careers' },
    { label: 'Sustainability', href: '/sustainability' },
    { label: 'Wholesale', href: '/wholesale' },
  ],
  support: [
    { label: 'Contact Us', href: '/#contact' },
    { label: 'Delivery Info', href: '/delivery' },
    { label: 'FAQs', href: '/faq' },
    { label: 'Order Tracking', href: '/tracking' },
    { label: 'Returns & Refunds', href: '/returns' },
  ],
  legal: [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Service', href: '/terms' },
    { label: 'Cookie Policy', href: '/cookies' },
    { label: 'Accessibility', href: '/accessibility' },
  ],
};

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-eclat-charcoal text-eclat-cream relative overflow-hidden" role="contentinfo">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_center,rgba(201,168,118,0.08)_0%,transparent_70%)]" aria-hidden="true" />
      
      <div className="relative max-w-7xl mx-auto px-6 py-16 lg:py-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="grid lg:grid-cols-6 gap-10 lg:gap-12 mb-16"
        >
          <div className="lg:col-span-2 space-y-6">
            <Link to="/" className="inline-block" aria-label="ÉCLAT PATISSERIE - Home">
              <span className="font-serif text-3xl lg:text-4xl font-medium tracking-tight">ÉCLAT PATISSERIE</span>
            </Link>
            <p className="text-eclat-cream/60 leading-relaxed max-w-xs">
              Handcrafted luxury cakes made with devotion. Where imagination meets indulgence, 
              and every bite tells a story.
            </p>
            <div className="flex gap-4">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-eclat-cream/10 border border-eclat-cream/20 flex items-center justify-center text-eclat-cream/60 hover:text-eclat-gold hover:border-eclat-gold/30 transition-all" aria-label="Instagram">
                <Globe className="w-5 h-5" />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-eclat-cream/10 border border-eclat-cream/20 flex items-center justify-center text-eclat-cream/60 hover:text-eclat-gold hover:border-eclat-gold/30 transition-all" aria-label="Facebook">
                <MessageSquare className="w-5 h-5" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-eclat-cream/10 border border-eclat-cream/20 flex items-center justify-center text-eclat-cream/60 hover:text-eclat-gold hover:border-eclat-gold/30 transition-all" aria-label="Twitter">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          <nav className="space-y-4" aria-label="Shop">
            <h3 className="font-serif text-lg font-medium text-eclat-cream mb-4">Shop</h3>
            <ul className="space-y-3">
              {footerLinks.shop.map((link) => (
                <li key={link.href}>
                  <Link to={link.href} className="text-eclat-cream/60 hover:text-eclat-gold transition-colors text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="space-y-4" aria-label="Company">
            <h3 className="font-serif text-lg font-medium text-eclat-cream mb-4">Company</h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link to={link.href} className="text-eclat-cream/60 hover:text-eclat-gold transition-colors text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="space-y-4" aria-label="Support">
            <h3 className="font-serif text-lg font-medium text-eclat-cream mb-4">Support</h3>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.href}>
                  <Link to={link.href} className="text-eclat-cream/60 hover:text-eclat-gold transition-colors text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="space-y-4" aria-label="Newsletter">
            <h3 className="font-serif text-lg font-medium text-eclat-cream mb-4">Newsletter</h3>
            <p className="text-eclat-cream/60 text-sm mb-4">
              Subscribe for exclusive designs, seasonal collections, and private tastings.
            </p>
            <form className="flex gap-2" action="/newsletter" method="POST">
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 px-4 py-3 bg-eclat-cream/10 border border-eclat-cream/20 rounded-lg text-eclat-cream placeholder:text-eclat-cream/40 focus:outline-none focus:border-eclat-gold focus:bg-eclat-cream/20 transition-all text-sm"
                required
                autoComplete="email"
              />
              <button type="submit" className="px-5 py-3 bg-eclat-gold text-eclat-dark-chocolate font-medium text-sm rounded-lg hover:bg-eclat-soft-gold transition-colors whitespace-nowrap" aria-label="Subscribe">
                <Mail className="w-5 h-5" />
              </button>
            </form>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="border-t border-eclat-cream/10 pt-8"
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-eclat-cream/40 text-sm">
              <p>© {currentYear} ÉCLAT PATISSERIE. All rights reserved.</p>
              {footerLinks.legal.map((link) => (
                <Link key={link.href} to={link.href} className="hover:text-eclat-gold transition-colors">
                  {link.label}
                </Link>
              ))}
            </div>
            <div className="flex items-center gap-2 text-eclat-cream/40 text-sm">
              <span>Made with</span>
              <Heart className="w-4 h-4 text-eclat-gold" />
              <span>in San Francisco</span>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}