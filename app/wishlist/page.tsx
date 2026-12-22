import type { Metadata } from "next";
import { WishlistView } from "@/components/wishlist-view";

export const metadata: Metadata = { title: "Wishlist", description: "Toys you saved for later." };

export default function WishlistPage() {
  return (
    <div className="wrap pt-6 pb-16 md:pt-12 md:pb-24">
      <h1 className="section-title mb-5 md:mb-8">Your wishlist</h1>
      <WishlistView />
    </div>
  );
}
