import type { Metadata } from "next";
import { CheckoutView } from "@/components/checkout-view";

export const metadata: Metadata = { title: "Checkout", description: "Add your address and continue on WhatsApp." };

export default function CheckoutPage() {
  return (
    <div className="wrap pt-6 pb-16 md:pt-12 md:pb-24">
      <h1 className="section-title mb-5 max-md:sr-only md:mb-8">Checkout</h1>
      <CheckoutView />
    </div>
  );
}
