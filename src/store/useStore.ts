import { create } from 'zustand';

interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  ecoScore: number;
}

interface CartStore {
  items: CartItem[];
  isDrawerOpen: boolean;
  greenShipping: boolean;
  addItem: (item: CartItem) => void;
  removeItem: (id: string) => void;
  toggleDrawer: () => void;
  toggleGreenShipping: () => void;
}

export const useCartStore = create<CartStore>((set) => ({
  items: [],
  isDrawerOpen: false,
  greenShipping: true, // Default to green shipping
  addItem: (item) =>
    set((state) => {
      const existing = state.items.find((i) => i.id === item.id);
      if (existing) {
        return {
          items: state.items.map((i) =>
            i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
          ),
        };
      }
      return { items: [...state.items, { ...item, quantity: 1 }], isDrawerOpen: true };
    }),
  removeItem: (id) =>
    set((state) => ({ items: state.items.filter((i) => i.id !== id) })),
  toggleDrawer: () => set((state) => ({ isDrawerOpen: !state.isDrawerOpen })),
  toggleGreenShipping: () => set((state) => ({ greenShipping: !state.greenShipping })),
}));
