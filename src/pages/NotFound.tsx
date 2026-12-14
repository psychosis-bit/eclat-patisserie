import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft, Search, Package } from 'lucide-react';
import { useEffect } from 'react';
import { PageMeta } from '../components/PageMeta';

function NotFound() {
  useEffect(() => {
    document.title = 'Page Not Found | ÉCLAT PATISSERIE';
  }, []);

  return (
    <>
      <PageMeta />
      <div className="min-h-screen bg-eclat-cream flex items-center justify-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="text-center px-6 max-w-md"
        >
          {/* Decorative cake illustration */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.6, type: 'spring', stiffness: 100, damping: 15 }}
            className="mb-12"
          >
            <svg
              viewBox="0 0 200 200"
              width="160"
              height="160"
              className="mx-auto"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="notFoundGold" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#C9A876" />
                  <stop offset="50%" stopColor="#E8D5B7" />
                  <stop offset="100%" stopColor="#C9A876" />
                </linearGradient>
                <linearGradient id="notFoundChocolate" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#8B4513" />
                  <stop offset="100%" stopColor="#3D2B1F" />
                </linearGradient>
              </defs>
              
              {/* Base plate */}
              <ellipse cx="100" cy="165" rx="60" ry="8" fill="url(#notFoundGold)" />
              
              {/* Bottom tier */}
              <path d="M40 165 L40 90 Q40 70 60 70 L140 70 Q160 70 160 90 L160 165 Z" fill="#8B4513" />
              <ellipse cx="100" cy="90" rx="50" ry="8" fill="#A0522D" />
              
              {/* Frosting */}
              <path d="M45 90 Q100 50 155 90 L155 110 Q100 130 45 110 Z" fill="#FFF8F0" />
              
              {/* Middle tier */}
              <path d="M60 110 L60 50 Q60 30 80 30 L120 30 Q140 30 140 50 L140 110 Z" fill="#CD853F" />
              <ellipse cx="100" cy="50" rx="30" ry="8" fill="#DEB887" />
              
              {/* Top frosting */}
              <path d="M70 50 Q100 20 130 50 L130 70 Q100 100 70 70 Z" fill="#FFF8F0" />
              
              {/* Top decoration */}
              <path d="M100 30 L90 0 L110 0 Z" fill="url(#notFoundGold)" />
              
              {/* Decorations */}
              <circle cx="50" cy="120" r="8" fill="#FF6B9D" />
              <circle cx="150" cy="120" r="8" fill="#FF6B9D" />
              <circle cx="45" cy="65" r="6" fill="#FF6B9D" />
              <circle cx="155" cy="65" r="6" fill="#FF6B9D" />
              
              {/* Gold leaf accents */}
              <g fill="#C9A876">
                <rect x="75" y="130" width="15" height="35" rx="2"/>
                <rect x="110" y="130" width="15" height="35" rx="2"/>
                <rect x="85" y="75" width="12" height="25" rx="2"/>
                <rect x="105" y="75" width="12" height="25" rx="2"/>
              </g>
            </svg>
          </motion.div>

          {/* Error code */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="font-serif text-7xl lg:text-9xl font-medium text-eclat-cream mb-2 tracking-tight"
            style={{ textShadow: '0 4px 30px rgba(201,168,118,0.3)' }}
          >
            404
          </motion.h1>

          {/* Message */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="font-serif text-2xl lg:text-3xl font-medium text-eclat-charcoal mb-4 text-balance"
          >
            Page Not Found
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="text-eclat-chocolate/60 mb-10 text-lg leading-relaxed max-w-lg mx-auto"
          >
            The page you&apos;re looking for seems to have drifted away like sugar dust in the wind. 
            Let us help you find your way back to the sweetness.
          </motion.p>

          {/* Action buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              to="/"
              className="group inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-eclat-chocolate text-eclat-cream font-medium text-base hover:bg-eclat-dark-chocolate hover:shadow-[0_10px_30px_rgba(61,43,31,0.3)] transition-all duration-300"
            >
              <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
              <span>Return to Boutique</span>
            </Link>
            
            <Link
              to="/cakes"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl border-2 border-eclat-chocolate text-eclat-chocolate font-medium hover:bg-eclat-chocolate hover:text-eclat-cream transition-all duration-300"
            >
              <Package className="w-5 h-5" />
              <span>Explore Cakes</span>
            </Link>
          </motion.div>

          {/* Helpful links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.6 }}
            className="mt-16 pt-8 border-t border-eclat-ivory flex flex-wrap justify-center gap-6 text-sm text-eclat-chocolate/50"
          >
            <Link to="/customizer" className="hover:text-eclat-gold transition-colors flex items-center gap-1.5">
              <Search className="w-4 h-4" />
              Custom Order
            </Link>
            <Link to="/track" className="hover:text-eclat-gold transition-colors flex items-center gap-1.5">
              <Search className="w-4 h-4" />
              Track Order
            </Link>
            <Link to="/#contact" className="hover:text-eclat-gold transition-colors flex items-center gap-1.5">
              <Search className="w-4 h-4" />
              Contact Us
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </>
  );
}

export default NotFound;