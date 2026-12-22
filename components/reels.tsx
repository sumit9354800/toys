"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { Play } from "lucide-react";
import type { Product } from "@/data/products";
import { formatPrice } from "@/lib/format";
import { QuickAdd } from "@/components/product-actions";
import { ReelPoster } from "@/components/reel-poster";

const ReelViewer = dynamic(() => import("@/components/reel-viewer"), { ssr: false });

/** 9:16 reels. `row` scrolls sideways, `grid` fills the /reels page. */
export function Reels({
  products,
  layout,
  headingLevel: Heading = "h3",
}: {
  products: Product[];
  layout: "row" | "grid";
  headingLevel?: "h2" | "h3";
}) {
  const [openAt, setOpenAt] = useState<number | null>(null);
  return (
    <>
      <ul
        className={
          layout === "row"
            ? "no-scrollbar flex snap-x scroll-px-4 gap-3 overflow-x-auto px-4 py-1 md:scroll-px-[max(32px,calc((100vw-1272px)/2))] md:gap-5 md:px-[max(32px,calc((100vw-1272px)/2))]"
            : "grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-6 xl:grid-cols-4"
        }
      >
        {products.map((product, index) => (
          <li
            key={product.slug}
            data-fly-from=""
            className={`press relative aspect-[9/16] overflow-hidden rounded-card ${layout === "row" ? "w-[62%] max-w-[270px] shrink-0 snap-start" : ""}`}
          >
            <ReelPoster product={product} preload={layout === "grid" && index < 2} />
            <span className="absolute top-3 left-3 grid size-10 place-items-center rounded-full bg-white text-navy">
              <Play size={17} fill="currentColor" aria-hidden="true" className="translate-x-px" />
            </span>
            <div className="absolute inset-x-2 bottom-2 flex items-end justify-between gap-2 rounded-[18px] bg-white p-3 text-navy">
              <div className="min-w-0">
                <Heading className="font-sans text-[16px] leading-tight font-semibold">
                  <button
                    type="button"
                    aria-haspopup="dialog"
                    onClick={() => setOpenAt(index)}
                    className="rounded-sm text-left after:absolute after:-inset-x-2 after:-top-[400px] after:-bottom-2"
                  >
                    <span className="sr-only">Watch: </span>
                    {product.name}
                  </button>
                </Heading>
                <p className="price mt-1">{formatPrice(product.price)}</p>
              </div>
              <QuickAdd slug={product.slug} />
            </div>
          </li>
        ))}
      </ul>
      {openAt !== null && <ReelViewer products={products} startAt={openAt} onClose={() => setOpenAt(null)} />}
    </>
  );
}
