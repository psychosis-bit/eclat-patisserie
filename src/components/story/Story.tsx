import { motion } from 'framer-motion';
import { Button } from '../ui/Button';
import { Sparkles, Leaf, Heart, Award, Truck, Clock } from 'lucide-react';

const storyPoints = [
  {
    number: '01',
    title: 'Premium Ingredients',
    description: 'We source single-origin chocolates from Ecuador and Venezuela, Madagascar vanilla beans, fresh seasonal fruits from local farms, and European-style butter with 84% butterfat. Every ingredient is chosen for its exceptional quality and flavor profile.',
    icon: Leaf,
    image: 'https://images.unsplash.com/photo-1541783245831-57d6fb0926d3?w=800&q=80',
  },
  {
    number: '02',
    title: 'Handmade Craftsmanship',
    description: 'Every cake is mixed, baked, filled, frosted, and decorated by hand. Our team of master pâtissiers brings decades of combined experience, treating each creation as a work of art. No assembly lines, no shortcuts—only devotion.',
    icon: Heart,
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&q=80',
  },
  {
    number: '03',
    title: 'Attention to Detail',
    description: 'From the precise temperature of our buttercream to the hand-piped petals on our sugar flowers, every detail matters. We spend hours perfecting a single decoration, because we believe beauty lives in the details.',
    icon: Sparkles,
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=800&q=80',
  },
  {
    number: '04',
    title: 'Freshly Prepared',
    description: 'We bake fresh every morning. No frozen cakes, no preservatives, no compromises. Your cake is made within 24 hours of delivery, ensuring peak flavor and texture. This is the Éclat difference you can taste.',
    icon: Clock,
    image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=800&q=80',
  },
  {
    number: '05',
    title: 'Unique Designs',
    description: 'Whether it\'s a hand-painted watercolor tier, cascading sugar flowers, or a minimalist geometric design—each cake is bespoke. We collaborate with you to create something that doesn\'t just look beautiful, but tells your story.',
    icon: Award,
    image: 'https://images.unsplash.com/photo-1586985289071-5a51f3c9e8e8?w=800&q=80',
  },
];

const values = [
  { icon: Heart, title: 'Passion First', description: 'Every cake is made with love and genuine care for your celebration.' },
  { icon: Leaf, title: 'Nature\'s Best', description: 'Seasonal, sustainable, and sourced with respect for the earth.' },
  { icon: Award, title: 'Excellence Always', description: 'We never compromise on quality, technique, or artistry.' },
  { icon: Truck, title: 'Delivered with Care', description: 'Temperature-controlled delivery ensures perfection at your door.' },
];

export default function Story() {
  return (
    <section 
      id="story"
      className="relative py-24 md:py-32 lg:py-40 bg-eclat-ivory/30"
      aria-labelledby="story-title"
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
            Our Philosophy
          </span>
          <h2 id="story-title" className="font-serif text-4xl md:text-5xl lg:text-6xl font-medium leading-[1.1] text-eclat-charcoal tracking-tight mb-6">
            MORE THAN A CAKE.{' '}
            <span className="text-eclat-gold">A MASTERPIECE.</span>
          </h2>
          <p className="text-lg md:text-xl text-eclat-chocolate/60 leading-relaxed">
            At Éclat Patisserie, we believe a cake should be as memorable as the moment it celebrates. 
            Every creation that leaves our kitchen carries our signature: uncompromising quality, artistic vision, and a touch of magic.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="space-y-16 lg:space-y-20"
        >
          {storyPoints.map((point, index) => (
            <motion.div
              key={point.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`relative flex flex-col lg:flex-row gap-12 lg:gap-16 items-start ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}
            >
              <div className={`relative w-full lg:w-1/2 ${index % 2 === 1 ? 'lg:pr-8' : 'lg:pl-8'}`}>
                <div className="absolute top-0 left-1/2 -translate-x-1/2 lg:left-auto lg:translate-x-0 lg:right-0 lg:top-4 w-16 h-16 lg:w-20 lg:h-20 rounded-full bg-eclat-gold/10 border border-eclat-gold/30 flex items-center justify-center text-2xl lg:text-3xl font-serif font-medium text-eclat-gold z-10">
                  {point.number}
                </div>
                <div className="relative aspect-[4/5] lg:aspect-square rounded-2xl overflow-hidden bg-eclat-ivory">
                  <motion.img
                    src={point.image}
                    alt={point.title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    initial={{ scale: 1.1 }}
                    transition={{ duration: 1.2, ease: 'easeOut' }}
                  />
                </div>
              </div>
              <div className="w-full lg:w-1/2 flex flex-col justify-center pt-10 lg:pt-0">
                <div className="flex items-center gap-3 mb-4">
                  <point.icon className="w-8 h-8 text-eclat-gold" />
                  <h3 className="font-serif text-2xl md:text-3xl font-medium text-eclat-charcoal">{point.title}</h3>
                </div>
                <p className="text-lg text-eclat-chocolate/70 leading-relaxed">{point.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-20 lg:mt-24 pt-16 lg:pt-20 border-t border-eclat-gold/20"
        >
          <h3 className="font-serif text-3xl md:text-4xl font-medium text-eclat-charcoal text-center mb-12">
            Our <span className="text-eclat-gold">Values</span>
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.7 + index * 0.1 }}
                className="text-center p-6 lg:p-8 bg-eclat-cream rounded-2xl border border-eclat-ivory hover:border-eclat-gold/30 transition-all duration-500"
              >
                <div className="w-14 h-14 lg:w-16 lg:h-16 mx-auto mb-5 rounded-full bg-eclat-gold/10 border border-eclat-gold/30 flex items-center justify-center">
                  <value.icon className="w-7 h-7 lg:w-8 lg:h-8 text-eclat-gold" />
                </div>
                <h4 className="font-serif text-lg lg:text-xl font-medium text-eclat-charcoal mb-2">{value.title}</h4>
                <p className="text-eclat-chocolate/60 leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-20 lg:mt-24 text-center"
        >
          <p className="text-eclat-chocolate/60 mb-6 max-w-2xl mx-auto">
            Ready to create something extraordinary together? Let\'s design a cake that tells your story.
          </p>
          <Button variant="gold" size="lg" href="/customizer">
            BEGIN YOUR CUSTOM CAKE
          </Button>
        </motion.div>
      </div>
    </section>
  );
}