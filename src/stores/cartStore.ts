import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CartItem, Cake, CakeSize, CustomizationOptions } from '../types';
import { cakeSizes } from '../data/cakes';

interface CartState {
  items: CartItem[];
  isOpen: boolean;
  addItem: (cake: Cake, size: CakeSize, customizations?: CustomizationOptions, quantity?: number) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  toggleCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  getSubtotal: () => number;
  getTotalItems: () => number;
  getItemCount: (cakeId: string, sizeId: string) => number;
}

const generateId = () => Math.random().toString(36).substr(2, 9);

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,

      addItem: (cake, size, customizations, quantity = 1) => {
        const existingItemIndex = get().items.findIndex(
          (item) => item.cakeId === cake.id && item.size.id === size.id
        );

        const basePrice = cake.price + size.price;
        const customizationPrice = customizations ? calculateCustomizationPrice(customizations) : 0;
        const totalPrice = basePrice + customizationPrice;
        const isCustom = cake.id.startsWith('custom-');

        if (existingItemIndex >= 0) {
          const updatedItems = [...get().items];
          updatedItems[existingItemIndex].quantity += quantity;
          set({ items: updatedItems });
        } else {
          const newItem: CartItem = {
            id: generateId(),
            cakeId: cake.id,
            name: cake.name,
            price: totalPrice,
            quantity,
            size,
            image: cake.images[0],
            customizations,
            isCustom,
          };
          set({ items: [...get().items, newItem] });
        }
        get().openCart();
      },

      removeItem: (id) => {
        set({ items: get().items.filter((item) => item.id !== id) });
      },

      updateQuantity: (id, quantity) => {
        if (quantity <= 0) {
          get().removeItem(id);
          return;
        }
        set({
          items: get().items.map((item) =>
            item.id === id ? { ...item, quantity } : item
          ),
        });
      },

      clearCart: () => set({ items: [] }),

      toggleCart: () => set({ isOpen: !get().isOpen }),
      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),

      getSubtotal: () => {
        return get().items.reduce((sum, item) => sum + item.price * item.quantity, 0);
      },

      getTotalItems: () => {
        return get().items.reduce((sum, item) => sum + item.quantity, 0);
      },

      getItemCount: (cakeId, sizeId) => {
        const item = get().items.find(
          (i) => i.cakeId === cakeId && i.size.id === sizeId
        );
        return item?.quantity || 0;
      },
    }),
    {
      name: 'eclat-cart',
      partialize: (state) => ({ items: state.items }),
    }
  )
);

function calculateCustomizationPrice(customizations: CustomizationOptions): number {
  let price = 0;
  
  // Tier pricing
  if (customizations.tiers === 2) price += 80;
  if (customizations.tiers === 3) price += 200;
  
  // Flavor premium pricing
  const premiumFlavors = ['Dark Chocolate 70%', 'Pistachio', 'Salted Caramel'];
  if (premiumFlavors.includes(customizations.flavor)) price += 15;
  
  // Frosting color (custom colors)
  if (customizations.frostingColor && customizations.frostingColor !== 'ivory') price += 10;
  
  // Decoration style
  const premiumDecorations = ['Gold Leaf', 'Sugar Flowers', 'Mirror Glaze', 'Hand-Ruffled'];
  if (premiumDecorations.some(d => customizations.decorationStyle.includes(d))) price += 30;
  
  // Personalized text
  if (customizations.personalizedText) price += 15;
  
  // Toppings
  price += customizations.toppings.length * 5;
  
  return price;
}

export const getCakeSize = (sizeId: string): CakeSize | undefined => {
  return cakeSizes.find(s => s.id === sizeId);
};