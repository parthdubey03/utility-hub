import { create } from "zustand";
import { persist } from "zustand/middleware";
import { ServiceCategory } from "@/types";

// Configuration-driven tax rate to prevent future rewrites
export const TAX_RATE = 0.0; // Currently 0% but easily configurable (e.g. 0.18 for 18%)

export interface CartItem {
  id: string; // temp_ id on client
  serviceCategory: ServiceCategory;
  subCategory?: string; // Optional nested categories (e.g. 'waxing' under salon)
  planId: string;
  planName: string;
  price: number;
  quantity: number; // Support quantities to prevent spamming duplicates
  duration?: string;
}

interface CartState {
  items: CartItem[];
  updatedAt: number; // For persistence expiry check
  addItem: (item: Omit<CartItem, "id" | "quantity">) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  getSubtotal: () => number;
  getTax: () => number;
  getGrandTotal: () => number;
}

const EXPIRY_MS = 7 * 24 * 60 * 60 * 1000; // 7 Days in Milliseconds

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      updatedAt: Date.now(),

      addItem: (item) => {
        // Expiry check on any user action
        const now = Date.now();
        const stale = now - get().updatedAt > EXPIRY_MS;
        
        set((state) => {
          const currentItems = stale ? [] : state.items;
          const existingItemIndex = currentItems.findIndex(
            (i) => i.planId === item.planId
          );

          let updatedItems = [...currentItems];

          if (existingItemIndex > -1) {
            // Anti-spam merge logic: increment quantity instead of adding duplicate line item
            const existingItem = updatedItems[existingItemIndex];
            updatedItems[existingItemIndex] = {
              ...existingItem,
              quantity: existingItem.quantity + 1,
            };
          } else {
            // Add new line item with client-side temp_ prefix
            const tempId = `temp_${item.planId}_${now}`;
            updatedItems.push({
              ...item,
              id: tempId,
              quantity: 1,
            });
          }

          return {
            items: updatedItems,
            updatedAt: now,
          };
        });
      },

      removeItem: (id) => {
        set((state) => ({
          items: state.items.filter((item) => item.id !== id),
          updatedAt: Date.now(),
        }));
      },

      updateQuantity: (id, quantity) => {
        if (quantity <= 0) {
          get().removeItem(id);
          return;
        }

        set((state) => ({
          items: state.items.map((item) =>
            item.id === id ? { ...item, quantity } : item
          ),
          updatedAt: Date.now(),
        }));
      },

      clearCart: () => {
        set({
          items: [],
          updatedAt: Date.now(),
        });
      },

      getSubtotal: () => {
        // Expiry check when accessing calculations
        if (Date.now() - get().updatedAt > EXPIRY_MS) {
          // Clear cart asynchronously to prevent loop during render
          setTimeout(() => get().clearCart(), 0);
          return 0;
        }
        return get().items.reduce((sum, item) => sum + item.price * item.quantity, 0);
      },

      getTax: () => {
        // Configuration-driven tax amount
        return Math.round(get().getSubtotal() * TAX_RATE);
      },

      getGrandTotal: () => {
        return get().getSubtotal() + get().getTax();
      },
    }),
    {
      name: "utility-hub-cart-storage",
      onRehydrateStorage: () => (state) => {
        // Automatically check and clear stale carts upon rehydration
        if (state && Date.now() - state.updatedAt > EXPIRY_MS) {
          state.clearCart();
        }
      },
    }
  )
);
