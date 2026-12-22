import Image from "next/image";
import Link from "next/link";
import { categories, products, type CategoryId } from "@/data/products";

/** Layout and photo for each category. Photos are cropped by the block on purpose. */
const blocks: { id: CategoryId; box: string; photo: string; picture: string; sizes: string }[] = [
  {
    id: "rc-toys",
    box: "col-span-2 h-[300px] bg-teal text-white md:col-span-6 md:row-span-2 md:h-auto",
    photo: "/products/rc-racing-car.webp",
    picture: "right-[-6%] bottom-[-7%] w-[84%] md:right-[-5%] md:bottom-[-5%] md:w-[98%]",
    sizes: "(min-width: 768px) 620px, 90vw",
  },
  {
    id: "robots-figures",
    box: "col-span-2 h-[230px] bg-navy text-white md:col-span-6 md:h-[330px]",
    photo: "/products/emerald-dragon.webp",
    picture: "right-[-7%] bottom-[-5%] w-[72%] md:right-[-4%] md:bottom-[-8%] md:w-[76%]",
    sizes: "(min-width: 768px) 480px, 75vw",
  },
  {
    id: "learning",
    box: "h-[270px] bg-butter md:col-span-3 md:h-[330px]",
    photo: "/products/magnetic-tiles-starter-set.webp",
    picture: "left-1/2 bottom-[-6%] w-[96%] -translate-x-1/2 md:w-[74%]",
    sizes: "(min-width: 768px) 270px, 48vw",
  },
  {
    id: "pretend-play",
    box: "h-[270px] bg-pink md:col-span-3 md:h-[330px]",
    photo: "/products/princess-doll.webp",
    picture: "left-1/2 bottom-[-14%] w-[98%] -translate-x-1/2 md:bottom-[-16%] md:w-[88%]",
    sizes: "(min-width: 768px) 270px, 48vw",
  },
  {
    id: "gaming-tablets",
    box: "h-[250px] bg-sky md:col-span-7 md:h-[300px]",
    photo: "/products/two-player-arcade-console.webp",
    picture: "right-[-34%] bottom-[6%] w-[126%] md:right-[-3%] md:bottom-[6%] md:w-[63%]",
    sizes: "(min-width: 768px) 520px, 65vw",
  },
  {
    id: "trolleys-bags",
    box: "h-[250px] bg-mint md:col-span-5 md:h-[300px]",
    photo: "/products/koool-16-inch-trolley.webp",
    picture: "left-1/2 bottom-[-18%] w-[96%] -translate-x-1/2 md:left-auto md:right-[2%] md:bottom-[-14%] md:w-[52%] md:translate-x-0",
    sizes: "(min-width: 768px) 320px, 48vw",
  },
];

export function CategoryShowcase() {
  return (
    <section aria-labelledby="categories-title" className="wrap pt-12 md:pt-24">
      <h2 id="categories-title" className="section-title">
        Kya dhoondh rahe ho?
      </h2>
      <ul className="mt-5 grid grid-cols-2 gap-3 md:mt-9 md:grid-cols-12 md:gap-5">
        {blocks.map((block) => {
          const category = categories.find(({ id }) => id === block.id);
          const count = products.filter((product) => product.category === block.id).length;
          if (!category) return null;
          return (
            <li key={block.id} className={`group relative overflow-hidden rounded-panel ${block.box}`}>
              <Image
                src={block.photo}
                alt=""
                width={1200}
                height={1000}
                sizes={block.sizes}
                className={`absolute h-auto transition-transform duration-500 ease-out [@media(hover:hover)]:group-hover:scale-[1.04] ${block.picture}`}
              />
              <Link
                href={`/shop?category=${block.id}`}
                prefetch={false}
                className="on-dark absolute inset-0 rounded-panel p-4 focus-visible:-outline-offset-6 md:p-7"
              >
                <span className="block font-display text-[clamp(21px,5.9vw,26px)] leading-[1.02] font-bold md:text-[34px]">{category.name}</span>
                <span className="mt-1 block text-[15px] leading-none md:mt-2 md:text-[17px]">
                  {count} {count === 1 ? "toy" : "toys"}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
