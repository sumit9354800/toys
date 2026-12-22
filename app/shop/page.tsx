import type { Metadata } from "next";
import { ShopView } from "@/components/shop-view";

export const metadata: Metadata = {
  title: "All toys",
  description: "Search toys by category, age and price. Every toy shows its price.",
};

export default function ShopPage() {
  return <ShopView />;
}
