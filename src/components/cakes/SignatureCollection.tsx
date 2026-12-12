import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import CakeCard from './CakeCard';
import { cakes } from '../../data/cakes';
import { Button } from '../ui/Button';

export default function SignatureCollection() {
  const signatureCakes = cakes.filter(cake => cake.category === 'signature' && cake.featured);
  const otherCakes = cakes.filter(cake => cake.category === 'signature' && !cake.featured);

  return (
    <section 
      id="signature"
      className="relative py-24 md:py-32 lg:py-40 bg-eclat-cream"
      aria-labelledby="signature-title"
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
            Our Signature Collection
          </span>
          <h2 id="signature-title" className="font-serif text-4xl md:text-5xl lg:text-6xl font-medium leading-[1.1] text-eclat-charcoal tracking-tight mb-6">
            Cakes Crafted with{' '}
            <span className="text-eclat-gold">Devotion</span>
          </h2>
          <p className="text-lg md:text-xl text-eclat-chocolate/60 leading-relaxed">
            Each cake in our signature collection tells a story of flavor, texture, and artistry. 
            Made fresh daily with the finest ingredients sourced from around the world.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8"
        >
          {signatureCakes.map((cake, index) => (
            <CakeCard key={cake.id} cake={cake} index={index} variant="featured" />
          ))}

          {otherCakes.slice(0, 2).map((cake, index) => (
            <CakeCard key={cake.id} cake={cake} index={index + signatureCakes.length} variant="default" />
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-12 lg:mt-16 text-center"
        >
          <Button variant="secondary" size="lg" href="/cakes">
            VIEW ALL CAKES
            <ChevronRight className="w-5 h-5 ml-2" />
          </Button>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-eclat-cream to-transparent pointer-events-none" aria-hidden="true" />
    </section>
  );
}