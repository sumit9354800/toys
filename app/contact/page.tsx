import type { Metadata } from "next";
import { Phone } from "lucide-react";
import { site } from "@/data/site";
import { formatPhone } from "@/lib/format";
import { helloUrl } from "@/lib/whatsapp";
import { InstagramIcon, WhatsAppIcon } from "@/components/icons";
import { TextPage } from "@/components/text-page";

export const metadata: Metadata = { title: "Contact", description: `Message or call ${site.name}.` };

export default function ContactPage() {
  const external = { target: "_blank", rel: "noopener noreferrer" };
  const items = [
    { href: helloUrl, label: "WhatsApp", value: formatPhone(site.whatsapp.slice(-10)), Icon: WhatsAppIcon, ...external },
    ...site.phones.map((phone) => ({ href: `tel:+91${phone}`, label: "Call", value: formatPhone(phone), Icon: Phone })),
    { href: site.instagram.url, label: "Instagram", value: site.instagram.handle, Icon: InstagramIcon, ...external },
  ];
  return (
    <TextPage title="Contact us">
      <p>WhatsApp is the easiest way to ask about a toy. Send a screenshot of the reel and we will find it.</p>
      <ul className="grid gap-3 pt-3 sm:grid-cols-2">
        {items.map(({ label, value, Icon, ...link }) => (
          <li key={value + label}>
            <a {...link} className="card-move flex items-center gap-4 rounded-card bg-white p-4 no-underline! shadow-card">
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-mint text-teal-dark">
                <Icon size={22} aria-hidden="true" />
              </span>
              <span className="leading-tight">
                <span className="block text-[15px] font-normal text-muted">{label}</span>
                <span className="text-[18px] text-navy">{value}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
      {site.shopAddress && (
        <>
          <h2>Visit the shop</h2>
          <address className="not-italic">{site.shopAddress}</address>
        </>
      )}
      {site.openingHours && <p>{site.openingHours}</p>}
      {site.email && (
        <p>
          Email: <a href={`mailto:${site.email}`}>{site.email}</a>
        </p>
      )}
    </TextPage>
  );
}
