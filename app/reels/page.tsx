import type { Metadata } from "next";
import { pickProducts } from "@/data/products";
import { reelSlugs, site } from "@/data/site";
import { Reels } from "@/components/reels";

export const metadata: Metadata = {
  title: "Reels",
  description: "Watch the toys from our Instagram reels and see each price.",
};

export default function ReelsPage() {
  return (
    <div className="wrap pt-6 pb-16 md:pt-12 md:pb-24">
      <h1 className="section-title">Watch &amp; Shop</h1>
      <p className="mt-1 mb-5 md:mb-8">
        Tap a reel, then swipe up for the next one. More on{" "}
        <a
          href={site.instagram.url}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-teal underline underline-offset-4"
        >
          Instagram
        </a>
        .
      </p>
      <Reels products={pickProducts(reelSlugs)} layout="grid" headingLevel="h2" />
    </div>
  );
}
