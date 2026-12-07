import { Suspense } from "react";
import { getCatalogItems, getSiteSettings } from "@/lib/data";
import { PublicShell } from "@/components/PublicShell";
import { HomeShowcase } from "@/components/HomeShowcase";

async function HomeContent() {
  const [items, settings] = await Promise.all([
    getCatalogItems(),
    getSiteSettings(),
  ]);

  const serialized = items.map((item) => ({
    id: item.id,
    slug: item.slug,
    name: item.name,
    division: item.division,
    subCategory: item.subCategory,
    price: item.price,
    unit: item.unit,
    minOrder: item.minOrder,
    availability: item.availability,
    featured: item.featured,
    shortDesc: item.shortDesc,
    specs: item.specs,
    imageUrl: item.imageUrl,
    sortOrder: item.sortOrder,
  }));

  return (
    <PublicShell settings={settings} includePreloader>
      <HomeShowcase items={serialized} settings={settings} />
    </PublicShell>
  );
}

export default function HomePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#070B14] text-slate-300 flex items-center justify-center font-mono text-sm">
          Loading Spyder &amp; Co...
        </div>
      }
    >
      <HomeContent />
    </Suspense>
  );
}
