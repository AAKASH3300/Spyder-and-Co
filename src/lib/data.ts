import { cacheTag } from "next/cache";
import { prisma } from "@/lib/prisma";
import {
  DEFAULT_CATALOG_ITEMS,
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
      const map: Record<string, string> = {};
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
