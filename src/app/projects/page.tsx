import { Suspense } from "react";
import { getProjects, getSiteSettings } from "@/lib/data";
import { PublicShell } from "@/components/PublicShell";
import { ProjectsShowcase } from "@/components/ProjectsShowcase";

async function ProjectsContent() {
  const [projects, settings] = await Promise.all([
    getProjects(),
    getSiteSettings(),
  ]);

  const serialized = projects.map((p) => ({
    id: p.id,
    slug: p.slug,
    title: p.title,
    client: p.client,
    location: p.location,
    division: p.division,
    duration: p.duration,
    metricLabel: p.metricLabel,
    metricValue: p.metricValue,
    summary: p.summary,
    scope: p.scope,
    imageUrl: p.imageUrl,
    featured: p.featured,
  }));

  return (
    <PublicShell settings={settings}>
      <section className="py-14 border-b border-slate-200 bg-slate-50 bg-light-grid">
        <div className="container-enterprise">
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-amber-700 font-semibold">
            Field Execution Proof
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-slate-950 mt-2">
            Completed Project Case Studies
          </h1>
          <p className="text-sm sm:text-base text-slate-600 mt-3 max-w-2xl">
            Verified infrastructure haulage, excavator earthworks, crusher aggregate supply, and Spyder Solid Block masonry deliveries across Tamil Nadu.
          </p>
        </div>
      </section>

      <section className="py-12 container-enterprise bg-white">
        <ProjectsShowcase projects={serialized} />
      </section>
    </PublicShell>
  );
}

export default function ProjectsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-white text-slate-500 flex items-center justify-center">
          Loading Project Case Studies...
        </div>
      }
    >
      <ProjectsContent />
    </Suspense>
  );
}
