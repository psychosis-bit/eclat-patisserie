import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Minus, Plus, Heart, ShoppingCart, Share2, Truck, Shield, RotateCcw, Star } from 'lucide-react';
import { cakes, cakeSizes } from '../data/cakes';
import type { CakeSize } from '../types';
import { Button } from '../components/ui/Button';
import { useCartStore } from '../stores/cartStore';
import { useToast } from '../components/ui/Toast';

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const cake = cakes.find(c => c.id === id);
  const { addItem } = useCartStore();
  const { toast } = useToast();
  
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState<CakeSize>(cake?.sizes?.[1] || cake?.sizes?.[0] || cakeSizes[1]);
  
  const primaryImage = cake?.images?.[0] ?? '/placeholder-cake.jpg';
  const cakeImages = cake?.images?.length ? cake.images : [primaryImage];

  if (!cake) {
    return (
      <div className="min-h-screen bg-eclat-cream flex items-center justify-center pt-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center px-6"
        >
          <h1 className="font-serif text-4xl text-eclat-charcoal mb-4">Cake Not Found</h1>
          <p className="text-eclat-chocolate/60 mb-8">The cake you're looking for doesn't exist or has been removed.</p>
          <Button variant="primary" href="/cakes">
            Browse All Cakes
          </Button>
        </motion.div>
      </div>
    );
  }

  const handleAddToCart = () => {
    addItem(cake, selectedSize, undefined, quantity);
    toast(`${quantity}x ${cake.name} (${selectedSize.name}) added to your order`, 'success');
  };

  const handleQuantityChange = (delta: number) => {
    setQuantity(prev => Math.max(1, prev + delta));
  };

  return (
    <div className="min-h-screen bg-eclat-cream">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="pt-32 pb-16 lg:pt-40 lg:pb-24 px-6"
      >
        <motion.nav
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-7xl mx-auto mb-10"
          aria-label="Breadcrumb"
        >
          <ol className="flex items-center gap-2 text-sm text-eclat-chocolate/50">
            <li><Link to="/" className="hover:text-eclat-chocolate transition-colors">Home</Link></li>
            <li><ChevronRight className="w-4 h-4 flex-shrink-0" /></li>
            <li><Link to="/cakes" className="hover:text-eclat-chocolate transition-colors">Our Cakes</Link></li>
            <li><ChevronRight className="w-4 h-4 flex-shrink-0" /></li>
            <li><span className="text-eclat-chocolate font-medium">{cake.name}</span></li>
          </ol>
        </motion.nav>

        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="grid lg:grid-cols-2 gap-12 lg:gap-16"
          >
            <div className="space-y-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-eclat-ivory"
              >
                <AnimatePresence mode="wait">
                  <motion.img
                    key={selectedImage}
                    src={cakeImages[selectedImage]}
                    alt={`${cake.name} - view ${selectedImage + 1}`}
                    className="w-full h-full object-cover"
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.4 }}
                  />
                </AnimatePresence>
                
                <div className="absolute inset-0 flex items-center justify-between px-4 pointer-events-none">
                  <button
                    onClick={() => setSelectedImage(prev => (prev - 1 + cakeImages.length) % cakeImages.length)}
                    className="w-12 h-12 rounded-full bg-eclat-cream/90 backdrop-blur-sm flex items-center justify-center text-eclat-chocolate hover:bg-eclat-cream transition-all pointer-events-auto"
                    aria-label="Previous image"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                  <button
                    onClick={() => setSelectedImage(prev => (prev + 1) % cakeImages.length)}
                    className="w-12 h-12 rounded-full bg-eclat-cream/90 backdrop-blur-sm flex items-center justify-center text-eclat-chocolate hover:bg-eclat-cream transition-all pointer-events-auto"
                    aria-label="Next image"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>
                </div>

                {cake.featured && (
                  <div className="absolute top-4 left-4 pointer-events-auto">
                    <span className="px-3 py-1 text-xs font-medium tracking-wider uppercase bg-eclat-gold text-eclat-dark-chocolate rounded-full">
                      Featured
                    </span>
                  </div>
                )}

                <div className="absolute bottom-4 right-4 flex gap-2 pointer-events-auto">
                  <button className="w-10 h-10 rounded-full bg-eclat-cream/90 backdrop-blur-sm flex items-center justify-center text-eclat-chocolate/70 hover:text-eclat-chocolate hover:bg-eclat-cream transition-all" aria-label="Add to favorites">
                    <Heart className="w-5 h-5" />
                  </button>
                  <button className="w-10 h-10 rounded-full bg-eclat-cream/90 backdrop-blur-sm flex items-center justify-center text-eclat-chocolate/70 hover:text-eclat-chocolate hover:bg-eclat-cream transition-all" aria-label="Share">
                    <Share2 className="w-5 h-5" />
                  </button>
                </div>
              </motion.div>

              <div className="flex gap-3 overflow-x-auto pb-2" role="list" aria-label="Product images">
                {cakeImages.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${
                      selectedImage === index
                        ? 'border-eclat-gold'
                        : 'border-transparent hover:border-eclat-gold/50'
                    }`}
                    aria-label={`View image ${index + 1}`}
                    aria-current={selectedImage === index ? 'true' : 'false'}
                  >
                    <img src={image} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="lg:pl-8"
            >
              <div className="flex items-start justify-between gap-4 mb-6">
                <div>
                  <span className="inline-block px-3 py-1 text-xs font-medium tracking-wider uppercase bg-eclat-gold/20 text-eclat-gold rounded-full mb-3">
                    {cake.category}
                  </span>
                  <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl font-medium leading-[1.1] text-eclat-charcoal tracking-tight">
                    {cake.name}
                  </h1>
                </div>
                <div className="flex items-center gap-2">
                  <Star className="w-5 h-5 fill-current text-eclat-gold" />
                  <span className="font-medium text-eclat-chocolate">{cake.rating}</span>
                  <span className="text-eclat-chocolate/50">({cake.reviewCount} reviews)</span>
                </div>
              </div>

              <div className="flex items-center gap-4 mb-6 p-4 bg-eclat-ivory/50 rounded-xl border border-eclat-ivory">
                <span className="font-serif text-3xl font-medium text-eclat-chocolate">
                  ${cake.price + (selectedSize?.price ?? 0)}
                </span>
                {cake.originalPrice && (
                  <span className="text-xl text-eclat-chocolate/40 line-through">
                    ${cake.originalPrice + (selectedSize?.price ?? 0)}
                  </span>
                )}
                <span className="text-sm text-eclat-chocolate/60 ml-auto">
                  {selectedSize?.name ?? ''} • {selectedSize?.servings ?? 0} servings
                </span>
              </div>

              <p className="text-lg text-eclat-chocolate/70 leading-relaxed mb-8">
                {cake.description}
              </p>

              <div className="space-y-6 mb-8">
                <div>
                  <h3 className="font-serif text-lg font-medium text-eclat-charcoal mb-3 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-eclat-gold" />
                    Available Sizes
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    {cake.sizes?.map(size => (
                      <button
                        key={size.id}
                        onClick={() => setSelectedSize(size)}
                        className={`px-5 py-3 rounded-xl text-sm font-medium uppercase tracking-wider transition-all ${
                          selectedSize.id === size.id
                            ? 'bg-eclat-chocolate text-eclat-cream shadow-lg'
                            : 'bg-eclat-ivory text-eclat-chocolate/70 hover:bg-eclat-chocolate/10'
                        }`}
                        aria-pressed={selectedSize.id === size.id}
                      >
                        <div className="font-medium">{size.name}</div>
                        <div className="text-xs opacity-80">{size.servings} servings • ${cake.price + (size.price ?? 0)}</div>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-serif text-lg font-medium text-eclat-charcoal mb-3 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-eclat-gold" />
                    Quantity
                  </h3>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center border border-eclat-ivory rounded-lg overflow-hidden">
                      <button
                        onClick={() => handleQuantityChange(-1)}
                        className="w-12 h-12 flex items-center justify-center text-eclat-chocolate hover:bg-eclat-chocolate/5 transition-colors"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-5 h-5" />
                      </button>
                      <span className="w-16 text-center font-medium text-eclat-chocolate border-x border-eclat-ivory">
                        {quantity}
                      </span>
                      <button
                        onClick={() => handleQuantityChange(1)}
                        className="w-12 h-12 flex items-center justify-center text-eclat-chocolate hover:bg-eclat-chocolate/5 transition-colors"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-5 h-5" />
                      </button>
                    </div>
                    <span className="text-sm text-eclat-chocolate/50">
                      (Max 10 per order)
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 mb-10">
                <Button variant="primary" size="xl" fullWidth onClick={handleAddToCart}>
                  <ShoppingCart className="w-5 h-5 mr-2" />
                  Add to Order
                </Button>
                <Button variant="secondary" size="xl" fullWidth>
                  <Heart className="w-5 h-5 mr-2" />
                  Save for Later
                </Button>
              </div>

              <div className="grid grid-cols-3 gap-4 text-center">
                <div className="p-4 bg-eclat-ivory/50 rounded-xl border border-eclat-ivory">
                  <Truck className="w-6 h-6 text-eclat-gold mx-auto mb-2" />
                  <p className="text-sm font-medium text-eclat-chocolate">Free Delivery</p>
                  <p className="text-xs text-eclat-chocolate/50">Over $200</p>
                </div>
                <div className="p-4 bg-eclat-ivory/50 rounded-xl border border-eclat-ivory">
                  <Shield className="w-6 h-6 text-eclat-gold mx-auto mb-2" />
                  <p className="text-sm font-medium text-eclat-chocolate">Fresh Guarantee</p>
                  <p className="text-xs text-eclat-chocolate/50">Baked Daily</p>
                </div>
                <div className="p-4 bg-eclat-ivory/50 rounded-xl border border-eclat-ivory">
                  <RotateCcw className="w-6 h-6 text-eclat-gold mx-auto mb-2" />
                  <p className="text-sm font-medium text-eclat-chocolate">Easy Changes</p>
                  <p className="text-xs text-eclat-chocolate/50">24hr Notice</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="mt-16 lg:mt-24"
          >
            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-10">
                <section aria-labelledby="description-title">
                  <h2 id="description-title" className="font-serif text-2xl md:text-3xl font-medium text-eclat-charcoal mb-4">
                    Description
                  </h2>
                  <div className="prose prose-eclat max-w-none text-eclat-chocolate/70 leading-relaxed">
                    <p>{cake.description}</p>
                    <p className="mt-4">Each {cake.name.toLowerCase()} is crafted to order by our master pâtissiers, using techniques passed down through generations. We source only the finest ingredients—single-origin chocolates, Madagascar vanilla beans, fresh seasonal fruits, and locally sourced dairy—to ensure every bite is an experience worth savoring.</p>
                  </div>
                </section>

                <section aria-labelledby="ingredients-title">
                  <h2 id="ingredients-title" className="font-serif text-2xl md:text-3xl font-medium text-eclat-charcoal mb-4">
                    Ingredients & Allergens
                  </h2>
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <h3 className="font-medium text-eclat-chocolate mb-3">Ingredients</h3>
                      <ul className="space-y-2 text-eclat-chocolate/70">
                        {cake.ingredients.map((ingredient, i) => (
                          <li key={i} className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-eclat-gold mt-2 flex-shrink-0" />
                            {ingredient}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h3 className="font-medium text-eclat-chocolate mb-3">Allergens</h3>
                      <div className="flex flex-wrap gap-2">
                        {cake.allergens.map((allergen, i) => (
                          <span key={i} className="px-3 py-1.5 text-sm bg-eclat-ivory text-eclat-chocolate/70 rounded-full border border-eclat-ivory">
                            {allergen}
                          </span>
                        ))}
                      </div>
                      <p className="mt-4 text-sm text-eclat-chocolate/50">
                        Prepared in a kitchen that handles nuts, gluten, dairy, and eggs. Cross-contamination may occur.
                      </p>
                    </div>
                  </div>
                </section>

                <section aria-labelledby="flavors-title">
                  <h2 id="flavors-title" className="font-serif text-2xl md:text-3xl font-medium text-eclat-charcoal mb-4">
                    Available Flavors
                  </h2>
                  <div className="flex flex-wrap gap-3">
                    {cake.flavors.map((flavor, i) => (
                      <span key={i} className="px-4 py-2 bg-eclat-ivory text-eclat-chocolate/70 rounded-full border border-eclat-ivory text-sm">
                        {flavor}
                      </span>
                    ))}
                  </div>
                </section>

                <section aria-labelledby="decorations-title">
                  <h2 id="decorations-title" className="font-serif text-2xl md:text-3xl font-medium text-eclat-charcoal mb-4">
                    Decoration Options
                  </h2>
                  <div className="flex flex-wrap gap-3">
                    {cake.decorations?.map((decoration, i) => (
                      <span key={i} className="px-4 py-2 bg-eclat-gold/10 text-eclat-gold rounded-full border border-eclat-gold/30 text-sm">
                        {decoration}
                      </span>
                    ))}
                  </div>
                </section>
              </div>

              <div className="space-y-6">
                <div className="bg-eclat-ivory/50 rounded-2xl p-6 border border-eclat-ivory sticky top-24">
                  <h3 className="font-serif text-xl font-medium text-eclat-charcoal mb-4">
                    Order Summary
                  </h3>
                  <div className="space-y-3 mb-6">
                    <div className="flex justify-between text-sm">
                      <span className="text-eclat-chocolate/70">{cake.name} ({selectedSize?.name ?? ''})</span>
                      <span className="font-medium text-eclat-chocolate">${(cake.price + (selectedSize?.price ?? 0)).toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-eclat-chocolate/70">Quantity: {quantity}</span>
                      <span className="font-medium text-eclat-chocolate">{quantity}x</span>
                    </div>
                    <div className="border-t border-eclat-ivory pt-3">
                      <div className="flex justify-between font-medium text-eclat-chocolate">
                        <span>Subtotal</span>
                        <span>${((cake.price + (selectedSize?.price ?? 0)) * quantity).toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                  <Button variant="primary" fullWidth size="lg" onClick={handleAddToCart}>
                    <ShoppingCart className="w-5 h-5 mr-2" />
                    Add to Order
                  </Button>
                  <Button variant="secondary" fullWidth className="mt-3" size="lg">
                    <Heart className="w-5 h-5 mr-2" />
                    Save for Later
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}