import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Public rate card was replaced by quotation requests
  async redirects() {
    return [{ source: "/pricing", destination: "/contact", permanent: false }];
  },
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    unoptimized: true,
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
