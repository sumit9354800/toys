import Link from "next/link";
import { getProduct } from "@/data/products";
import { ProductImage } from "@/components/product-image";

export function EmptyState({
  title,
  text,
  picture,
  action = { href: "/shop", label: "See all toys" },
}: {
  title: string;
  text: string;
  /** Slug of the toy to show. */
  picture: string;
  action?: { href: string; label: string };
}) {
  const product = getProduct(picture);
  return (
    <div className="mx-auto max-w-[520px] rounded-panel bg-sky px-6 pt-8 pb-10 text-center">
      {product && (
        <div className="mx-auto mb-5 size-52 md:size-64">
          <ProductImage product={product} alt="" sizes="256px" preload />
        </div>
      )}
      <h2 className="text-[24px] leading-tight">{title}</h2>
      <p className="mx-auto mt-2 max-w-[36ch]">{text}</p>
      <Link href={action.href} className="press mt-6 inline-flex h-13 items-center rounded-full bg-navy px-7 font-semibold text-white">
        {action.label}
      </Link>
    </div>
  );
}
