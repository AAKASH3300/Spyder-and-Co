import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/about", "/services", "/projects", "/pricing", "/contact"];
  return routes.map((route) => ({
    url: `https://spyderco.in${route}`,
    changeFrequency: route === "/pricing" ? "daily" : "weekly",
    priority: route === "" ? 1.0 : 0.8,
  }));
}
