import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';
import { reviews } from '../../data/cakes';
import { Button } from '../ui/Button';

export default function Reviews() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [touchStart, setTouchStart] = useState<number | null>(null);

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % reviews.length);
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStart === null) return;
    const touchEnd = e.changedTouches[0].clientX;
    const diff = touchStart - touchEnd;
    if (Math.abs(diff) > 50) {
      if (diff > 0) next();
      else prev();
    }
    setTouchStart(null);
  };

  return (
    <section 
      id="reviews"
      className="relative py-24 md:py-32 lg:py-40 bg-eclat-ivory/30"
      aria-labelledby="reviews-title"
    >
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="text-center max-w-3xl mx-auto mb-16 lg:mb-20"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-eclat-gold/20 text-eclat-gold text-xs font-medium tracking-widest uppercase mb-6">
            Customer Stories
          </span>
          <h2 id="reviews-title" className="font-serif text-4xl md:text-5xl lg:text-6xl font-medium leading-[1.1] text-eclat-charcoal tracking-tight mb-6">
            Words from Our{' '}
            <span className="text-eclat-gold">Clients</span>
          </h2>
          <p className="text-lg md:text-xl text-eclat-chocolate/60 leading-relaxed">
            Real experiences from customers who trusted us with their most precious moments.
          </p>
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          <div 
            className="overflow-hidden"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <motion.div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {reviews.map((review, index) => (
                <motion.div
                  key={review.id}
                  className="w-full flex-shrink-0 px-4"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: index === currentIndex ? 1 : 0.3 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="bg-eclat-cream rounded-3xl p-8 md:p-12 border border-eclat-ivory">
                    <Quote className="w-10 h-10 text-eclat-gold/30 mb-6" />
                    <motion.blockquote
                      className="text-lg md:text-xl text-eclat-chocolate/80 leading-relaxed mb-8 italic"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 }}
                    >
                      "{review.comment}"
                    </motion.blockquote>
                    
                    <div className="flex items-center gap-4">
                      <div className="flex gap-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star 
                            key={star} 
                            className={`w-5 h-5 ${star <= review.rating ? 'fill-current text-eclat-gold' : 'text-eclat-ivory'}`} 
                          />
                        ))}
                      </div>
                    </div>

                    <motion.div
                      className="mt-8 pt-8 border-t border-eclat-ivory"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 }}
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-eclat-gold/10 border border-eclat-gold/30 flex items-center justify-center">
                          <span className="font-serif text-lg font-medium text-eclat-gold">
                            {review.customerName.charAt(0)}
                          </span>
                        </div>
                        <div>
                          <p className="font-medium text-eclat-charcoal">{review.customerName}</p>
                          <p className="text-sm text-eclat-chocolate/50">
                            {review.cakeName} • {review.date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                          </p>
                        </div>
                        {review.verified && (
                          <span className="ml-auto px-3 py-1 text-xs font-medium tracking-wider uppercase bg-eclat-gold/20 text-eclat-gold rounded-full">
                            Verified
                          </span>
                        )}
                      </div>
                    </motion.div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          <div className="flex items-center justify-center gap-4 mt-10">
            <button
              onClick={prev}
              className="w-12 h-12 rounded-full bg-eclat-cream border border-eclat-ivory flex items-center justify-center text-eclat-chocolate/70 hover:text-eclat-chocolate hover:bg-eclat-ivory hover:border-eclat-gold/30 transition-all"
              aria-label="Previous review"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            
            <div className="flex gap-2" role="tablist" aria-label="Review navigation">
              {reviews.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2.5 h-2.5 rounded-full transition-all ${
                    index === currentIndex
                      ? 'bg-eclat-gold w-8'
                      : 'bg-eclat-chocolate/20 hover:bg-eclat-chocolate/40'
                  }`}
                  role="tab"
                  aria-selected={index === currentIndex}
                  aria-label={`Go to review ${index + 1}`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="w-12 h-12 rounded-full bg-eclat-cream border border-eclat-ivory flex items-center justify-center text-eclat-chocolate/70 hover:text-eclat-chocolate hover:bg-eclat-ivory hover:border-eclat-gold/30 transition-all"
              aria-label="Next review"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-16 lg:mt-24 text-center"
        >
          <p className="text-eclat-chocolate/60 mb-6">
            Have a story to share? We'd love to hear about your Éclat experience.
          </p>
          <Button variant="secondary" size="lg">
            Leave a Review
          </Button>
        </motion.div>
      </div>
    </section>
  );
}