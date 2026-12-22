/**
 * Shop details. Edit this file to change contact numbers, offer text and
 * the other wording that appears across the site.
 *
 * Fields left empty ("" or null or []) are hidden on the site. Fill them in
 * only with facts the shop has confirmed.
 */
export const site = {
  name: "Toy Land Delhi",
  tagline: "Reel mein dekha? Ab ghar le aao.",
  description:
    "See the toy, see the price, and order on WhatsApp. RC toys, robots, building sets, dolls, gaming, trolleys and bags from Toy Land Delhi.",

  /** Final web address, e.g. "https://toylanddelhi.in". On Vercel this is detected if left empty. */
  url: "",
  /** Search engines are blocked until this is true. Change it once the client approves the site. */
  allowSearchEngines: false,

  /** Slim strip at the top of the homepage. Empty hides it. (Demo text) */
  offerStrip: "Naye toys, clear prices. Order on WhatsApp.",

  instagram: {
    handle: "@toylanddelhi",
    url: "https://www.instagram.com/toylanddelhi/",
  },

  /** Number that receives orders: country code + number, digits only. */
  whatsapp: "919891449177",
  phones: ["9891449177", "9999786870"],

  /** Shown as one small line in the footer while prices are placeholders. Empty hides it. */
  demoNote: "Demo prices. Final prices and details will be confirmed by the shop.",

  // ---- To be confirmed by the shop. Hidden while empty. ----
  shopAddress: "",
  openingHours: "",
  email: "",
  gstNumber: "",
  deliveryPromise: "",
  returnPromise: "",
  safetyCertifications: [] as string[],
  customerRating: null as null | { score: number; count: number; source: string },
};

/** Homepage picks. The first one gets the large card. */
export const bestsellerSlugs = [
  "rc-monster-truck",
  "roaring-t-rex",
  "led-bubble-gun",
  "koool-16-inch-trolley",
  "two-player-arcade-console",
];

/** Order of the reels in Watch & Shop and on /reels. */
export const reelSlugs = [
  "rc-spider-robot",
  "rc-quad-rotor-plane",
  "two-player-arcade-console",
  "koool-16-inch-trolley",
  "nodizz-pad-11",
  "koool-kids-sling-bag",
];

/** Suggestions shown when the search opens. */
export const popularSlugs = ["rc-racing-car", "smart-robot-buddy", "magnetic-tiles-castle-set", "princess-doll"];
