"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ArrowLeft, Heart, ShoppingCart } from "lucide-react";
import { site } from "@/data/site";
import { CartBadge, useCartLabel } from "@/components/cart-badge";
import { LogoWide } from "@/components/logo";
import { SearchDialog } from "@/components/search-dialog";
import { hasPurchaseBar } from "@/lib/routes";

const links = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/reels", label: "Reels" },
  { href: "/#gift-finder", label: "Gift Finder", largeOnly: true },
  { href: "/contact", label: "Contact", largeOnly: true },
];

const iconButton = "press relative grid size-11 place-items-center rounded-full text-teal-dark hover:bg-navy/8";

function subscribeToScroll(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}

/** True once the page has moved away from the top. */
function useScrolled() {
  return useSyncExternalStore(
    subscribeToScroll,
    () => window.scrollY > 60,
    () => false,
  );
}

function backTarget(pathname: string) {
  if (pathname === "/checkout") return { href: "/cart", title: "Checkout" };
  if (pathname === "/cart") return { href: "/shop", title: "Your cart" };
  return { href: "/shop", title: "" };
}

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const cartLabel = useCartLabel();
  // True after the first move between pages, so Back never leaves the site.
  const landing = useRef(pathname);
  const hasMoved = useRef(false);
  useEffect(() => {
    if (pathname !== landing.current) hasMoved.current = true;
  }, [pathname]);

  const scrolled = useScrolled();
  // On the homepage the header starts as part of the yellow hero.
  const onHero = pathname === "/" && !scrolled;

  const purchase = hasPurchaseBar(pathname);
  const back = backTarget(pathname);

  const cartLink = (
    <Link
      href="/cart"
      aria-label={cartLabel}
      aria-current={pathname === "/cart" ? "page" : undefined}
      data-cart-target=""
      className={iconButton}
    >
      <ShoppingCart size={23} strokeWidth={2.2} aria-hidden="true" />
      <CartBadge className="top-0 right-0" />
    </Link>
  );

  return (
    <>
      {pathname === "/" && site.offerStrip && (
        <aside aria-label="Shop notice" className="bg-navy px-4 py-1.5 text-center text-[15px] leading-snug font-semibold text-white">
          {site.offerStrip}
        </aside>
      )}
      <header className={`sticky top-0 z-30 transition-colors duration-200 ${onHero ? "bg-highlight" : "bg-cream shadow-header"}`}>
        {/* Mobile: back button on product, cart and checkout */}
        {purchase && (
          <div className="flex h-15 items-center gap-1 px-2 md:hidden">
            <Link
              href={back.href}
              onClick={(event) => {
                // Go back within the site when possible; otherwise follow the link.
                if (hasMoved.current) {
                  event.preventDefault();
                  router.back();
                }
              }}
              className="press flex h-11 items-center gap-1.5 rounded-full pr-4 pl-2.5 font-semibold text-teal"
            >
              <ArrowLeft size={23} strokeWidth={2.2} aria-hidden="true" />
              Back
            </Link>
            {back.title && (
              <p className="flex-1 pr-20 text-center font-display text-[19px] leading-none font-bold" aria-hidden="true">
                {back.title}
              </p>
            )}
            {!back.title && <div className="ml-auto">{cartLink}</div>}
          </div>
        )}

        {/* Mobile: logo and search */}
        {!purchase && (
          <div className="flex h-17 items-center gap-3 px-4 md:hidden">
<Link href="/" aria-label={`${site.name}, home`} className="shrink-0 rounded-lg">
              <LogoWide className="h-13" />
            </Link>
            {pathname !== "/shop" && <SearchDialog className="min-w-0 flex-1" />}
          </div>
        )}

        {/* Desktop */}
        <div className="wrap hidden h-22 items-center gap-5 md:flex lg:gap-8">
          <Link href="/" aria-label={`${site.name}, home`} className="shrink-0 rounded-lg">
            <LogoWide className="h-17" />
          </Link>
          <nav aria-label="Main" className="flex gap-1">
            {links.map(({ href, label, largeOnly }) => {
              const active = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={`${largeOnly ? "hidden lg:flex" : "flex"} h-11 items-center rounded-full px-4 font-semibold whitespace-nowrap ${active ? (onHero ? "bg-white" : "bg-highlight") : "hover:bg-navy/8"}`}
                >
                  {label}
                </Link>
              );
            })}
          </nav>
          <div className="ml-auto w-full max-w-72">{pathname !== "/shop" && <SearchDialog className="w-full" />}</div>
          <div className="flex gap-1">
            <Link
              href="/wishlist"
              aria-label="Wishlist"
              aria-current={pathname === "/wishlist" ? "page" : undefined}
              className={iconButton}
            >
              <Heart size={23} strokeWidth={2.2} aria-hidden="true" />
            </Link>
            {cartLink}
          </div>
        </div>
      </header>
    </>
  );
}
