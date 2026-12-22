import Image from "next/image";
import Link from "next/link";
import { getProduct } from "@/data/products";
import { flightKeyframes, pathData, type Flight } from "@/lib/flight-path";
import { formatPrice } from "@/lib/format";
import { helloUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/icons";

const FLIGHT_SECONDS = 2.6;

// The photo looks down on the plane with its nose at the bottom, so its own
// heading is 90 degrees. `rest` is the heading it settles into.
const NOSE = 90;

const small: Flight = {
  width: 390,
  height: 400,
  start: { x: -110, y: 300 },
  curves: [
    [20, 330, 150, 290, 170, 190],
    [184, 100, 120, 50, 84, 92],
    [52, 134, 110, 180, 190, 150],
    [240, 140, 280, 134, 316, 108],
  ],
  rest: -38,
};

const wide: Flight = {
  width: 1280,
  height: 700,
  start: { x: -560, y: 470 },
  curves: [
    [-260, 600, 60, 470, 130, 300],
    [190, 150, 90, 60, 40, 150],
    [-10, 270, 190, 440, 520, 418],
    [820, 398, 990, 330, 1122, 150],
  ],
  rest: -42,
};

type CastMember = {
  slug: string;
  src: string;
  width: number;
  height: number;
  /** Position and size on phones, then on larger screens. */
  place: string;
  tag: string;
  flip?: boolean;
  order: number;
};

const cast: CastMember[] = [
  {
    slug: "roaring-t-rex",
    src: "/products/roaring-t-rex.webp",
    width: 1200,
    height: 1094,
    place: "left-[-9%] bottom-[3%] w-[55%] md:left-[-1%] md:bottom-[2.5%] md:w-[32%]",
    tag: "left-[46%] top-[-13%] md:left-[70%] md:top-[-3%]",
    flip: true,
    order: 1,
  },
  {
    slug: "smiley-push-train",
    src: "/products/smiley-push-train.webp",
    width: 1200,
    height: 801,
    place: "hidden md:block md:left-[47.5%] md:bottom-[3.5%] md:w-[18.5%]",
    tag: "left-[66%] top-[-20%]",
    order: 3,
  },
  {
    slug: "smart-robot-buddy",
    src: "/products/smart-robot-buddy.webp",
    width: 971,
    height: 1200,
    place: "left-[35%] bottom-[1%] z-10 w-[30%] md:left-[34%] md:bottom-[3%] md:w-[14%]",
    tag: "left-[56%] top-[-15%] md:left-[62%] md:top-[-10%]",
    order: 2,
  },
  {
    slug: "rc-monster-truck",
    src: "/hero/monster-truck.webp",
    width: 1239,
    height: 829,
    place: "right-[-11%] bottom-[1.5%] w-[54%] md:right-[-2%] md:bottom-[2%] md:w-[36%]",
    tag: "left-[42%] top-[-18%] md:left-[46%] md:top-[-9%]",
    order: 4,
  },
];

const tagClass =
  "absolute -translate-x-1/2 rounded-full bg-white px-3 py-1.5 text-[15px] leading-none font-bold whitespace-nowrap shadow-lift md:px-4 md:py-2.5 md:text-[19px]";

function Trail({ flight, id, className }: { flight: Flight; id: string; className: string }) {
  const d = pathData(flight);
  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${flight.width} ${flight.height}`}
      className={`absolute inset-0 h-full w-full overflow-visible ${className}`}
      fill="none"
    >
      <mask id={id} maskUnits="userSpaceOnUse" x="-700" y="-100" width={flight.width + 900} height={flight.height + 200}>
        <path d={d} pathLength={1} className={`${id}-reveal`} stroke="#fff" strokeWidth="16" strokeDasharray="1 1" />
      </mask>
      <path d={d} mask={`url(#${id})`} stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeDasharray="3 13" />
    </svg>
  );
}

/** Every toy in the scene links to its page and wears its price. */
export function Hero() {
  const plane = getProduct("rc-quad-rotor-plane");
  const onSmall = flightKeyframes("small", small);
  const onWide = flightKeyframes("wide", wide);
  const [smallX, smallY] = onSmall.origin.split(" ");
  const [wideX, wideY] = onWide.origin.split(" ");

  const css = `
${onSmall.css}${onWide.css}
.hero-plane{transform-origin:${onSmall.origin};transform:rotate(${onSmall.restAngle}deg);animation:small-plane ${FLIGHT_SECONDS}s linear backwards}
.hero-plane-picture{left:${smallX};top:${smallY};width:37%}
.trail-small-reveal{stroke-dashoffset:0;animation:small-trail ${FLIGHT_SECONDS}s linear backwards}
.trail-wide-reveal{stroke-dashoffset:0;animation:wide-trail ${FLIGHT_SECONDS}s linear backwards}
.hero-float{animation:hero-float 4.6s ease-in-out ${FLIGHT_SECONDS}s infinite}
.hero-plane-tag{left:${smallX};top:${smallY};animation:hero-tag .35s ease-out ${FLIGHT_SECONDS}s backwards}
@keyframes hero-float{50%{transform:translateY(-1.8%)}}
@keyframes hero-tag{from{opacity:0;transform:scale(.5)}}
@media (min-width:768px){
.hero-plane{transform-origin:${onWide.origin};transform:rotate(${onWide.restAngle}deg);animation-name:wide-plane}
.hero-plane-picture{left:${wideX};top:${wideY};width:21%}
.hero-plane-tag{left:${wideX};top:${wideY}}
}`;

  return (
    <section aria-labelledby="hero-title" className="relative -mt-px overflow-hidden bg-highlight">
      <style>{css}</style>
      {/* Floor */}
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[72px] bg-floor md:h-[clamp(70px,8.5vw,116px)]" />

      <div className="wrap relative z-20 pt-7 text-center md:pt-12">
        <h1
          id="hero-title"
          className="text-[clamp(38px,11.6vw,54px)] leading-[0.98] tracking-[-0.02em] md:text-[clamp(56px,7vw,96px)] md:leading-[0.94]"
        >
          <span className="block">Reel mein dekha?</span>
          <span className="block">Ab ghar le aao.</span>
        </h1>
        <p className="mx-auto mt-3 max-w-[32ch] text-[17px] leading-snug md:mt-5 md:max-w-[40ch] md:text-[20px]">
          Har toy ka price saamne. Choose it here, order it on WhatsApp.
        </p>
        <div className="mt-5 flex items-center justify-center gap-x-5 md:mt-7">
          <Link
            href="/shop"
            className="press inline-flex h-14 items-center rounded-full bg-navy px-8 text-[18px] font-semibold text-white hover:bg-navy-soft"
          >
            Shop Now
          </Link>
          <a
            href={helloUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-14 items-center gap-2 rounded-full font-semibold underline decoration-2 underline-offset-4"
          >
            <WhatsAppIcon size={23} />
            Ask us
          </a>
        </div>
      </div>

      {/* Scene. On larger screens it sits behind the words and shares their space. */}
      <div className="pointer-events-none relative mx-auto -mt-6 aspect-[390/400] max-w-[480px] md:mt-[clamp(-250px,-18vw,-138px)] md:aspect-[1280/560] md:max-w-[1360px]">
        <div className="absolute inset-0 md:top-auto md:bottom-0 md:aspect-[1280/700]">
          <Trail flight={small} id="trail-small" className="md:hidden" />
          <Trail flight={wide} id="trail-wide" className="hidden md:block" />
          {plane && (
            <>
              <div className="hero-plane absolute inset-0">
                <div className="hero-plane-picture absolute aspect-square -translate-x-1/2 -translate-y-1/2">
                  <Image
                    src={plane.images[0]}
                    alt=""
                    width={1200}
                    height={1200}
                    preload
                    sizes="(min-width: 768px) 290px, 145px"
                    style={{ rotate: `${-NOSE}deg` }}
                    className="h-full w-full object-contain drop-shadow-[0_14px_10px_rgb(31_42_68/0.22)]"
                  />
                </div>
              </div>
              <div className="hero-plane-tag absolute">
                <Link
                  href={`/product/${plane.slug}`}
                  aria-label={`${plane.name}, ${formatPrice(plane.price)}`}
                  className={`${tagClass} press pointer-events-auto top-6 after:absolute after:-inset-x-6 after:-top-20 after:-bottom-3 md:top-14`}
                >
                  {formatPrice(plane.price)}
                </Link>
              </div>
            </>
          )}
        </div>

        {cast.map((member) => {
          const product = getProduct(member.slug);
          if (!product) return null;
          return (
            <Link
              key={member.slug}
              href={`/product/${product.slug}`}
              aria-label={`${product.name}, ${formatPrice(product.price)}`}
              className={`group pointer-events-auto absolute rounded-card ${member.place}`}
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-[8%] bottom-[-1%] h-[9%] rounded-[50%] bg-navy/25 blur-md"
              />
              <Image
                src={member.src}
                alt=""
                width={member.width}
                height={member.height}
                loading="eager"
                sizes="(min-width: 768px) 460px, 200px"
                className={`relative h-auto w-full origin-bottom transition-transform duration-300 ease-out [@media(hover:hover)]:group-hover:scale-y-[1.03] ${member.flip ? "-scale-x-100" : ""}`}
              />
              <span className={`${tagClass} ${member.tag}`}>{formatPrice(product.price)}</span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
