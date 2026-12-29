import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/about", "/companies", "/companies/fleet-earthmoving", "/companies/construction-materials", "/companies/spyderzlink", "/services", "/projects", "/contact"];
  return routes.map((route) => ({
    url: `https://spyderco.in${route}`,
    changeFrequency: "weekly",
    priority: route === "" ? 1.0 : 0.8,
  }));
}
