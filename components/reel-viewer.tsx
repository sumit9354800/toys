"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronDown, ChevronUp, ShoppingCart, X } from "lucide-react";
import type { Product } from "@/data/products";
import { formatPrice } from "@/lib/format";
import { productMessage, whatsappUrl } from "@/lib/whatsapp";
import { CartBadge, useCartLabel } from "@/components/cart-badge";
import { WhatsAppIcon } from "@/components/icons";
import { AddToCartButton } from "@/components/product-actions";
import { ReelPoster } from "@/components/reel-poster";

function ReelVideo({ src, playing, label }: { src: string; playing: boolean; label: string }) {
  const video = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    if (playing) video.current?.play().catch(() => {});
    else video.current?.pause();
  }, [playing]);
  return (
    <video ref={video} src={src} aria-label={label} muted loop playsInline controls preload="none" className="absolute inset-0 h-full w-full object-cover" />
  );
}

const roundButton = "press grid size-12 place-items-center rounded-full bg-navy text-white disabled:opacity-40";

/** Full-screen reels. Swipe up and down, use the arrow keys, or the buttons on desktop. */
export default function ReelViewer({
  products,
  startAt,
  onClose,
}: {
  products: Product[];
  startAt: number;
  onClose: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const scroller = useRef<HTMLUListElement>(null);
  const [current, setCurrent] = useState(startAt);
  const cartLabel = useCartLabel();

  useEffect(() => {
    const element = dialog.current;
    // Not closed on cleanup, for the reason given in search-dialog.tsx.
    if (!element?.open) element?.showModal();
    const list = scroller.current;
    list?.scrollTo({ top: list.clientHeight * startAt, behavior: "instant" });
  }, [startAt]);

  function goTo(index: number) {
    const list = scroller.current;
    if (!list || index < 0 || index >= products.length) return;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    list.scrollTo({ top: list.clientHeight * index, behavior: calm ? "instant" : "smooth" });
  }

  return (
    <dialog
      ref={dialog}
      aria-label="Reels"
      onClose={onClose}
      onKeyDown={(event) => {
        if (event.key === "ArrowDown") {
          event.preventDefault();
          goTo(current + 1);
        }
        if (event.key === "ArrowUp") {
          event.preventDefault();
          goTo(current - 1);
        }
      }}
      className="on-dark fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-hidden bg-navy"
    >
      <div className="relative mx-auto h-full w-full md:my-6 md:h-[calc(100dvh-48px)] md:max-w-[min(480px,calc((100dvh-48px)*0.6))]">
        <ul
          ref={scroller}
          onScroll={(event) => {
            const { scrollTop, clientHeight } = event.currentTarget;
            setCurrent(Math.round(scrollTop / clientHeight));
          }}
          className="no-scrollbar h-full snap-y snap-mandatory overflow-y-auto overscroll-contain md:rounded-panel"
        >
          {products.map((product, index) => (
            <li
              key={product.slug}
              data-fly-from=""
              inert={index !== current}
              className="relative h-full snap-start snap-always overflow-hidden"
            >
              {product.video ? (
                <ReelVideo src={product.video} playing={index === current} label={product.name} />
              ) : (
                <ReelPoster product={product} pictureClassName="top-[14%] h-[52%] w-[94%]" />
              )}
              <div className="absolute inset-x-3 bottom-[calc(12px+env(safe-area-inset-bottom))] rounded-card bg-white p-4 shadow-lift">
                <h2 className="font-sans text-[18px] leading-snug font-semibold">
                  <Link href={`/product/${product.slug}`} className="underline decoration-line decoration-2 underline-offset-4">
                    {product.name}
                  </Link>
                </h2>
                <p className="mt-0.5 text-[24px] leading-tight font-bold">{formatPrice(product.price)}</p>
                <div className="mt-3 flex gap-2">
                  <AddToCartButton slug={product.slug} className="flex-1" />
                  <a
                    href={whatsappUrl(productMessage({ product, colour: product.colours[0], quantity: 1 }))}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Order ${product.name} on WhatsApp`}
                    className="press grid size-13 shrink-0 place-items-center rounded-full border-2 border-teal text-teal"
                  >
                    <WhatsAppIcon size={24} />
                  </a>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <div className="absolute inset-x-3 top-[calc(12px+env(safe-area-inset-top))] flex justify-between">
          <button type="button" aria-label="Close reels" onClick={() => dialog.current?.close()} className={roundButton}>
            <X size={24} aria-hidden="true" />
          </button>
          <Link href="/cart" aria-label={cartLabel} data-cart-target="" className={`relative ${roundButton}`}>
            <ShoppingCart size={22} strokeWidth={2.2} aria-hidden="true" />
            <CartBadge className="-top-1 -right-1" />
          </Link>
        </div>

        <div className="absolute top-1/2 -right-18 hidden -translate-y-1/2 flex-col gap-3 md:flex">
          <button type="button" aria-label="Previous reel" disabled={current === 0} onClick={() => goTo(current - 1)} className={`${roundButton} bg-white! text-navy!`}>
            <ChevronUp size={26} aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Next reel"
            disabled={current === products.length - 1}
            onClick={() => goTo(current + 1)}
            className={`${roundButton} bg-white! text-navy!`}
          >
            <ChevronDown size={26} aria-hidden="true" />
          </button>
        </div>
      </div>
    </dialog>
  );
}
