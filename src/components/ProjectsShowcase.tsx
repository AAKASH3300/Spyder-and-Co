"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { MapPin, Clock, CheckCircle2, ArrowRight } from "lucide-react";
import { DIVISIONS, type DivisionKey } from "@/lib/constants";

export interface ProjectDTO {
  id: string;
  slug: string;
  title: string;
  client: string;
  location: string;
  division: string;
  duration: string;
  metricLabel: string;
  metricValue: string;
  summary: string;
  scope: string;
  imageUrl: string | null;
  featured: boolean;
}

const PROJECT_FILTERS: { key: string; label: string }[] = [
  { key: "ALL", label: "All Projects" },
  { key: "TRANSPORT", label: "Tipper Haulage" },
  { key: "EXCAVATOR", label: "Earthmoving" },
  { key: "CRUSHER", label: "Crusher Materials" },
  { key: "BLOCKS", label: "Solid Blocks" },
];

function parseScope(raw: string): string[] {
  try {
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed.map(String);
  } catch {
    // Ignore malformed JSON
  }
  return [];
}

export function ProjectsShowcase({ projects }: { projects: ProjectDTO[] }) {
  const [filter, setFilter] = useState("ALL");

  const visible = projects.filter(
    (p) => filter === "ALL" || p.division === filter
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap gap-2">
        {PROJECT_FILTERS.map((f) => (
          <button
            key={f.key}
            type="button"
            onClick={() => setFilter(f.key)}
            className={`px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer transition-colors border ${
              filter === f.key
                ? "bg-slate-900 text-white border-slate-900"
                : "bg-white border-slate-200 text-slate-700 hover:border-slate-300"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {visible.map((project) => {
          const div = DIVISIONS[project.division as DivisionKey];
          const scopeItems = parseScope(project.scope);

          return (
            <article
              key={project.id}
              className="rounded-xl border border-slate-200 bg-white overflow-hidden shadow-sm flex flex-col justify-between hover:border-slate-400 transition-colors"
            >
              <div>
                <div className="aspect-[16/10] bg-[#0B1120] border-b border-slate-200 overflow-hidden relative">
                  <Image
                    src={
                      project.imageUrl ||
                      div?.defaultImage ||
                      "/images/tipper-fleet.svg"
                    }
                    alt={project.title}
                    width={800}
                    height={500}
                    className="w-full h-full object-contain"
                  />
                  <div className="absolute top-3 left-3">
                    <span
                      className={`text-[10px] font-semibold px-2.5 py-1 rounded border shadow-xs ${
                        div?.badgeClass || "bg-white text-slate-800 border-slate-200"
                      }`}
                    >
                      {div?.shortLabel || project.division}
                    </span>
                  </div>
                </div>

                <div className="p-6 space-y-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 mb-1.5">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-amber-700" />
                        {project.location}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-amber-700" />
                        {project.duration}
                      </span>
                    </div>
                    <h2 className="font-display text-2xl font-bold text-slate-950">
                      {project.title}
                    </h2>
                    <p className="text-xs font-medium text-slate-500 mt-0.5">
                      Client: {project.client}
                    </p>
                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed">
                    {project.summary}
                  </p>

                  {scopeItems.length > 0 && (
                    <ul className="space-y-1.5 pt-2 border-t border-slate-100">
                      {scopeItems.map((line) => (
                        <li
                          key={line}
                          className="text-xs text-slate-700 flex items-start gap-2"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-amber-700 shrink-0 mt-0.5" />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>

              <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-4">
                <div>
                  <p className="text-[11px] font-mono uppercase text-slate-500">
                    {project.metricLabel}
                  </p>
                  <p className="font-display text-lg font-extrabold text-slate-950">
                    {project.metricValue}
                  </p>
                </div>
                <Link
                  href={`/contact?division=${project.division}&item=${encodeURIComponent(
                    `Similar to ${project.title}`
                  )}`}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-semibold px-4 py-2 text-xs transition-colors"
                >
                  Request Similar Scope <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
