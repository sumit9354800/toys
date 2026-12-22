import Image from "next/image";
import { ToyBrick } from "lucide-react";
import type { Product, Tile } from "@/data/products";

export const tileClass: Record<Tile, string> = {
  mint: "bg-mint",
  pink: "bg-pink",
  butter: "bg-butter",
  sky: "bg-sky",
};

type ProductImageProps = {
  product: Product;
  /** A specific photo from product.images. The first is used otherwise. */
  src?: string;
  alt?: string;
  sizes?: string;
  preload?: boolean;
  className?: string;
};

export function ProductImage({ product, src, alt, sizes, preload, className = "" }: ProductImageProps) {
  const source = src ?? product.images[0];
  if (!source) {
    // Only for a new product that has no photo yet.
    return (
      <span data-product-picture="" className="grid h-full w-full place-items-center text-navy/40">
        <ToyBrick aria-label={alt ?? product.name} className="size-1/3" strokeWidth={1.4} />
      </span>
    );
  }
  return (
    <Image
      src={source}
      alt={alt ?? product.name}
      width={1200}
      height={1200}
      sizes={sizes ?? "(min-width: 1280px) 250px, (min-width: 768px) 25vw, 37vw"}
      preload={preload}
      data-product-picture=""
      className={`h-full w-full object-contain ${className}`}
    />
  );
}

/** Pastel stage for a cut-out photo. */
export function ProductTile({
  product,
  className = "",
  imageClassName = "p-[9%]",
  zoom,
  ...image
}: ProductImageProps & {
  imageClassName?: string;
  /** Point to zoom into, in percent, for a close-up. */
  zoom?: [number, number];
}) {
  return (
    <div className={`relative overflow-hidden ${tileClass[product.tile]} ${className}`}>
      <div
        className={`absolute inset-0 ${imageClassName}`}
        style={zoom && { transform: "scale(2)", transformOrigin: `${zoom[0]}% ${zoom[1]}%` }}
      >
        <ProductImage product={product} {...image} />
      </div>
    </div>
  );
}
