import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Suspense } from "react";
import { site } from "@/data/site";
import { BottomNav } from "@/components/bottom-nav";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { Providers } from "@/components/providers";
import "./globals.css";

const baloo = localFont({
  src: "./fonts/baloo-2-700.woff2",
  weight: "700",
  variable: "--font-baloo",
  display: "swap",
});

const hind = localFont({
  src: [
    { path: "./fonts/hind-400.woff2", weight: "400" },
    { path: "./fonts/hind-600.woff2", weight: "600" },
    { path: "./fonts/hind-700.woff2", weight: "700" },
  ],
  variable: "--font-hind",
  display: "swap",
  // Hind sits high in its line box. This centres text in buttons and pills.
  declarations: [
    { prop: "ascent-override", value: "110%" },
    { prop: "descent-override", value: "50%" },
  ],
});

// Vercel sets this by itself. Nothing needs to be configured.
const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const siteUrl = site.url || (vercelHost ? `https://${vercelHost}` : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${site.name} | Toys with clear prices`, template: `%s | ${site.name}` },
  description: site.description,
  robots: site.allowSearchEngines ? undefined : { index: false, follow: false },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: site.name,
    title: `${site.name} | Toys with clear prices`,
    description: site.description,
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#fff9ee",
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${baloo.variable} ${hind.variable} antialiased`} suppressHydrationWarning>
      {/* Browser extensions often add attributes here, which React would report as an error. */}
      <body className="flex min-h-dvh flex-col" suppressHydrationWarning>
        <a
          href="#main"
          className="sr-only z-50 rounded-full bg-navy px-5 py-3 font-semibold text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        <Providers>
          <Header />
          <main id="main" tabIndex={-1} className="flex-1 outline-none">
            {children}
          </main>
          <Suspense>
            <Footer />
          </Suspense>
          <BottomNav />
        </Providers>
      </body>
    </html>
  );
}
