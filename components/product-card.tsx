import { Suspense } from "react";
import Link from "next/link";
import type { Product } from "@/data/products";
import { formatPrice } from "@/lib/format";
import { ProductTile } from "@/components/product-image";
import { QuickAdd, WishlistButton } from "@/components/product-actions";

export function ProductCard({
  product,
  preload,
  headingLevel: Heading = "h3",
}: {
  product: Product;
  preload?: boolean;
  headingLevel?: "h2" | "h3";
}) {
  return (
    <article data-fly-from="" className="group relative flex h-full flex-col">
      <ProductTile
        product={product}
        preload={preload}
        className="aspect-square rounded-card"
        imageClassName="p-[9%] transition-transform duration-300 ease-out group-active:scale-[0.97] [@media(hover:hover)]:group-hover:scale-[1.06]"
      />
      <WishlistButton slug={product.slug} className="absolute top-1.5 right-1.5 md:top-2.5 md:right-2.5" />
      <div className="flex flex-1 flex-col px-1 pt-3">
        <Heading className="product-name font-sans">
          {/* The link covers the whole card. Buttons sit above it. */}
          <Link href={`/product/${product.slug}`} className="rounded-sm after:absolute after:inset-0 after:rounded-card">
            {product.name}
          </Link>
        </Heading>
        <div className="mt-auto flex items-center justify-between gap-2 pt-1">
          <p className="price">{formatPrice(product.price)}</p>
          <QuickAdd slug={product.slug} />
        </div>
      </div>
    </article>
  );
}

export function ProductGrid({
  products,
  headingLevel,
  preloadFirst = 0,
}: {
  products: Product[];
  headingLevel?: "h2" | "h3";
  /** How many photos are visible straight away and should load first. */
  preloadFirst?: number;
}) {
  return (
    <ul className="grid grid-cols-2 gap-x-3 gap-y-7 md:grid-cols-3 md:gap-x-6 md:gap-y-10 xl:grid-cols-4">
      {products.map((product, index) => (
        <li key={product.slug} className="min-w-0">
          <Suspense>
            <ProductCard product={product} headingLevel={headingLevel} preload={index < preloadFirst} />
          </Suspense>
        </li>
      ))}
    </ul>
  );
}
