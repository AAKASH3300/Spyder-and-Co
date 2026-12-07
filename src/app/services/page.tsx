import { Suspense } from "react";
import { getCatalogItems, getSiteSettings } from "@/lib/data";
import { PublicShell } from "@/components/PublicShell";
import { ServicesExplorer } from "@/components/ServicesExplorer";

async function ServicesContent({
  searchParams,
}: {
  searchParams: Promise<{ division?: string }>;
}) {
  const [{ division }, items, settings] = await Promise.all([
    searchParams,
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
    <PublicShell settings={settings}>
      <section className="py-14 border-b border-zinc-900 bg-grid-industrial">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-mono uppercase tracking-widest text-amber-400">
            Spyder &amp; Co Portfolio
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold text-white mt-2">
            Products, Machinery &amp; Fleet
          </h1>
          <p className="text-sm sm:text-base text-zinc-400 mt-3 max-w-2xl">
            Browse every tipper, excavator, crusher aggregate, Spyder solid block, and Spyderzlink omni bus service with live availability and technical specifications.
          </p>
        </div>
      </section>

      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ServicesExplorer items={serialized} initialDivision={division} />
      </section>
    </PublicShell>
  );
}

export default function ServicesPage({
  searchParams,
}: {
  searchParams: Promise<{ division?: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-zinc-950 text-zinc-400 flex items-center justify-center">
          Loading Products &amp; Services...
        </div>
      }
    >
      <ServicesContent searchParams={searchParams} />
    </Suspense>
  );
}
