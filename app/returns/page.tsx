import type { Metadata } from "next";
import { site } from "@/data/site";
import { helloUrl } from "@/lib/whatsapp";
import { TextPage } from "@/components/text-page";

export const metadata: Metadata = { title: "Returns", description: "What to do if there is a problem with your toy." };

export default function ReturnsPage() {
  return (
    <TextPage title="Returns">
      {site.returnPromise ? (
        <p>{site.returnPromise}</p>
      ) : (
        <p>The shop will add its return period and conditions here. Until then, please ask about returns on WhatsApp before you order.</p>
      )}
      <h2>If something is wrong</h2>
      <p>Message the shop with your order details and a photo or short video of the problem. Keep the box and everything that came in it.</p>
      <h2>Questions</h2>
      <p>
        <a href={helloUrl} target="_blank" rel="noopener noreferrer">
          Ask about returns on WhatsApp
        </a>
      </p>
    </TextPage>
  );
}
