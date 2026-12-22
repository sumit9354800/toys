"use client";

import { useSyncExternalStore } from "react";
import { create } from "zustand";
import { persist } from "zustand/middleware";

export const MAX_QUANTITY = 10;

export type CartItem = { slug: string; colour: string; quantity: number };

type ShopState = {
  cart: CartItem[];
  wishlist: string[];
  addToCart: (slug: string, colour: string, quantity?: number) => void;
  setQuantity: (slug: string, colour: string, quantity: number) => void;
  removeFromCart: (slug: string, colour: string) => void;
  clearCart: () => void;
  toggleWishlist: (slug: string) => void;
};

const same = (item: CartItem, slug: string, colour: string) => item.slug === slug && item.colour === colour;
const clamp = (quantity: number) => Math.min(MAX_QUANTITY, Math.max(1, quantity));

export const useShop = create<ShopState>()(
  persist(
    (set) => ({
      cart: [],
      wishlist: [],
      addToCart: (slug, colour, quantity = 1) =>
        set(({ cart }) => ({
          cart: cart.some((item) => same(item, slug, colour))
            ? cart.map((item) =>
                same(item, slug, colour) ? { ...item, quantity: clamp(item.quantity + quantity) } : item,
              )
            : [...cart, { slug, colour, quantity: clamp(quantity) }],
        })),
      setQuantity: (slug, colour, quantity) =>
        set(({ cart }) => ({
          cart: cart.map((item) => (same(item, slug, colour) ? { ...item, quantity: clamp(quantity) } : item)),
        })),
      removeFromCart: (slug, colour) =>
        set(({ cart }) => ({ cart: cart.filter((item) => !same(item, slug, colour)) })),
      clearCart: () => set({ cart: [] }),
      toggleWishlist: (slug) =>
        set(({ wishlist }) => ({
          wishlist: wishlist.includes(slug) ? wishlist.filter((item) => item !== slug) : [slug, ...wishlist],
        })),
    }),
    {
      name: "toy-land-delhi",
      version: 1,
      partialize: ({ cart, wishlist }) => ({ cart, wishlist }),
    },
  ),
);

/** Not saved: screen reader messages, a counter that bounces the cart badge, and the last toy added. */
export const useFeedback = create<{
  message: string;
  bounce: number;
  added: { slug: string } | null;
}>()(() => ({ message: "", bounce: 0, added: null }));

export function announce(message: string) {
  // A trailing space makes a repeated message count as a change, so it is read again.
  useFeedback.setState((state) => ({ message: state.message === message ? `${message} ` : message }));
}

const subscribeToNothing = () => () => {};

/** False on the server and during hydration, then true. Saved data is safe to show once true. */
export function useHydrated() {
  return useSyncExternalStore(
    subscribeToNothing,
    () => true,
    () => false,
  );
}
