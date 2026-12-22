import Link from "next/link";
import { getProduct } from "@/data/products";
import { ProductImage } from "@/components/product-image";

const picks = [
  { id: "under-999", top: "Under", amount: "₹999", toy: "led-bubble-gun", colour: "bg-mint" },
  { id: "under-1999", top: "Under", amount: "₹1,999", toy: "rc-spider-robot", colour: "bg-pink" },
  { id: "under-4999", top: "Under", amount: "₹4,999", toy: "rc-gold-trail-truck", colour: "bg-butter" },
  { id: "premium", top: "₹5,000 and up", amount: "Premium", toy: "folding-camera-drone", colour: "bg-sky" },
];

/** Four paper price tags on strings, each with a toy from that range. */
export function BudgetPicks() {
  return (
    <section aria-labelledby="budget-title" className="wrap pt-14 md:pt-28">
      <h2 id="budget-title" className="section-title">
        Budget kitna hai?
      </h2>
      <ul className="mt-5 grid grid-cols-2 gap-x-3 gap-y-4 md:mt-9 md:grid-cols-4 md:gap-6">
        {picks.map((pick) => {
          const product = getProduct(pick.toy);
          return (
            <li key={pick.id} className="relative pt-7">
              <span aria-hidden="true" className="absolute top-0 left-1/2 h-12 w-0.5 -translate-x-1/2 bg-navy/45" />
              <Link
                href={`/shop?price=${pick.id}`}
                prefetch={false}
                className={`price-tag press group block px-2 pt-12 pb-4 text-center md:pt-16 md:pb-7 ${pick.colour}`}
              >
                <span className="block text-[16px] leading-tight md:text-[18px]">{pick.top}</span>
                <span className="block text-[clamp(29px,8.6vw,38px)] leading-[1.05] font-bold md:text-[clamp(30px,3.9vw,52px)]">{pick.amount}</span>
                <span className="mx-auto mt-3 block aspect-[5/4] w-[88%] transition-transform duration-300 [@media(hover:hover)]:group-hover:scale-105">
                  {product && <ProductImage product={product} alt="" sizes="(min-width: 768px) 260px, 42vw" />}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
