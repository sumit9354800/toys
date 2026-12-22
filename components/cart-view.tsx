"use client";

import Link from "next/link";
import { Trash2 } from "lucide-react";
import { relatedProducts } from "@/data/products";
import { useCart } from "@/lib/cart";
import { formatPrice } from "@/lib/format";
import { announce, useHydrated, useShop } from "@/lib/store";
import { CheckoutSteps } from "@/components/checkout-steps";
import { EmptyState } from "@/components/empty-state";
import { QuantityStepper } from "@/components/product-actions";
import { ProductGrid } from "@/components/product-card";
import { ProductTile } from "@/components/product-image";
import { PurchaseBar, purchaseButton } from "@/components/purchase-bar";

export function CartView() {
  const { lines, count, total } = useCart();
  const hydrated = useHydrated();
  const setQuantity = useShop((state) => state.setQuantity);
  const removeFromCart = useShop((state) => state.removeFromCart);

  if (!hydrated) return <div className="min-h-[60vh]" />;
  if (lines.length === 0) {
    return (
      <EmptyState
        picture="koool-16-inch-trolley"
        title="Cart abhi khaali hai"
        text="Add a toy and it will wait here, even if you close the page."
      />
    );
  }

  const inCart = new Set(lines.map((line) => line.product.slug));
  const suggestions = relatedProducts(lines[0].product, 8)
    .filter((product) => !inCart.has(product.slug))
    .slice(0, 4);

  return (
    <>
      <CheckoutSteps current={0} />
      <div className="grid gap-6 md:grid-cols-[1fr_300px] md:items-start md:gap-10 lg:grid-cols-[1fr_360px]">
        <ul className="space-y-3 md:space-y-4">
          {lines.map(({ product, colour, quantity }) => (
            <li key={`${product.slug}-${colour.id}`} className="flex gap-3 rounded-card bg-white p-2 shadow-card md:gap-5">
              <Link href={`/product/${product.slug}`} tabIndex={-1} aria-hidden="true" className="shrink-0">
                <ProductTile product={product} alt="" sizes="150px" className="size-26 rounded-[16px] md:size-36" />
              </Link>
              <div className="flex min-w-0 flex-1 flex-col py-1 pr-1 md:py-2 md:pr-3">
                <h2 className="product-name font-sans">
                  <Link href={`/product/${product.slug}`} className="underline-offset-4 hover:underline">
                    {product.name}
                  </Link>
                </h2>
                {product.colours.length > 1 && <p className="text-[15px] text-muted">{colour.name}</p>}
                <p className="price mt-1">{formatPrice(product.price * quantity)}</p>
                <div className="mt-auto flex items-center justify-between gap-1 pt-2">
                  <QuantityStepper
                    value={quantity}
                    label={product.name}
                    onChange={(value) => setQuantity(product.slug, colour.id, value)}
                  />
                  <button
                    type="button"
                    aria-label={`Remove ${product.name}`}
                    onClick={() => {
                      removeFromCart(product.slug, colour.id);
                      announce(`${product.name} removed from cart`);
                    }}
                    className="press grid size-11 shrink-0 place-items-center rounded-full text-teal hover:bg-mint"
                  >
                    <Trash2 size={20} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <section aria-labelledby="summary-title" className="rounded-card bg-white p-5 shadow-card md:sticky md:top-28 md:p-6">
          <h2 id="summary-title" className="text-[22px] leading-tight">
            Summary
          </h2>
          <dl className="mt-3 space-y-1.5">
            <div className="flex justify-between gap-4">
              <dt>
                {count} {count === 1 ? "item" : "items"}
              </dt>
              <dd className="font-semibold">{formatPrice(total)}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt>Delivery</dt>
              <dd>Shop will confirm</dd>
            </div>
          </dl>
          <Link href="/checkout" className={`${purchaseButton} mt-5 max-md:hidden`}>
            Checkout
          </Link>
          <Link
            href="/shop"
            className="mt-2 inline-flex min-h-11 items-center rounded font-semibold text-teal underline underline-offset-4 md:flex md:justify-center"
          >
            Add more toys
          </Link>
        </section>

        <PurchaseBar total={total}>
          <Link href="/checkout" className={`${purchaseButton} flex-1`}>
            Checkout
          </Link>
        </PurchaseBar>
      </div>
      <section aria-labelledby="more-title" className="pt-12 md:pt-24">
        <h2 id="more-title" className="section-title mb-5 md:mb-9">
          Saath mein ye bhi?
        </h2>
        <ProductGrid products={suggestions} />
      </section>
    </>
  );
}
