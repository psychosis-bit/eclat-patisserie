import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronRight, Sparkles, Heart, Award, GraduationCap, Briefcase, Cake as CakeIcon } from 'lucide-react';
import { occasions } from '../../data/cakes';
import type { Occasion } from '../../types';
import { Button } from '../ui/Button';

const OccasionIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  birthday: CakeIcon,
  wedding: Heart,
  anniversary: Award,
  graduation: GraduationCap,
  corporate: Briefcase,
};

export default function Occasions() {
  return (
    <section 
      id="occasions"
      className="relative py-24 md:py-32 lg:py-40 bg-eclat-cream"
      aria-labelledby="occasions-title"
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
            Shop by Occasion
          </span>
          <h2 id="occasions-title" className="font-serif text-4xl md:text-5xl lg:text-6xl font-medium leading-[1.1] text-eclat-charcoal tracking-tight mb-6">
            Cakes for Every{' '}
            <span className="text-eclat-gold">Celebration</span>
          </h2>
          <p className="text-lg md:text-xl text-eclat-chocolate/60 leading-relaxed">
            From intimate birthdays to grand weddings, find the perfect cake for your special moment.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-16 lg:mb-20"
        >
          {occasions.map((occasion: Occasion, index: number) => (
            <motion.article
              key={occasion.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative aspect-[4/3] rounded-2xl overflow-hidden bg-eclat-ivory cursor-pointer"
            >
              <Link to={`/cakes?category=${occasion.id}`} className="block h-full">
                <div className="absolute inset-0">
                  <motion.img
                    src={occasion.image}
                    alt={`${occasion.name} collection`}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-eclat-charcoal/80 via-eclat-charcoal/20 to-transparent" />
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_60%,rgba(29,27,25,0.4)_100%)]" />
                </div>

                <div className="relative z-10 h-full flex flex-col justify-end p-8">
                  <div className="flex items-center gap-3 mb-4">
                    {(() => {
                      const IconComponent = OccasionIcons[occasion.id];
                      return <IconComponent className="w-7 h-7 text-eclat-gold" />;
                    })()}
                    <span className="text-sm tracking-widest uppercase text-eclat-gold/80 font-medium">
                      {occasion.cakeCount} Cakes
                    </span>
                  </div>
                  <motion.h3
                    className="font-serif text-2xl md:text-3xl font-medium text-eclat-cream mb-2"
                    whileHover={{ x: 4 }}
                  >
                    {occasion.name}
                  </motion.h3>
                  <p className="text-eclat-cream/80 mb-6 max-w-xs">{occasion.description}</p>
                  <div className="flex items-center gap-2 text-eclat-gold font-medium text-sm">
                    Explore Collection
                    <motion.span
                      whileHover={{ x: 4 }}
                      className="inline-block"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </motion.span>
                  </div>
                </div>
              </Link>

              <div className="absolute bottom-6 left-6 right-6 flex flex-wrap gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-2 group-hover:translate-y-0 pointer-events-none">
                {occasion.featuredCakes.slice(0, 3).map((cakeId: string, i: number) => (
                  <span key={i} className="px-3 py-1 text-xs font-medium tracking-wider uppercase bg-eclat-cream/90 backdrop-blur-sm text-eclat-chocolate/70 rounded-full border border-eclat-ivory">
                    {cakeId.split('-').map((w: string) => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="bg-eclat-ivory/50 rounded-3xl p-8 md:p-12 lg:p-16 text-center border border-eclat-ivory"
        >
          <Sparkles className="w-12 h-12 text-eclat-gold mx-auto mb-6" />
          <h3 className="font-serif text-3xl md:text-4xl font-medium text-eclat-charcoal mb-4">
            Don't See Your Occasion?
          </h3>
          <p className="text-lg text-eclat-chocolate/60 mb-8 max-w-2xl mx-auto">
            Every celebration is unique. If you have a special event in mind, we\'d love to create a custom cake just for you.
          </p>
          <Button variant="gold" size="lg" href="/customizer">
            DESIGN A CUSTOM CAKE
            <ChevronRight className="w-5 h-5 ml-2" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
}