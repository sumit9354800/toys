import Image from "next/image";
import { site } from "@/data/site";
import { InstagramIcon } from "@/components/icons";

export function InstagramBanner() {
  return (
    <section aria-labelledby="instagram-title" className="mt-14 overflow-hidden bg-pink md:mt-28">
      <div className="wrap relative pt-11 md:flex md:min-h-[440px] md:items-center md:pt-0">
        <div className="relative z-10 md:w-1/2">
          <h2 id="instagram-title" className="section-title">
            Naye toys, pehle Instagram par
          </h2>
          <p className="mt-2 max-w-[34ch] md:mt-4 md:text-[19px]">Follow {site.instagram.handle} and see each toy running before you buy.</p>
          <a
            href={site.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="press mt-5 inline-flex h-14 items-center gap-2.5 rounded-full bg-navy px-7 font-semibold text-white hover:bg-navy-soft md:mt-7"
          >
            <InstagramIcon size={22} />
            Follow on Instagram
          </a>
        </div>
        <Image
          src="/products/robo-t-rex.webp"
          alt=""
          width={1200}
          height={830}
          sizes="(min-width: 768px) 640px, 100vw"
          className="relative -right-[4%] mt-5 -mb-2 h-auto w-full md:absolute md:right-0 md:-bottom-4 md:m-0 md:w-[47%]"
        />
      </div>
    </section>
  );
}
