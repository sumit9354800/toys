"use client";

import * as m from "motion/react-m";
import { useCart } from "@/lib/cart";
import { useFeedback, useHydrated } from "@/lib/store";

/** Live item count. Bounces each time a toy lands in the cart. */
export function CartBadge({ className = "" }: { className?: string }) {
  const { count } = useCart();
  const bounce = useFeedback((state) => state.bounce);
  const hydrated = useHydrated();
  if (!hydrated || count === 0) return null;
  return (
    <m.span
      key={bounce}
      initial={bounce > 0 ? { scale: 0.4, y: -7 } : false}
      animate={{ scale: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 520, damping: 11 }}
      aria-hidden="true"
      className={`pointer-events-none absolute grid h-5 min-w-5 place-items-center rounded-full bg-highlight px-1 text-[13px] leading-none font-bold text-navy tabular-nums ${className}`}
    >
      {count}
    </m.span>
  );
}

export function useCartLabel() {
  const { count } = useCart();
  const hydrated = useHydrated();
  return hydrated && count > 0 ? `Cart, ${count} ${count === 1 ? "item" : "items"}` : "Cart";
}
