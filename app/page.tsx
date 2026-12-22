import { Suspense } from "react";
import { reelSlugs } from "@/data/site";
import { pickProducts } from "@/data/products";
import { Bestsellers } from "@/components/bestsellers";
import { BudgetPicks } from "@/components/budget-picks";
import { CategoryShowcase } from "@/components/category-showcase";
import { GiftFinder } from "@/components/gift-finder";
import { Hero } from "@/components/hero";
import { HowItWorks } from "@/components/how-it-works";
import { InstagramBanner } from "@/components/instagram-banner";
import { Reels } from "@/components/reels";

// Each Suspense boundary lets React start up that section on its own, so the
// page stays responsive while it loads. Everything is still in the first HTML.
export default function HomePage() {
  return (
    <>
      <Hero />
      <CategoryShowcase />
      <Suspense>
        <Bestsellers />
      </Suspense>
      <section aria-labelledby="reels-title" className="on-dark mt-14 bg-navy py-12 text-white md:mt-28 md:py-24">
        <div className="wrap">
          <h2 id="reels-title" className="section-title">
            Watch &amp; Shop
          </h2>
          <p className="mt-1.5 md:text-[19px]">Tap to watch full screen, then swipe for the next one.</p>
        </div>
        <div className="mt-6 md:mt-10">
          <Suspense>
            <Reels products={pickProducts(reelSlugs)} layout="row" />
          </Suspense>
        </div>
      </section>
      <Suspense>
        <GiftFinder />
      </Suspense>
      <Suspense>
        <BudgetPicks />
      </Suspense>
      <HowItWorks />
      <InstagramBanner />
    </>
  );
}
