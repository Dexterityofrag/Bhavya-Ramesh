import { create } from "zustand";

export type CartLine = {
  id: string;
  title: string;
  variant: "silver" | "gold";
  price: string;
  image: string;
};

type StoreState = {
  // featured product silver/gold toggle
  isGold: boolean;
  toggleGold: () => void;
  setGold: (v: boolean) => void;

  // minimal cart
  cart: CartLine[];
  cartOpen: boolean;
  addToCart: (line: CartLine) => void;
  removeFromCart: (id: string, variant: CartLine["variant"]) => void;
  setCartOpen: (v: boolean) => void;
};

export const useStore = create<StoreState>((set) => ({
  isGold: false,
  toggleGold: () => set((s) => ({ isGold: !s.isGold })),
  setGold: (v) => set({ isGold: v }),

  cart: [],
  cartOpen: false,
  addToCart: (line) => set((s) => ({ cart: [...s.cart, line] })),
  removeFromCart: (id, variant) =>
    set((s) => ({ cart: s.cart.filter((l) => !(l.id === id && l.variant === variant)) })),
  setCartOpen: (v) => set({ cartOpen: v }),
}));
