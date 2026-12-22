import type { Product, Tile } from "@/data/products";
import { ProductImage } from "@/components/product-image";

/** Stronger colours than the shop tiles, so reels feel like video and not like cards. */
const posterClass: Record<Tile, { base: string; glow: string }> = {
  mint: { base: "bg-[#0e8f98]", glow: "bg-[#2fb0b5]" },
  pink: { base: "bg-[#f59ab1]", glow: "bg-[#ffc0cf]" },
  butter: { base: "bg-[#ffc24d]", glow: "bg-[#ffdd94]" },
  sky: { base: "bg-[#8fa3f3]", glow: "bg-[#b9c6ff]" },
};

/** Animated stand-in for a reel, used while a product has no video. */
export function ReelPoster({
  product,
  pictureClassName = "top-[12%] h-[58%] w-[96%]",
  preload,
}: {
  product: Product;
  pictureClassName?: string;
  preload?: boolean;
}) {
  const colour = posterClass[product.tile];
  return (
    <div className={`absolute inset-0 overflow-hidden ${colour.base}`}>
      <div className={`absolute top-[6%] left-1/2 aspect-square w-[128%] -translate-x-1/2 rounded-full ${colour.glow}`} />
      <div className={`absolute left-1/2 -translate-x-1/2 ${pictureClassName}`}>
        <div className={`poster poster-${product.move} h-full w-full`}>
          <ProductImage product={product} alt="" sizes="(min-width: 768px) 300px, 50vw" preload={preload} />
        </div>
      </div>
    </div>
  );
}
