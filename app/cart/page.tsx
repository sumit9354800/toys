import type { Metadata } from "next";
import { CartView } from "@/components/cart-view";

export const metadata: Metadata = { title: "Your cart", description: "Review your toys before you order on WhatsApp." };

export default function CartPage() {
  return (
    <div className="wrap pt-6 pb-16 md:pt-12 md:pb-24">
      <h1 className="section-title mb-5 max-md:sr-only md:mb-8">Your cart</h1>
      <CartView />
    </div>
  );
}
