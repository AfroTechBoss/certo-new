import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Product images are pre-sized in public/products, so serve them as-is
  // instead of through Vercel's image optimizer (which has a usage quota).
  images: { unoptimized: true },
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

// Lets `next dev` use Cloudflare bindings (getCloudflareContext) locally.
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";
initOpenNextCloudflareForDev();
