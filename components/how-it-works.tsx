import Image from "next/image";
import { CheckCheck } from "lucide-react";
import { getProduct } from "@/data/products";
import { site } from "@/data/site";
import { formatPrice } from "@/lib/format";
import { LogoMark } from "@/components/logo";

const steps = [
  { title: "Choose your toys", text: "See the price, pick a colour and add to cart." },
  { title: "Send on WhatsApp", text: "Your list and address are typed out for you. Just press send." },
  { title: "Shop confirms", text: "We reply with stock, final price and delivery details before you pay." },
];

export function HowItWorks() {
  const toy = getProduct("rc-racing-car");
  return (
    <section aria-labelledby="how-title" className="wrap pt-14 md:pt-28">
      <div className="grid overflow-hidden rounded-panel bg-mint md:grid-cols-[1.1fr_1fr] md:items-end">
        <div className="px-5 pt-9 pb-8 md:self-center md:py-16 md:pl-14">
          <h2 id="how-title" className="section-title">
            Order karna itna easy
          </h2>
          <ol className="mt-7 space-y-6 md:mt-10 md:space-y-9">
            {steps.map((step, index) => (
              <li key={step.title} className="flex gap-4 md:gap-5">
                <span
                  aria-hidden="true"
                  className="grid size-12 shrink-0 place-items-center rounded-full bg-navy pt-0.5 font-display text-[24px] leading-none font-bold text-white"
                >
                  {index + 1}
                </span>
                <div>
                  <h3 className="text-[21px] leading-tight md:text-[25px]">{step.title}</h3>
                  <p className="mt-0.5 max-w-[36ch] leading-snug">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {toy && (
          <figure className="px-5 md:pt-14 md:pr-14">
            <figcaption className="mb-3 text-center text-[15px]">Example chat</figcaption>
            <div className="mx-auto max-w-[360px] rounded-t-[40px] bg-navy px-3 pt-3 shadow-lift">
              <div className="overflow-hidden rounded-t-[30px] bg-[#f3ece0]">
                <div className="flex items-center gap-3 bg-teal px-4 py-3 text-white">
                  <LogoMark size={40} />
                  <p className="font-semibold">{site.name}</p>
                </div>
                <div className="space-y-2.5 px-3 pt-4 pb-7 text-[15px] leading-snug">
                  <div className="ml-auto w-[86%] rounded-[16px] rounded-tr-[4px] bg-[#d9f5d6] p-2">
                    <div className="rounded-[10px] bg-white p-2">
                      <Image src={toy.images[0]} alt="" width={600} height={450} sizes="250px" className="h-32 w-full object-contain" />
                    </div>
                    <p className="px-1 pt-2">
                      Hi! I&apos;d like to order
                      <br />
                      <b>1 x {toy.name}</b>
                      <br />
                      Total: {formatPrice(toy.price)}
                    </p>
                    <CheckCheck size={17} aria-hidden="true" className="ml-auto text-teal" />
                  </div>
                  <p className="w-[82%] rounded-[16px] rounded-tl-[4px] bg-white px-3 py-2.5">
                    Ji, checking stock. Delivery details yahin bhej rahe hain.
                  </p>
                </div>
              </div>
            </div>
          </figure>
        )}
      </div>
    </section>
  );
}
