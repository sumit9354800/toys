import Link from "next/link";
import { site } from "@/data/site";
import { categories } from "@/data/products";
import { formatPhone } from "@/lib/format";
import { helloUrl } from "@/lib/whatsapp";
import { LogoBadge } from "@/components/logo";
import { InstagramIcon, WhatsAppIcon } from "@/components/icons";

const policies = [
  { href: "/contact", label: "Contact" },
  { href: "/delivery", label: "Delivery" },
  { href: "/returns", label: "Returns" },
  { href: "/privacy", label: "Privacy" },
];

const link = "inline-flex min-h-11 min-w-11 items-center gap-2.5 rounded underline-offset-4 hover:underline";

export function Footer() {
  return (
    <footer className="on-dark bg-teal pb-[calc(112px+env(safe-area-inset-bottom))] text-white md:pb-10">
      <div className="wrap grid gap-x-8 gap-y-7 pt-10 grid-cols-2 md:grid-cols-[1.4fr_1.2fr_1fr_1fr] md:pt-14">
        <div className="max-md:col-span-2">
          <div className="flex items-center gap-4">
            <LogoBadge size={104} />
            <p className="font-display text-[24px] leading-none font-bold">{site.name}</p>
          </div>
          <p className="mt-4 max-w-[30ch]">See the toy, see the price, order on WhatsApp.</p>
          {site.shopAddress && <address className="mt-3 not-italic">{site.shopAddress}</address>}
          {site.openingHours && <p className="mt-1">{site.openingHours}</p>}
          {site.gstNumber && <p className="mt-1">GSTIN: {site.gstNumber}</p>}
        </div>

        <div className="max-md:col-span-2">
          <h2 className="text-[20px]">Talk to us</h2>
          <ul className="mt-1">
            <li>
              <a href={helloUrl} target="_blank" rel="noopener noreferrer" className={link}>
                <WhatsAppIcon /> WhatsApp
              </a>
            </li>
            {site.phones.map((phone) => (
              <li key={phone}>
                <a href={`tel:+91${phone}`} className={link}>
                  Call {formatPhone(phone)}
                </a>
              </li>
            ))}
            {site.email && (
              <li>
                <a href={`mailto:${site.email}`} className={link}>
                  {site.email}
                </a>
              </li>
            )}
            <li>
              <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className={link}>
                <InstagramIcon /> {site.instagram.handle}
              </a>
            </li>
          </ul>
        </div>

        <nav aria-label="Categories">
          <h2 className="text-[20px]">Shop</h2>
          <ul className="mt-1">
            {categories.map((category) => (
              <li key={category.id}>
                <Link prefetch={false} href={`/shop?category=${category.id}`} className={link}>
                  {category.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Help">
          <h2 className="text-[20px]">Help</h2>
          <ul className="mt-1">
            {policies.map((policy) => (
              <li key={policy.href}>
                <Link prefetch={false} href={policy.href} className={link}>
                  {policy.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      {site.demoNote && <p className="wrap mt-8 text-[15px]">{site.demoNote}</p>}
    </footer>
  );
}
