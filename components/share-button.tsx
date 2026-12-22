"use client";

import { Share2 } from "lucide-react";
import { announce } from "@/lib/store";
import { WhatsAppIcon } from "@/components/icons";

/** Phone share sheet where there is one, otherwise a WhatsApp message. */
export function ShareButton({ title }: { title: string }) {
  async function share() {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
        announce("Shared");
      } catch {
        // The person closed the share sheet.
      }
      return;
    }
    window.open(`https://wa.me/?text=${encodeURIComponent(`${title}\n${url}`)}`, "_blank", "noopener");
  }
  return (
    <button type="button" onClick={share} className="press inline-flex min-h-11 items-center gap-2 rounded-full font-semibold text-teal">
      <Share2 size={19} strokeWidth={2.2} aria-hidden="true" />
      Family ko dikhao
      <WhatsAppIcon size={18} />
    </button>
  );
}
