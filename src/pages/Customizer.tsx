import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Loader2, CheckCircle, X, Sparkles, Layers, Palette, Flower2, Type, Sparkle } from 'lucide-react';
import CustomCake3D from '../components/customizer/CustomCake3D';
import { Button } from '../components/ui/Button';
import { Select } from '../components/ui/Select';
import { Input } from '../components/ui/Input';
import { cakeSizes } from '../data/cakes';
import { useCartStore } from '../stores/cartStore';
import { useToast } from '../components/ui/Toast';
import type { CustomizationOptions } from '../types';

const flavors = [
  'Vanilla Bean', 'Chocolate', 'Red Velvet', 'Lemon', 'Strawberry',
  'Pistachio', 'Salted Caramel', 'Dark Chocolate 70%', 'White Chocolate', 'Honey Lavender'
];

const frostingColors = [
  'Ivory', 'White', 'Blush Pink', 'Soft Peach', 'Lavender', 
  'Mint Green', 'Pale Blue', 'Gold', 'Rose Gold', 'Chocolate'
];

const frostingColorHex: Record<string, string> = {
  'Ivory': '#fff8f0',
  'White': '#ffffff',
  'Blush Pink': '#ffd1dc',
  'Soft Peach': '#ffdab9',
  'Lavender': '#e6e6fa',
  'Mint Green': '#98ff98',
  'Pale Blue': '#b0e0e6',
  'Gold': '#ffd700',
  'Rose Gold': '#e8b4b4',
  'Chocolate': '#3d2b1f',
};

const decorationStyles = [
  'Classic Swirls', 'Fresh Flowers', 'Gold Leaf Accents', 'Minimalist',
  'Mirror Glaze', 'Ruffled Fondant', 'Sugar Flowers', 'Geometric',
  'Naked/Semi-Naked', 'Watercolor'
];

const toppings = [
  'Fresh Berries', 'Edible Flowers', 'Gold Leaf', 'Chocolate Shards',
  'Macerated Fruit', 'Candied Citrus', 'Toasted Nuts', 'Meringue Kisses',
  'Macarons', 'Fresh Herbs'
];

const sizeOptions = cakeSizes.map(size => ({
  value: size.id,
  label: `${size.name} - ${size.servings} servings`,
}));

const tierOptions = [
  { value: 1, label: 'Single Tier' },
  { value: 2, label: 'Two Tiers' },
  { value: 3, label: 'Three Tiers' },
];

