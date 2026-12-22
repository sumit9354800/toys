import type { Metadata } from "next";
import { site } from "@/data/site";
import { helloUrl } from "@/lib/whatsapp";
import { TextPage } from "@/components/text-page";

export const metadata: Metadata = { title: "Delivery", description: "How delivery is arranged for WhatsApp orders." };

export default function DeliveryPage() {
  return (
    <TextPage title="Delivery">
      {site.deliveryPromise && <p>{site.deliveryPromise}</p>}
      <h2>How it is arranged</h2>
      <p>Send your order on WhatsApp with your address and pincode. The shop checks stock, then tells you the delivery charge and expected time for your area.</p>
      <h2>Before you pay</h2>
      <p>Please wait for the shop to confirm the final amount, including delivery, before making any payment.</p>
      <h2>Questions</h2>
      <p>
        <a href={helloUrl} target="_blank" rel="noopener noreferrer">
          Ask about delivery on WhatsApp
        </a>
      </p>
    </TextPage>
  );
}
