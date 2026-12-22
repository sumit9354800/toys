"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import * as m from "motion/react-m";
import { Clapperboard, Heart, House, ShoppingBag, ShoppingCart } from "lucide-react";
import { CartBadge, useCartLabel } from "@/components/cart-badge";
import { hasPurchaseBar } from "@/lib/routes";

const tabs = [
  { href: "/", label: "Home", Icon: House },
  { href: "/shop", label: "Shop", Icon: ShoppingBag },
  { href: "/reels", label: "Reels", Icon: Clapperboard },
  { href: "/wishlist", label: "Wishlist", Icon: Heart },
  { href: "/cart", label: "Cart", Icon: ShoppingCart },
];

const spring = { type: "spring", stiffness: 400, damping: 32 } as const;

export function BottomNav() {
  const pathname = usePathname();
  const cartLabel = useCartLabel();
  if (hasPurchaseBar(pathname)) return null;

  return (
    <m.nav
      layoutRoot
      aria-label="Main"
      className="on-dark fixed inset-x-0 bottom-[calc(16px+env(safe-area-inset-bottom))] z-40 mx-auto w-[min(calc(100vw-20px),348px)] rounded-full bg-navy p-1.5 shadow-bar md:hidden"
    >
      <ul className="flex items-center justify-between">
        {tabs.map(({ href, label, Icon }) => {
          const active = pathname === href;
          const isCart = href === "/cart";
          return (
            <m.li key={href} layout="position" transition={spring}>
              <Link
                href={href}
                aria-label={isCart ? cartLabel : label}
                aria-current={active ? "page" : undefined}
                className={`relative flex h-12 min-w-11 items-center justify-center rounded-full xs:min-w-12 ${active ? "px-4 text-navy" : "text-white"}`}
              >
                {active && (
                  <m.span
                    layoutId="nav-highlight"
                    transition={spring}
                    style={{ borderRadius: 999 }}
                    className="absolute inset-0 bg-highlight"
                  />
                )}
                <span className="relative" data-cart-target={isCart ? "" : undefined}>
                  <Icon size={22} strokeWidth={2.2} aria-hidden="true" />
                  {isCart && <CartBadge className="-top-2.5 -right-3" />}
                </span>
                {active && (
                  // The label takes its final width at once and is uncovered from
                  // the left, so it appears to widen without moving the layout.
                  <m.span
                    initial={{ opacity: 0, clipPath: "inset(0 100% 0 0)" }}
                    animate={{ opacity: 1, clipPath: "inset(0 0% 0 0)" }}
                    transition={spring}
                    className="relative pl-2 text-[15px] leading-none font-semibold whitespace-nowrap"
                  >
                    {label}
                  </m.span>
                )}
              </Link>
            </m.li>
          );
        })}
      </ul>
    </m.nav>
  );
}
