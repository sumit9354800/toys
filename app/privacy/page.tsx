import type { Metadata } from "next";
import { TextPage } from "@/components/text-page";

export const metadata: Metadata = { title: "Privacy", description: "What this site does with your details." };

export default function PrivacyPage() {
  return (
    <TextPage title="Privacy">
      <h2>What stays on your phone</h2>
      <p>Your cart and wishlist are saved in this browser only, so they are still there when you come back. Clearing your browser data removes them.</p>
      <h2>What you send to the shop</h2>
      <p>The name, mobile number, address and pincode you type at checkout go into a WhatsApp message that you send yourself. This site does not store them.</p>
      <h2>WhatsApp and Instagram</h2>
      <p>These links open other apps, which follow their own privacy policies.</p>
    </TextPage>
  );
}
