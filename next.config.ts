import { networkInterfaces } from "node:os";
import type { NextConfig } from "next";

// `npm run dev` only accepts localhost by default, which leaves every button dead
// when the site is opened on a phone through this computer's network address.
const networkAddresses = Object.values(networkInterfaces())
  .flatMap((list) => list ?? [])
  .filter(({ family, internal }) => family === "IPv4" && !internal)
  .map(({ address }) => address);

const nextConfig: NextConfig = {
  allowedDevOrigins: networkAddresses,
  images: {
    // AVIF keeps the cut-out photos about a third smaller than WebP.
    formats: ["image/avif", "image/webp"],
    imageSizes: [64, 96, 128, 192, 256, 320, 384],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
