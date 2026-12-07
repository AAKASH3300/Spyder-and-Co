import { Suspense } from "react";
import { getCatalogItems, getSiteSettings } from "@/lib/data";
import { PublicShell } from "@/components/PublicShell";
import { ServicesExplorer } from "@/components/ServicesExplorer";
import { FleetComparison } from "@/components/FleetComparison";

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
      <section className="py-14 border-b border-slate-200 bg-slate-50 bg-light-grid">
        <div className="container-enterprise">
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-amber-700 font-semibold">
            Spyder &amp; Co Portfolio
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-slate-950 mt-2">
            Products, Machinery &amp; Fleet
          </h1>
          <p className="text-sm sm:text-base text-slate-600 mt-3 max-w-2xl">
            Browse every tipper, excavator, crusher aggregate, Spyder solid block, and Spyderzlink omni bus service with live availability and technical specifications.
          </p>
        </div>
      </section>

      <section className="py-12 container-enterprise bg-white space-y-14">
        <ServicesExplorer items={serialized} initialDivision={division} />
        <FleetComparison items={serialized} />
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
        <div className="min-h-screen bg-white text-slate-500 flex items-center justify-center">
          Loading Divisions &amp; Fleet...
        </div>
      }
    >
      <ServicesContent searchParams={searchParams} />
    </Suspense>
  );
}
