"use client";

import { useMemo } from "react";
import { getProduct, type Colour, type Product } from "@/data/products";
import { useShop } from "@/lib/store";

export type CartLine = { product: Product; colour: Colour; quantity: number };

/** Cart items joined with product data. Items no longer in the catalogue are skipped. */
export function useCart() {
  const cart = useShop((state) => state.cart);
  return useMemo(() => {
    const lines: CartLine[] = cart.flatMap((item) => {
      const product = getProduct(item.slug);
      if (!product) return [];
      const colour = product.colours.find((option) => option.id === item.colour) ?? product.colours[0];
      return [{ product, colour, quantity: item.quantity }];
    });
    return {
      lines,
      count: lines.reduce((sum, line) => sum + line.quantity, 0),
      total: lines.reduce((sum, line) => sum + line.quantity * line.product.price, 0),
    };
  }, [cart]);
}
