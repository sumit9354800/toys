"use client";

import { pickProducts } from "@/data/products";
import { useHydrated, useShop } from "@/lib/store";
import { EmptyState } from "@/components/empty-state";
import { ProductGrid } from "@/components/product-card";

export function WishlistView() {
  const wishlist = useShop((state) => state.wishlist);
  const hydrated = useHydrated();
  if (!hydrated) return <div className="min-h-[60vh]" />;
  const saved = pickProducts(wishlist);
  if (saved.length === 0) {
    return (
      <EmptyState
        picture="koool-kids-sling-bag"
        title="Nothing saved yet"
        text="Tap the heart on any toy to keep it here for later."
      />
    );
  }
  return <ProductGrid products={saved} headingLevel="h2" preloadFirst={2} />;
}
