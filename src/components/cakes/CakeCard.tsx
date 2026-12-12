import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Heart, ShoppingCart, ChevronRight } from 'lucide-react';
import type { Cake, CakeSize } from '../../types';
import { Button } from '../ui/Button';
import { useCartStore } from '../../stores/cartStore';
import { useToast } from '../ui/Toast';

interface CakeCardProps {
  cake: Cake;
  index?: number;
  variant?: 'default' | 'featured' | 'compact';
  size?: CakeSize;
}

export default function CakeCard({ cake, index = 0, variant = 'default', size }: CakeCardProps) {
  const { addItem } = useCartStore();
  const { toast } = useToast();
  const selectedSize = size || cake.sizes[1] || cake.sizes[0];
  const isFeatured = variant === 'featured';
  const isCompact = variant === 'compact';

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(cake, selectedSize);
    toast(`${cake.name} added to your order`, 'success');
  };

  const handleViewDetails = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };

  if (isCompact) {
    return (
      <Link
        to={`/cake/${cake.id}`}
        className="group relative block bg-eclat-cream rounded-2xl overflow-hidden border border-eclat-ivory hover:border-eclat-gold/30 transition-all duration-500"
        style={{ zIndex: 1 }}
      >
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="relative aspect-[4/3] overflow-hidden"
        >
          <img
            src={cake.images[0]}
            alt={cake.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-eclat-charcoal/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10" />
        </motion.div>
        <div className="p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="font-serif text-lg font-medium text-eclat-charcoal group-hover:text-eclat-chocolate transition-colors">
                {cake.name}
              </h3>
              <p className="text-sm text-eclat-chocolate/60 mt-1 line-clamp-1">{cake.shortDescription}</p>
            </div>
            {cake.featured && (
              <span className="flex-shrink-0 px-2 py-0.5 text-xs font-medium tracking-wider uppercase bg-eclat-gold/20 text-eclat-gold rounded">
                Featured
              </span>
            )}
          </div>
          <div className="mt-4 flex items-center justify-between">
            <span className="font-serif text-xl font-medium text-eclat-chocolate">
              ${cake.price + selectedSize.price}
            </span>
            <Button variant="ghost" size="sm" onClick={handleAddToCart}>
              <ShoppingCart className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={`relative group ${isFeatured ? 'lg:col-span-2 lg:row-span-2' : ''}`}
      style={{ zIndex: 1 }}
      whileHover={{ zIndex: 20 }}
    >
      <Link
        to={`/cake/${cake.id}`}
        className="block relative aspect-[4/5] lg:aspect-[3/4] overflow-hidden rounded-2xl bg-eclat-ivory"
      >
        <motion.img
          src={cake.images[0]}
          alt={cake.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
          whileHover={{ scale: 1.03 }}
        />
        
        <div className="absolute inset-0 bg-gradient-to-t from-eclat-charcoal/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10" />
        
        <div className="absolute inset-0 flex items-end p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20">
          <div className="w-full">
            <motion.div
              initial={{ y: 20 }}
              animate={{ y: 0 }}
              transition={{ delay: 0.1 }}
              className="space-y-3 text-eclat-cream"
            >
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs tracking-widest uppercase text-eclat-gold/80">{cake.category}</span>
                  <h3 className="font-serif text-2xl lg:text-3xl font-medium mt-1">{cake.name}</h3>
                </div>
                {cake.featured && (
                  <span className="px-3 py-1 text-xs font-medium tracking-wider uppercase bg-eclat-gold text-eclat-dark-chocolate rounded">
                    Featured
                  </span>
                )}
              </div>
              <p className="text-base lg:text-lg max-w-md">{cake.shortDescription}</p>
              <div className="flex items-center gap-4 pt-2">
                <span className="font-serif text-2xl font-medium">${cake.price + selectedSize.price}</span>
                <Button variant="gold" size="sm" onClick={handleAddToCart}>
                  Add to Order
                </Button>
                <Button variant="ghost" size="sm" onClick={handleViewDetails} className="text-eclat-cream hover:text-eclat-gold">
                  View Details
                  <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
              </div>
            </motion.div>
          </div>
        </div>

        <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
          <button
            className="w-10 h-10 rounded-full bg-eclat-cream/90 backdrop-blur-sm flex items-center justify-center text-eclat-chocolate/70 hover:text-eclat-chocolate hover:bg-eclat-cream transition-all"
            aria-label="Add to favorites"
          >
            <Heart className="w-5 h-5" />
          </button>
          <Button variant="primary" size="sm" className="w-10 h-10 p-0" onClick={handleAddToCart}>
            <ShoppingCart className="w-5 h-5" />
          </Button>
        </div>

        <div className="absolute top-4 left-4 flex items-center gap-1 px-3 py-1.5 rounded-full bg-eclat-cream/90 backdrop-blur-sm z-20">
          <span className="text-eclat-gold">★</span>
          <span className="text-sm font-medium text-eclat-chocolate">{cake.rating}</span>
          <span className="text-xs text-eclat-chocolate/50">({cake.reviewCount})</span>
        </div>
      </Link>

      {cake.tags.length > 0 && (
        <div className="absolute bottom-4 left-6 right-6 flex flex-wrap gap-2 justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-2 group-hover:translate-y-0 z-20">
          {cake.tags.map((tag) => (
            <span key={tag} className="px-3 py-1 text-xs font-medium tracking-wider uppercase bg-eclat-cream/90 backdrop-blur-sm text-eclat-chocolate/70 rounded-full border border-eclat-ivory">
              {tag}
            </span>
          ))}
        </div>
      )}
    </motion.article>
  );
}