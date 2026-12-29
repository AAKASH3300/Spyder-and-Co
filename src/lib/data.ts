import { cacheTag } from "next/cache";
import { prisma } from "@/lib/prisma";
import {
  DEFAULT_CATALOG_ITEMS,
  DEFAULT_PROJECTS,
  DEFAULT_SITE_SETTINGS,
} from "@/lib/default-data";

export async function getCatalogItems(division?: string) {
  "use cache";
  cacheTag("catalog");

  try {
    const rows = await prisma.catalogItem.findMany({
      where: division ? { division } : undefined,
      orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
    });
    if (rows.length > 0) return rows;
  } catch (error) {
    console.warn("Catalog DB read fallback active:", error);
  }

  const fallback = DEFAULT_CATALOG_ITEMS.map((item, idx) => ({
    ...item,
    id: `fallback-${idx + 1}`,
    createdAt: new Date(0),
    updatedAt: new Date(0),
  }));

  return division
    ? fallback.filter((item) => item.division === division)
    : fallback;
}

export async function getFeaturedCatalogItems() {
  const items = await getCatalogItems();
  return items.filter((item) => item.featured);
}

export async function getSiteSettings(): Promise<Record<string, string>> {
  "use cache";
  cacheTag("settings");

  try {
    const rows = await prisma.siteSetting.findMany();
    if (rows.length > 0) {
      const map: Record<string, string> = { ...DEFAULT_SITE_SETTINGS };
      for (const row of rows) {
        map[row.key] = row.value;
      }
      return map;
    }
  } catch (error) {
    console.warn("Settings DB read fallback active:", error);
  }

  return { ...DEFAULT_SITE_SETTINGS };
}

export async function getProjects() {
  "use cache";
  cacheTag("projects");

  try {
    const rows = await prisma.projectCaseStudy.findMany({
      orderBy: [{ featured: "desc" }, { createdAt: "desc" }],
    });
    if (rows.length > 0) return rows;
  } catch (error) {
    console.warn("Projects DB read fallback active:", error);
  }

  return DEFAULT_PROJECTS.map((p, idx) => ({
    ...p,
    id: `fallback-proj-${idx + 1}`,
    createdAt: new Date(0),
    updatedAt: new Date(0),
  }));
}

/** Catalogue for public pages and APIs: rates stay inside the admin console. */
export async function getPublicCatalog(division?: string) {
  const items = await getCatalogItems(division);
  return items.map((item) => {
    const publicItem: Omit<typeof item, "price"> & { price?: number } = { ...item };
    delete publicItem.price;
    return publicItem as Omit<typeof item, "price">;
  });
}
