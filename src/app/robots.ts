import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/about", "/services", "/pricing", "/contact"],
        disallow: ["/admin", "/api"],
      },
    ],
  };
}
