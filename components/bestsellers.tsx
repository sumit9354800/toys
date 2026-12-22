import Link from "next/link";
import { pickProducts } from "@/data/products";
import { bestsellerSlugs } from "@/data/site";
import { formatPrice } from "@/lib/format";
import { AddToCartButton, WishlistButton } from "@/components/product-actions";
import { ProductCard } from "@/components/product-card";
import { ProductImage } from "@/components/product-image";

export function Bestsellers() {
  const [first, ...rest] = pickProducts(bestsellerSlugs);
  return (
    <section aria-labelledby="bestsellers-title" className="wrap pt-14 md:pt-28">
      <div className="flex items-end justify-between gap-4">
        <h2 id="bestsellers-title" className="section-title">
          Bestsellers
        </h2>
        <Link href="/shop" className="-my-1.5 inline-flex min-h-11 items-center rounded font-semibold text-teal underline underline-offset-4">
          See all toys
        </Link>
      </div>
      <div className="mt-5 grid gap-x-6 gap-y-8 md:mt-9 lg:grid-cols-[1.12fr_1fr]">
        {first && (
          <article data-fly-from="" className="group relative flex flex-col overflow-hidden rounded-panel bg-highlight">
            <div className="relative min-h-[270px] flex-1 px-4 pt-6 md:min-h-[430px] md:px-8">
              <div className="absolute inset-x-[4%] top-[7%] bottom-0 transition-transform duration-500 ease-out [@media(hover:hover)]:group-hover:scale-[1.03]">
                <ProductImage product={first} sizes="(min-width: 1024px) 620px, 94vw" />
              </div>
            </div>
            <div className="p-5 md:flex md:items-end md:justify-between md:gap-6 md:p-8">
              <div>
                <h3 className="text-[27px] leading-[1.05] md:text-[36px]">
                  <Link href={`/product/${first.slug}`} className="rounded-sm after:absolute after:inset-0 after:rounded-panel">
                    {first.name}
                  </Link>
                </h3>
                <p className="mt-1.5 max-w-[38ch] leading-snug">{first.description}</p>
              </div>
              <div className="mt-4 flex shrink-0 items-center justify-between gap-5 md:mt-0 md:flex-col md:items-end md:gap-3">
                <p className="text-[30px] leading-none font-bold md:text-[38px]">{formatPrice(first.price)}</p>
                <AddToCartButton slug={first.slug} className="relative z-10 min-w-[9.5em]" />
              </div>
            </div>
            <WishlistButton slug={first.slug} className="absolute top-3 right-3 md:top-5 md:right-5" />
          </article>
        )}
        <ul className="grid grid-cols-2 gap-x-3 gap-y-7 md:grid-cols-4 md:gap-x-6 lg:grid-cols-2">
          {rest.slice(0, 4).map((product) => (
            <li key={product.slug} className="min-w-0">
              <ProductCard product={product} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
