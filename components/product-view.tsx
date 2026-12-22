"use client";

import { useRef, useState } from "react";
import { MessageCircle, PackageCheck, Truck } from "lucide-react";
import type { Product } from "@/data/products";
import { site } from "@/data/site";
import { formatAge, formatPrice } from "@/lib/format";
import { productMessage, whatsappUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/icons";
import { AddToCartButton, QuantityStepper, WishlistButton } from "@/components/product-actions";
import { ProductTile } from "@/components/product-image";
import { ShareButton } from "@/components/share-button";

/** What really happens after ordering. No delivery or safety claims until the shop confirms them. */
const promises = [
  { Icon: MessageCircle, title: "Order on WhatsApp", text: "Talk to the shop directly, no app or login." },
  { Icon: PackageCheck, title: "Stock checked first", text: "The shop confirms your toy and colour are available." },
  { Icon: Truck, title: site.deliveryPromise || "Delivery details before you pay", text: "Final price and delivery are agreed in the chat." },
];

type Slide = { id: string; label: string; src: string; closeUp?: boolean };

function buildSlides(product: Product): Slide[] {
  return [
    ...product.images.map((src, index) => ({ id: src, label: `Photo ${index + 1}`, src })),
    ...product.images.slice(0, 1).map((src) => ({ id: "close-up", label: "Close-up", src, closeUp: true })),
  ];
}

export function ProductView({ product, children }: { product: Product; children: React.ReactNode }) {
  const [colour, setColour] = useState(product.colours[0]);
  const [quantity, setQuantity] = useState(1);
  const [current, setCurrent] = useState(0);
  const strip = useRef<HTMLUListElement>(null);

  const slides = buildSlides(product);
  const orderUrl = whatsappUrl(productMessage({ product, colour, quantity }));

  function show(index: number) {
    const list = strip.current;
    list?.scrollTo({ left: list.clientWidth * index, behavior: "smooth" });
  }

  function onScroll(event: React.UIEvent<HTMLUListElement>) {
    const { scrollLeft, clientWidth } = event.currentTarget;
    setCurrent(Math.round(scrollLeft / clientWidth));
  }

  const buttons = (
    <>
      <AddToCartButton slug={product.slug} colour={colour.id} quantity={quantity} className="flex-1" />
      <a
        href={orderUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="press flex min-h-13 flex-[1.25] items-center justify-center gap-2 rounded-full border-2 border-teal bg-white px-3 text-center leading-tight font-semibold text-teal hover:bg-mint hover:text-teal-dark"
      >
        <WhatsAppIcon size={22} className="shrink-0 max-[350px]:hidden" />
        Order on WhatsApp
      </a>
    </>
  );

  return (
    <div data-fly-from="" className="md:wrap md:grid md:grid-cols-[1.18fr_1fr] md:gap-10 md:pt-8 lg:gap-16">
      <div className="min-w-0 md:sticky md:top-28 md:self-start">
        <div className="relative">
          <ul
            ref={strip}
            onScroll={onScroll}
            tabIndex={0}
            aria-label={`Pictures of ${product.name}`}
            className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto focus-visible:-outline-offset-4 md:rounded-panel"
          >
            {slides.map((slide, index) => (
              <li key={slide.id} className="w-full shrink-0 snap-center snap-always">
                <ProductTile
                  product={product}
                  src={slide.src}
                  alt={slide.closeUp ? `Close-up of ${product.name}` : undefined}
                  preload={index === 0}
                  sizes={slide.closeUp ? "(min-width: 768px) 1200px, 200vw" : "(min-width: 768px) 640px, 100vw"}
                  className="aspect-square md:aspect-[1/1.02]"
                  zoom={slide.closeUp ? product.focus : undefined}
                />
              </li>
            ))}
          </ul>
          <WishlistButton slug={product.slug} className="absolute top-4 right-4" />
        </div>
        {slides.length > 1 && (
          <div className="flex justify-center gap-2.5 px-4 pt-3 md:justify-start md:px-0 md:pt-4">
            {slides.map((slide, index) => (
              <button
                key={slide.id}
                type="button"
                aria-label={`Show picture: ${slide.label}`}
                aria-current={index === current ? "true" : undefined}
                onClick={() => show(index)}
                className="press size-16 overflow-hidden rounded-[14px] border-2 border-transparent aria-[current]:border-navy md:size-20"
              >
                <ProductTile
                  product={product}
                  src={slide.src}
                  alt=""
                  sizes="80px"
                  className="h-full w-full"
                  zoom={slide.closeUp ? product.focus : undefined}
                />
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="px-4 pt-5 md:px-0 md:pt-0">
        {product.badge && (
          <p className="mb-3 inline-block rounded-full bg-highlight px-3 py-1.5 text-[14px] leading-none font-semibold">{product.badge}</p>
        )}
        <h1 className="section-title">{product.name}</h1>
        <p className="mt-3 text-[36px] leading-none font-bold md:text-[46px]">{formatPrice(product.price)}</p>
        <p className="mt-3">For ages {formatAge(product.ageMin, product.ageMax)}</p>
        {site.customerRating && (
          <p className="mt-1">
            Rated {site.customerRating.score} out of 5 by {site.customerRating.count} customers on {site.customerRating.source}
          </p>
        )}

        {product.colours.length > 1 && (
          <fieldset className="mt-5">
            <legend className="font-semibold">Colour: {colour.name}</legend>
            <div className="mt-2 flex gap-2">
              {product.colours.map((option) => (
                <label
                  key={option.id}
                  className="relative grid size-12 place-items-center rounded-full border-2 border-transparent has-checked:border-navy has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-navy"
                >
                  <input
                    type="radio"
                    name="colour"
                    value={option.id}
                    aria-label={option.name}
                    checked={option.id === colour.id}
                    onChange={() => setColour(option)}
                    className="absolute inset-0 cursor-pointer appearance-none rounded-full outline-none"
                  />
                  <span className="pointer-events-none size-9 rounded-full border border-navy/20" style={{ background: option.hex }} />
                </label>
              ))}
            </div>
            {product.photoNote && <p className="mt-2 text-[15px] text-muted">{product.photoNote}</p>}
          </fieldset>
        )}

        <div className="mt-5 flex items-center gap-4">
          <span className="font-semibold" aria-hidden="true">
            Quantity
          </span>
          <QuantityStepper value={quantity} onChange={setQuantity} label={product.name} />
        </div>

        <div className="mt-6 hidden gap-3 md:flex">{buttons}</div>
        <div className="mt-4">
          <ShareButton title={`${product.name}, ${formatPrice(product.price)}`} />
        </div>
        <ul className="mt-3 grid gap-3.5 rounded-card bg-white p-4 md:mt-4 md:p-5">
          {promises.map(({ Icon, title, text }) => (
            <li key={title} className="flex items-center gap-3.5">
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-mint text-teal-dark">
                <Icon size={21} strokeWidth={2.2} aria-hidden="true" />
              </span>
              <p className="leading-snug">
                <span className="block font-semibold">{title}</span>
                <span className="block text-[15px] text-muted">{text}</span>
              </p>
            </li>
          ))}
        </ul>

        {children}
      </div>

      {/* Sticky purchase bar, replaces the bottom navigation on mobile */}
      <div className="fixed inset-x-0 bottom-0 z-40 flex gap-2.5 border-t border-line bg-white px-3 pt-3 pb-[calc(12px+env(safe-area-inset-bottom))] shadow-bar md:hidden">
        {buttons}
      </div>
    </div>
  );
}
