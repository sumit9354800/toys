"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import { getProduct } from "@/data/products";
import { useFeedback } from "@/lib/store";
import { ProductTile } from "@/components/product-image";

const hide = () => useFeedback.setState({ added: null });

/** Small confirmation under the header with the next step: the cart. */
export function AddedNotice() {
  const added = useFeedback((state) => state.added);
  const pathname = usePathname();
  const product = added ? getProduct(added.slug) : undefined;

  useEffect(() => {
    if (!added) return;
    const timer = setTimeout(hide, 4500);
    return () => clearTimeout(timer);
  }, [added]);

  useEffect(() => hide, [pathname]);

  if (!product) return null;
  return (
    <div className="notice-in fixed inset-x-3 top-[calc(76px+env(safe-area-inset-top))] z-50 mx-auto flex max-w-[420px] items-center gap-3 rounded-[20px] bg-white p-2 shadow-lift md:right-8 md:left-auto md:mx-0 md:top-25 md:w-[420px]">
      <ProductTile product={product} alt="" sizes="60px" className="size-14 shrink-0 rounded-[13px]" imageClassName="p-[6%]" />
      <p className="min-w-0 flex-1 leading-tight">
        <span className="block text-[15px]">Added to cart</span>
        <span className="block truncate font-semibold">{product.name}</span>
      </p>
      <Link href="/cart" className="press inline-flex h-11 shrink-0 items-center rounded-full bg-navy px-4 font-semibold text-white">
        View cart
      </Link>
      <button type="button" aria-label="Close" onClick={hide} className="grid size-11 shrink-0 place-items-center rounded-full max-[350px]:hidden">
        <X size={20} aria-hidden="true" />
      </button>
    </div>
  );
}
