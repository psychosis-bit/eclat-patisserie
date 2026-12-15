import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { Button } from '../ui/Button';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden" aria-labelledby="hero-title">
      <div className="absolute inset-0 z-0">
        {/* Cream background */}
        <div className="absolute inset-0 bg-eclat-cream" />

        {/* Subtle gold geometric pattern */}
        <div className="absolute inset-0 opacity-15" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23C9A876\' fill-opacity=\'0.08\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 36v-4H0v4H4v2h4v4H6v-2H2v-4zm0-30V0H0v4H4v2h4v4H6V6H2V4z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }} />

        {/* Refined radial glow accents - warm champagne top-right, subtle ivory/rose-gold depth */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_20%,rgba(201,168,118,0.10)_0%,transparent_55%),radial-gradient(ellipse_at_85%_15%,rgba(201,168,118,0.14)_0%,transparent_45%),radial-gradient(ellipse_at_80%_80%,rgba(212,165,154,0.07)_0%,transparent_50%),radial-gradient(ellipse_at_50%_100%,rgba(255,235,220,0.06)_0%,transparent_45%),radial-gradient(ellipse_at_50%_100%,rgba(61,43,31,0.04)_0%,transparent_40%)]" />
      </div>

      <div className="relative z-20 w-full max-w-7xl mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center min-h-[calc(100vh-5rem)]">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="lg:pr-12 pt-16"
          >
            <motion.span
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="inline-block px-4 py-1.5 rounded-full bg-eclat-gold/20 text-eclat-gold text-xs font-medium tracking-widest uppercase mb-6"
            >
              Handcrafted Luxury Since 2019
            </motion.span>

            <motion.h1
              id="hero-title"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="font-serif hero-title text-eclat-charcoal tracking-tight"
            >
              ARTISTRY{' '}
              <span className="text-eclat-gold">YOU CAN</span>{' '}
              <br />
              TASTE.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="mt-6 text-fluid-body text-eclat-chocolate/70 leading-relaxed max-w-xl"
            >
              Where imagination meets indulgence. Handcrafted cakes, designed to make every moment unforgettable.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="mt-10 flex flex-col sm:flex-row gap-4"
            >
              <Button size="lg" variant="primary" href="/cakes" className="group">
                EXPLORE OUR CAKES
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button size="lg" variant="secondary" href="/customizer">
                CREATE YOUR CAKE
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.8 }}
              className="mt-10 feature-strip"
            >
              <div className="feature-pill">
                <span className="w-2 h-2 rounded-full bg-eclat-gold inline-block mr-2" />
                <span className="text-sm text-eclat-chocolate/50">Premium Ingredients</span>
              </div>
              <div className="feature-pill">
                <span className="w-2 h-2 rounded-full bg-eclat-gold inline-block mr-2" />
                <span className="text-sm text-eclat-chocolate/50">Handcrafted Daily</span>
              </div>
              <div className="feature-pill">
                <span className="w-2 h-2 rounded-full bg-eclat-gold inline-block mr-2" />
                <span className="text-sm text-eclat-chocolate/50">Custom Designs</span>
              </div>
              <div className="feature-pill">
                <span className="w-2 h-2 rounded-full bg-eclat-gold inline-block mr-2" />
                <span className="text-sm text-eclat-chocolate/50">Nationwide Delivery</span>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="relative"
          >
            <div className="relative aspect-[3/4] lg:aspect-square rounded-2xl overflow-hidden bg-eclat-ivory">
              <motion.img
                src="https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=800&q=80"
                alt="Rich chocolate brownie tiramisu"
                className="w-full h-full object-cover"
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5, duration: 0.8 }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-eclat-charcoal/40 via-transparent to-transparent" />
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_60%,rgba(29,27,25,0.3)_100%)]" />
            </div>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 text-eclat-chocolate/50"
      >
        <span className="text-xs tracking-widest uppercase">Scroll to discover</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ChevronDown className="w-6 h-6" />
        </motion.div>
      </motion.div>
    </section>
  );
}