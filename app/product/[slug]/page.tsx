import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { categoryName, getProduct, products, relatedProducts } from "@/data/products";
import { site } from "@/data/site";
import { formatPrice } from "@/lib/format";
import { ProductGrid } from "@/components/product-card";
import { ProductView } from "@/components/product-view";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = getProduct((await params).slug);
  if (!product) return {};
  const title = `${product.name}, ${formatPrice(product.price)}`;
  return {
    title,
    description: product.description,
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: site.name,
      title,
      description: product.description,
      images: ["/opengraph-image.png"],
    },
  };
}

export default async function ProductPage({ params }: Props) {
  const product = getProduct((await params).slug);
  if (!product) notFound();

  return (
    <div className="pb-14 md:pb-24">
      <ProductView key={product.slug} product={product}>
        <div className="mt-7 space-y-7 border-t border-line pt-7">
          <section>
            <h2 className="text-[22px] leading-tight">About this toy</h2>
            <p className="mt-2 max-w-[60ch]">{product.description}</p>
            <ul className="mt-3 list-disc space-y-1 pl-5 marker:text-teal">
              {product.details.map((detail) => (
                <li key={detail}>{detail}</li>
              ))}
            </ul>
            <p className="mt-3">
              More in{" "}
              <Link href={`/shop?category=${product.category}`} className="font-semibold text-teal underline underline-offset-4">
                {categoryName(product.category)}
              </Link>
            </p>
          </section>
          <section>
            <h2 className="text-[22px] leading-tight">What&apos;s in the box</h2>
            <ul className="mt-3 space-y-2">
              {product.inTheBox.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check size={20} strokeWidth={2.5} aria-hidden="true" className="mt-0.5 shrink-0 text-teal" />
                  {item}
                </li>
              ))}
            </ul>
          </section>
          {site.safetyCertifications.length > 0 && (
            <section>
              <h2 className="text-[22px] leading-tight">Safety</h2>
              <p className="mt-2">{site.safetyCertifications.join(", ")}</p>
            </section>
          )}
        </div>
      </ProductView>
      <section aria-labelledby="related-title" className="wrap pt-12 md:pt-20">
        <h2 id="related-title" className="section-title mb-4 md:mb-7">
          You may also like
        </h2>
        <ProductGrid products={relatedProducts(product)} />
      </section>
    </div>
  );
}
