"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Heart, Minus, Plus } from "lucide-react";
import { getProduct } from "@/data/products";
import { flyToCart } from "@/lib/fly-to-cart";
import { announce, MAX_QUANTITY, useFeedback, useHydrated, useShop } from "@/lib/store";

/** Adds to the cart, sends the picture flying and reports "added" for a moment. */
function useAddToCart() {
  const [added, setAdded] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  function add(button: HTMLElement, slug: string, colour?: string, quantity = 1) {
    const product = getProduct(slug);
    if (!product) return;
    useShop.getState().addToCart(slug, colour ?? product.colours[0].id, quantity);
    flyToCart(button);
    announce(`${product.name} added to cart`);
    useFeedback.setState({ added: { slug } });
    setAdded(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setAdded(false), 1600);
  }

  return { added, add };
}

export function QuickAdd({ slug }: { slug: string }) {
  const { added, add } = useAddToCart();
  const Icon = added ? Check : Plus;
  const name = getProduct(slug)?.name;
  return (
    <button
      type="button"
      aria-label={`Add to Cart: ${name}`}
      onClick={(event) => add(event.currentTarget, slug)}
      className="press relative z-10 grid size-11 shrink-0 place-items-center rounded-full bg-action text-white hover:bg-action-dark"
    >
      <Icon size={22} strokeWidth={2.5} aria-hidden="true" />
    </button>
  );
}

export function AddToCartButton({
  slug,
  colour,
  quantity,
  className = "",
}: {
  slug: string;
  colour?: string;
  quantity?: number;
  className?: string;
}) {
  const { added, add } = useAddToCart();
  return (
    <button
      type="button"
      onClick={(event) => add(event.currentTarget, slug, colour, quantity)}
      className={`press flex min-h-13 items-center justify-center gap-2 rounded-full bg-action px-5 font-semibold whitespace-nowrap text-white hover:bg-action-dark ${className}`}
    >
      {added ? <Check size={20} strokeWidth={2.5} aria-hidden="true" /> : null}
      {added ? "Added" : "Add to Cart"}
    </button>
  );
}

export function WishlistButton({ slug, className = "" }: { slug: string; className?: string }) {
  const hydrated = useHydrated();
  const saved = useShop((state) => state.wishlist.includes(slug)) && hydrated;
  const name = getProduct(slug)?.name;
  return (
    <button
      type="button"
      aria-label={`Save to wishlist: ${name}`}
      aria-pressed={saved}
      onClick={() => {
        useShop.getState().toggleWishlist(slug);
        announce(saved ? `${name} removed from wishlist` : `${name} saved to wishlist`);
      }}
      className={`press z-10 grid size-11 place-items-center rounded-full bg-white text-teal ${className}`}
    >
      <Heart size={21} strokeWidth={2.2} fill={saved ? "currentColor" : "none"} aria-hidden="true" />
    </button>
  );
}

export function QuantityStepper({
  value,
  onChange,
  label,
}: {
  value: number;
  onChange: (value: number) => void;
  label: string;
}) {
  const button =
    "press grid size-11 place-items-center rounded-full text-navy hover:bg-cream disabled:text-navy/30 disabled:hover:bg-transparent";
  return (
    <div role="group" aria-label={`Quantity: ${label}`} className="inline-flex items-center rounded-full border border-line bg-white">
      <button type="button" aria-label="One less" disabled={value <= 1} onClick={() => onChange(value - 1)} className={button}>
        <Minus size={18} strokeWidth={2.5} aria-hidden="true" />
      </button>
      <span aria-live="polite" className="w-7 text-center font-semibold tabular-nums">
        {value}
      </span>
      <button
        type="button"
        aria-label="One more"
        disabled={value >= MAX_QUANTITY}
        onClick={() => onChange(value + 1)}
        className={button}
      >
        <Plus size={18} strokeWidth={2.5} aria-hidden="true" />
      </button>
    </div>
  );
}
