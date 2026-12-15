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
  const selectedSize = size || cake.sizes?.[1] || cake.sizes?.[0];
  const primaryImage = cake.images?.[0] ?? '/placeholder-cake.jpg';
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

  // Dark gradient scrim for text contrast
  const scrimGradient = 'linear-gradient(to top, rgba(15, 7, 3, 0.92) 0%, rgba(15, 7, 3, 0.65) 55%, rgba(15, 7, 3, 0.25) 100%)';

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
            src={primaryImage}
            alt={cake.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            loading="lazy"
          />
          {/* Dark gradient scrim for text contrast */}
          <div 
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" 
            style={{ background: scrimGradient }}
          />
        </motion.div>
        <div className="p-4">
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1 min-w-0">
              <h3 className="font-serif text-base font-medium text-eclat-charcoal group-hover:text-eclat-chocolate transition-colors truncate">
                {cake.name}
              </h3>
              <p className="text-[12px] text-eclat-chocolate/60 mt-0.5 line-clamp-1">{cake.shortDescription}</p>
            </div>
            {cake.featured && (
              <span className="flex-shrink-0 px-1.5 py-0.5 text-[10px] font-medium tracking-wider uppercase bg-eclat-gold/20 text-eclat-gold rounded">
                Featured
              </span>
            )}
          </div>
          <div className="mt-3 flex items-center justify-between">
            <span className="font-serif text-lg font-medium text-eclat-chocolate">
              ${cake.price + (selectedSize?.price ?? 0)}
            </span>
            <Button variant="ghost" size="sm" onClick={handleAddToCart}>
              <ShoppingCart className="w-3.5 h-3.5" />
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
          src={primaryImage}
          alt={cake.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
          whileHover={{ scale: 1.03 }}
        />
        
        {/* Dark gradient scrim for text contrast */}
        <div 
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10" 
          style={{ background: scrimGradient }}
        />
        
        {/* Content overlay - structured vertical flexbox */}
        <div className="absolute inset-0 flex flex-col justify-between p-4 pb-20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20">
          <div className="w-full">
            <motion.div
              initial={{ y: 20 }}
              animate={{ y: 0 }}
              transition={{ delay: 0.1 }}
              className="space-y-3 text-eclat-cream"
            >
              {/* Row 1: Category label left, Featured badge right */}
              <div className="flex items-center justify-between pr-12">
                <div className="min-w-0">
                  <span className="text-[10px] tracking-widest uppercase text-eclat-gold/80">{cake.category}</span>
                  <h3 className="font-serif text-xl lg:text-2xl font-medium mt-0.5 truncate">{cake.name}</h3>
                </div>
                {cake.featured && (
                  <span className="flex-shrink-0 px-2 py-0.5 text-[10px] font-medium tracking-wider uppercase bg-eclat-gold text-eclat-dark-chocolate rounded">
                    Featured
                  </span>
                )}
              </div>
              
              {/* Description */}
              <p className="text-sm lg:text-base max-w-md line-clamp-2">{cake.shortDescription}</p>
              
              {/* Tag pills row - BELOW description, ABOVE price/buttons */}
              {cake.tags?.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {cake.tags?.map((tag) => (
                    <span 
                      key={tag} 
                      className="px-2.5 py-1 text-[10px] font-medium tracking-wider uppercase bg-eclat-cream/90 backdrop-blur-sm text-eclat-chocolate/70 rounded-full border border-eclat-ivory"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </motion.div>
          </div>

          {/* Bottom action row - Price left, ADD TO ORDER middle, VIEW DETAILS right */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-eclat-cream/20">
            <span className="font-serif text-xl font-medium text-eclat-cream shrink-0">
              ${cake.price + (selectedSize?.price ?? 0)}
            </span>
            <div className="flex items-center gap-1.5 flex-wrap">
              <Button variant="gold" size="sm" onClick={handleAddToCart} className="whitespace-nowrap px-3 py-1.5">
                Add to Order
              </Button>
              <Button variant="ghost" size="sm" onClick={handleViewDetails} className="text-eclat-cream hover:text-eclat-gold whitespace-nowrap px-3 py-1.5">
                View Details
                <ChevronRight className="w-3 h-3 ml-0.5" />
              </Button>
            </div>
          </div>
        </div>

        {/* Favorite & Cart buttons - top right */}
        <div className="absolute top-3 right-3 flex flex-col gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
          <button
            className="w-9 h-9 rounded-full bg-eclat-cream/90 backdrop-blur-sm flex items-center justify-center text-eclat-chocolate/70 hover:text-eclat-chocolate hover:bg-eclat-cream transition-all"
            aria-label="Add to favorites"
          >
            <Heart className="w-4.5 h-4.5" />
          </button>
          <Button variant="primary" size="sm" className="w-9 h-9 p-0" onClick={handleAddToCart}>
            <ShoppingCart className="w-4.5 h-4.5" />
          </Button>
        </div>

        {/* Rating badge - top left */}
        <div className="absolute top-3 left-3 flex items-center gap-0.5 px-2.5 py-1 rounded-full bg-eclat-cream/90 backdrop-blur-sm z-20">
          <span className="text-eclat-gold">★</span>
          <span className="text-sm font-medium text-eclat-chocolate">{cake.rating}</span>
          <span className="text-[10px] text-eclat-chocolate/50">({cake.reviewCount})</span>
        </div>

        {/* Tag pills - now positioned below description, above price/buttons via flexbox structure */}
        {/* Tags are now rendered inline in the content flow above the action row */}
      </Link>

      {/* No separate absolute tags container - tags are now in the content flow */}
    </motion.article>
  );
}