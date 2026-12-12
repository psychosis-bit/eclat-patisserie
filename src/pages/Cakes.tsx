import { motion } from 'framer-motion';
import { ChevronRight, Filter, Grid, List } from 'lucide-react';
import { cakes } from '../data/cakes';
import CakeCard from '../components/cakes/CakeCard';
import { Button } from '../components/ui/Button';
import { Select } from '../components/ui/Select';
import { useState, useMemo } from 'react';

const categories = [
  { value: 'all', label: 'All Cakes' },
  { value: 'signature', label: 'Signature' },
  { value: 'wedding', label: 'Wedding' },
  { value: 'birthday', label: 'Birthday' },
  { value: 'anniversary', label: 'Anniversary' },
  { value: 'graduation', label: 'Graduation' },
  { value: 'corporate', label: 'Corporate' },
];

const sortOptions = [
  { value: 'featured', label: 'Featured First' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Highest Rated' },
  { value: 'newest', label: 'Newest' },
];

export default function CakesPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('featured');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const filteredCakes = useMemo(() => {
    let result = [...cakes];

    if (selectedCategory !== 'all') {
      result = result.filter(cake => cake.category === selectedCategory);
    }

    switch (sortBy) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
        result.sort((a, b) => b.id.localeCompare(a.id));
        break;
      default:
        result.sort((a, b) => (b.featured === a.featured ? 0 : b.featured ? 1 : -1));
    }

    return result;
  }, [selectedCategory, sortBy]);

  return (
    <div className="min-h-screen bg-eclat-cream">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="pt-32 pb-16 lg:pt-40 lg:pb-24 px-6 max-w-7xl mx-auto"
      >
        <div className="text-center max-w-3xl mx-auto mb-12 lg:mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-eclat-gold/20 text-eclat-gold text-xs font-medium tracking-widest uppercase mb-6">
            Our Complete Collection
          </span>
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-medium leading-[1.1] text-eclat-charcoal tracking-tight mb-6">
            Discover Your{' '}
            <span className="text-eclat-gold">Perfect Cake</span>
          </h1>
          <p className="text-lg md:text-xl text-eclat-chocolate/60 leading-relaxed">
            From intimate celebrations to grand occasions, find the cake that speaks to your moment.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-12"
        >
          <div className="flex flex-wrap items-center gap-4">
            <Select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              options={categories}
              placeholder="Filter by occasion"
              className="w-48 md:w-56"
            />
            <Select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              options={sortOptions}
              placeholder="Sort by"
              className="w-48 md:w-56"
            />
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-lg transition-colors ${
                viewMode === 'grid'
                  ? 'bg-eclat-chocolate text-eclat-cream'
                  : 'bg-eclat-ivory text-eclat-chocolate/60 hover:bg-eclat-chocolate/10'
              }`}
              aria-label="Grid view"
              aria-pressed={viewMode === 'grid'}
            >
              <Grid className="w-5 h-5" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-lg transition-colors ${
                viewMode === 'list'
                  ? 'bg-eclat-chocolate text-eclat-cream'
                  : 'bg-eclat-ivory text-eclat-chocolate/60 hover:bg-eclat-chocolate/10'
              }`}
              aria-label="List view"
              aria-pressed={viewMode === 'list'}
            >
              <List className="w-5 h-5" />
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className={`grid gap-6 lg:gap-8 ${
            viewMode === 'grid'
              ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
              : 'grid-cols-1'
          }`}
          role="list"
          aria-label="Cake collection"
        >
          {filteredCakes.map((cake, index) => (
            <CakeCard
              key={cake.id}
              cake={cake}
              index={index}
              variant={viewMode === 'list' ? 'compact' : 'default'}
            />
          ))}
        </motion.div>

        {filteredCakes.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <Filter className="w-16 h-16 text-eclat-chocolate/30 mx-auto mb-4" />
            <h3 className="font-serif text-2xl text-eclat-chocolate mb-2">No cakes found</h3>
            <p className="text-eclat-chocolate/50">Try adjusting your filters or browse all categories</p>
            <Button variant="secondary" className="mt-4" onClick={() => setSelectedCategory('all')}>
              Show All Cakes
            </Button>
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mt-16 lg:mt-24 text-center"
        >
          <p className="text-eclat-chocolate/60 mb-6">
            Looking for something truly unique? Design your own masterpiece.
          </p>
          <Button variant="gold" size="lg" href="/customizer">
            CREATE YOUR CUSTOM CAKE
            <ChevronRight className="w-5 h-5 ml-2" />
          </Button>
        </motion.div>
      </motion.div>
    </div>
  );
}