export default function CustomizerPage() {
  const { addItem } = useCartStore();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [customization, setCustomization] = useState<CustomizationOptions>({
    size: 'medium',
    tiers: 1,
    flavor: 'Vanilla Bean',
    frostingColor: 'Ivory',
    decorationStyle: 'Classic Swirls',
    personalizedText: '',
    toppings: [],
  });

  const selectedSize = useMemo(() => 
    cakeSizes.find(s => s.id === customization.size) || cakeSizes[1], 
    [customization.size]
  );

  const basePrice = useMemo(() => {
    let price = selectedSize.price;
    
    if (customization.tiers === 2) price += 80;
    if (customization.tiers === 3) price += 200;
    
    const premiumFlavors = ['Dark Chocolate 70%', 'Pistachio', 'Salted Caramel'];
    if (premiumFlavors.includes(customization.flavor)) price += 15;
    
    if (customization.frostingColor !== 'Ivory' && customization.frostingColor !== 'White') price += 10;
    
    const premiumDecorations = ['Gold Leaf', 'Sugar Flowers', 'Mirror Glaze', 'Ruffled'];
    if (premiumDecorations.some(d => customization.decorationStyle.includes(d))) price += 30;
    
    if (customization.personalizedText) price += 15;
    
    price += customization.toppings.length * 5;
    
    return price;
  }, [selectedSize, customization]);

  const handleChange = (key: keyof CustomizationOptions, value: any) => {
    setCustomization(prev => ({ ...prev, [key]: value }));
  };

  const handleToppingToggle = (topping: string) => {
    setCustomization(prev => ({
      ...prev,
      toppings: prev.toppings.includes(topping)
        ? prev.toppings.filter(t => t !== topping)
        : [...prev.toppings, topping]
    }));
  };

  const handleReset = () => {
    setCustomization({
      size: 'medium',
      tiers: 1,
      flavor: 'Vanilla Bean',
      frostingColor: 'Ivory',
      decorationStyle: 'Classic Swirls',
      personalizedText: '',
      toppings: [],
    });
  };

  const handleAddToCart = async () => {
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 800));
    
    // Create a mock cake object for the cart
    const customCake = {
      id: `custom-${Date.now()}`,
      name: `Custom ${customization.flavor} Cake`,
      description: 'A custom cake designed by you.',
      shortDescription: `Custom ${customization.flavor} cake with ${customization.frostingColor} frosting.`,
      price: basePrice,
      images: ['https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&q=80'],
      category: 'custom' as const,
      flavors: [customization.flavor],
      sizes: [selectedSize],
      decorations: [customization.decorationStyle],
      ingredients: ['Premium ingredients based on your selections'],
      allergens: ['May contain allergens'],
      featured: false,
      rating: 0,
      reviewCount: 0,
      tags: ['Custom'],
    };
    
    addItem(customCake, selectedSize, customization);
    toast('Your custom cake has been added to the order!', 'success');
    setIsSubmitting(false);
  };

  return (
    <div className="min-h-screen bg-eclat-cream">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="pt-32 pb-16 lg:pt-40 lg:pb-24 px-6 max-w-7xl mx-auto"
      >
        <div className="text-center max-w-3xl mx-auto mb-12 lg:mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-eclat-gold/20 text-eclat-gold text-xs font-medium tracking-widest uppercase mb-6">
            Cake Customizer
          </span>
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-medium leading-[1.1] text-eclat-charcoal tracking-tight mb-6">
            Design Your{' '}
            <span className="text-eclat-gold">Masterpiece</span>
          </h1>
          <p className="text-lg md:text-xl text-eclat-chocolate/60 leading-relaxed">
            Bring your vision to life. Choose every detail and watch your dream cake take shape in real-time 3D.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="lg:col-span-2 space-y-8"
          >
            <div className="relative bg-eclat-ivory/50 rounded-2xl overflow-hidden border border-eclat-ivory">
              <CustomCake3D
                tiers={customization.tiers}
                flavor={customization.flavor}
                frostingColor={customization.frostingColor}
                size={customization.size}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-eclat-cream/30 via-transparent to-transparent pointer-events-none" />
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.5 }}
                className="p-5 bg-eclat-ivory/50 rounded-xl border border-eclat-ivory"
              >
                <div className="flex items-center gap-2 text-eclat-gold mb-3">
                  <Sparkles className="w-5 h-5" />
                  <span className="font-medium text-eclat-chocolate">Estimated Price</span>
                </div>
                <div className="font-serif text-3xl font-medium text-eclat-chocolate">
                  ${basePrice.toFixed(2)}
                </div>
                <p className="text-sm text-eclat-chocolate/50 mt-1">
                  Includes {selectedSize.servings} servings • {customization.tiers} tier{customization.tiers > 1 ? 's' : ''}
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.5 }}
                className="p-5 bg-eclat-ivory/50 rounded-xl border border-eclat-ivory flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-2 text-eclat-gold mb-3">
                    <Layers className="w-5 h-5" />
                    <span className="font-medium text-eclat-chocolate">Size & Structure</span>
                  </div>
                  <div className="space-y-2 text-sm text-eclat-chocolate/70">
                    <p><span className="font-medium">Size:</span> {selectedSize.name} ({selectedSize.diameter}")</p>
                    <p><span className="font-medium">Tiers:</span> {customization.tiers}</p>
                    <p><span className="font-medium">Height:</span> ~{selectedSize.height * customization.tiers}"</p>
                    <p><span className="font-medium">Servings:</span> {selectedSize.servings * (customization.tiers === 1 ? 1 : customization.tiers === 2 ? 2.5 : 4)}</p>
                  </div>
                </div>
                <div className="flex gap-3 pt-4 border-t border-eclat-ivory">
                  <Button variant="secondary" fullWidth onClick={handleReset}>
                    <X className="w-4 h-4 mr-2" />
                    Reset
                  </Button>
                  <Button variant="primary" fullWidth onClick={handleAddToCart} disabled={isSubmitting}>
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Adding...
                      </>
                    ) : (
                      <>
                        <CheckCircle className="w-4 h-4 mr-2" />
                        Add to Order
                      </>
                    )}
                  </Button>
                </div>
              </motion.div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="space-y-6"
          >
            <div className="sticky top-24 space-y-6">
              <CustomizerSection title="Cake Size" icon={<Layers className="w-5 h-5" />}>
                <Select
                  value={customization.size}
                  onChange={(e) => handleChange('size', e.target.value)}
                  options={sizeOptions}
                  placeholder="Select size"
                />
              </CustomizerSection>

              <CustomizerSection title="Number of Tiers" icon={<Sparkle className="w-5 h-5" />}>
                <div className="flex gap-3">
                  {tierOptions.map(option => (
                    <button
                      key={option.value}
                      onClick={() => handleChange('tiers', option.value)}
                      className={`flex-1 py-3 px-4 rounded-lg text-sm font-medium uppercase tracking-wider transition-all ${
                        customization.tiers === option.value
                          ? 'bg-eclat-chocolate text-eclat-cream shadow-lg'
                          : 'bg-eclat-ivory text-eclat-chocolate/70 hover:bg-eclat-chocolate/10'
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </CustomizerSection>

              <CustomizerSection title="Cake Flavor" icon={<Palette className="w-5 h-5" />}>
                <Select
                  value={customization.flavor}
                  onChange={(e) => handleChange('flavor', e.target.value)}
                  options={flavors.map(f => ({ value: f, label: f }))}
                  placeholder="Select flavor"
                />
              </CustomizerSection>

              <CustomizerSection title="Frosting Color" icon={<Flower2 className="w-5 h-5" />}>
                <div className="grid grid-cols-5 gap-2">
                  {frostingColors.map((color: string) => (
                    <button
                      key={color}
                      onClick={() => handleChange('frostingColor', color)}
                      className={`relative aspect-square rounded-lg border-2 transition-all ${
                        customization.frostingColor === color
                          ? 'border-eclat-gold scale-105 shadow-lg'
                          : 'border-eclat-ivory hover:border-eclat-gold/50'
                      }`}
                      style={{ backgroundColor: frostingColorHex[color] || '#fff' }}
                      aria-label={color}
                      aria-pressed={customization.frostingColor === color}
                    >
                      {customization.frostingColor === color && (
                        <CheckCircle className="absolute inset-0 w-full h-full text-eclat-gold" />
                      )}
                    </button>
                  ))}
                </div>
              </CustomizerSection>

              <CustomizerSection title="Decoration Style" icon={<Flower2 className="w-5 h-5" />}>
                <Select
                  value={customization.decorationStyle}
                  onChange={(e) => handleChange('decorationStyle', e.target.value)}
                  options={decorationStyles.map(d => ({ value: d, label: d }))}
                  placeholder="Select style"
                />
              </CustomizerSection>

              <CustomizerSection title="Personalized Text" icon={<Type className="w-5 h-5" />}>
                <Input
                  value={customization.personalizedText}
                  onChange={(e) => handleChange('personalizedText', e.target.value)}
                  placeholder="Happy Birthday Sarah!"
                  maxLength={30}
                />
                <p className="text-xs text-eclat-chocolate/50 mt-1">
                  {customization.personalizedText.length}/30 characters
                </p>
              </CustomizerSection>

              <CustomizerSection title="Optional Toppings" icon={<Sparkles className="w-5 h-5" />}>
                <div className="flex flex-wrap gap-2">
                  {toppings.map(topping => (
                    <button
                      key={topping}
                      onClick={() => handleToppingToggle(topping)}
                      className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                        customization.toppings.includes(topping)
                          ? 'bg-eclat-chocolate text-eclat-cream'
                          : 'bg-eclat-ivory text-eclat-chocolate/70 hover:bg-eclat-chocolate/10'
                      }`}
                    >
                      {topping}
                    </button>
                  ))}
                </div>
              </CustomizerSection>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}

function CustomizerSection({ 
  title, 
  icon, 
  children 
}: { 
  title: string; 
  icon: React.ReactNode; 
  children: React.ReactNode;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="bg-eclat-ivory/50 rounded-2xl p-6 border border-eclat-ivory"
    >
      <div className="flex items-center gap-3 text-eclat-gold mb-5">
        {icon}
        <h3 className="font-serif text-lg font-medium text-eclat-chocolate">{title}</h3>
      </div>
      {children}
    </motion.div>
  );
}