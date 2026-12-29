"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Search, ArrowRight, CheckCircle2 } from "lucide-react";
import {
  DIVISIONS,
  DIVISION_ORDER,
  AVAILABILITY_META,
  parseSpecs,
  type DivisionKey,
  type AvailabilityStatus,
} from "@/lib/constants";
import type { PublicCatalogItem } from "@/components/admin/CatalogManager";

export function ServicesExplorer({
  items,
  initialDivision = "ALL",
}: {
  items: PublicCatalogItem[];
  initialDivision?: string;
}) {
  const [division, setDivision] = useState<string>(
    initialDivision in DIVISIONS ? initialDivision : "ALL"
  );
  const [query, setQuery] = useState("");

  const filtered = items.filter((item) => {
    const matchDiv = division === "ALL" || item.division === division;
    const q = query.trim().toLowerCase();
    const matchQuery =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.subCategory.toLowerCase().includes(q) ||
      item.shortDesc.toLowerCase().includes(q);
    return matchDiv && matchQuery;
  });

  return (
    <div className="space-y-8">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setDivision("ALL")}
            className={`px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer transition-colors border ${
              division === "ALL"
                ? "bg-slate-900 text-white border-slate-900"
                : "bg-white border-slate-200 text-slate-700 hover:border-slate-300"
            }`}
          >
            All Divisions ({items.length})
          </button>
          {DIVISION_ORDER.map((key) => (
            <button
              key={key}
              onClick={() => setDivision(key)}
              className={`px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer transition-colors border ${
                division === key
                  ? "bg-slate-900 text-white border-slate-900"
                  : "bg-white border-slate-200 text-slate-700 hover:border-slate-300"
              }`}
            >
              {DIVISIONS[key].shortLabel} (
              {items.filter((i) => i.division === key).length})
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search tipper, Volvo, M-Sand..."
            className="w-full rounded-lg bg-white border border-slate-300 pl-10 pr-4 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-slate-900"
          />
        </div>
      </div>

      {division !== "ALL" && division in DIVISIONS && (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 flex flex-col md:flex-row gap-6 items-center">
          <Image
            src={DIVISIONS[division as DivisionKey].defaultImage}
            alt={DIVISIONS[division as DivisionKey].label}
            width={800}
            height={500}
            className="w-full md:w-72 aspect-[16/10] object-contain rounded-lg border border-slate-200 bg-[#0B1120] shrink-0"
          />
          <div className="space-y-1.5">
            <p className="text-xs font-mono uppercase tracking-wider text-amber-700 font-semibold">
              {DIVISIONS[division as DivisionKey].code} •{" "}
              {DIVISIONS[division as DivisionKey].tagline}
            </p>
            <h2 className="font-display text-2xl font-bold text-slate-950">
              {DIVISIONS[division as DivisionKey].label}
            </h2>
            <p className="text-sm text-slate-600">
              {DIVISIONS[division as DivisionKey].description}
            </p>
          </div>
        </div>
      )}

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-12 text-center text-slate-500">
          No matching products or services found.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item, idx) => {
            const div = DIVISIONS[item.division as DivisionKey];
            const avail =
              AVAILABILITY_META[item.availability as AvailabilityStatus] ||
              AVAILABILITY_META.AVAILABLE;
            const specs = parseSpecs(item.specs);

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.22, delay: Math.min(idx * 0.02, 0.2) }}
                className="rounded-xl border border-slate-200 bg-white overflow-hidden flex flex-col justify-between hover:border-slate-400 transition-colors shadow-sm"
              >
                <div>
                  <div className="relative aspect-[16/10] bg-[#0B1120] border-b border-slate-200 overflow-hidden">
                    <Image
                      src={
                        item.imageUrl ||
                        div?.defaultImage ||
                        "/images/tipper-fleet.svg"
                      }
                      alt={item.name}
                      width={800}
                      height={500}
                      className={`w-full h-full ${item.imageUrl?.startsWith("/images/fleet/") ? "object-cover" : "object-contain"}`}
                    />
                    {item.imageUrl?.startsWith("/images/fleet/") && (
                      <span className="absolute bottom-2 left-2 rounded bg-slate-950/70 px-2 py-0.5 text-[10px] text-white">
                        Representative photo
                      </span>
                    )}
                    <div className="absolute top-3 right-3">
                      <span
                        className={`inline-flex items-center gap-1.5 text-[10px] font-semibold px-2.5 py-1 rounded border shadow-sm ${avail.badgeClass}`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${avail.dotClass}`}
                        />
                        {avail.label}
                      </span>
                    </div>
                  </div>

                  <div className="p-5 space-y-3">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-mono text-slate-500">
                          {item.subCategory}
                        </span>
                        <span
                          className={`text-[10px] font-medium px-2 py-0.5 rounded border ${
                            div?.badgeClass || "border-slate-200 text-slate-700"
                          }`}
                        >
                          {div?.shortLabel || item.division}
                        </span>
                      </div>
                      <h3 className="font-display text-lg font-bold text-slate-950 mt-1">
                        {item.name}
                      </h3>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {item.shortDesc}
                    </p>

                    <div className="pt-3 space-y-1.5 border-t border-slate-100">
                      {Object.entries(specs).map(([k, v]) => (
                        <div
                          key={k}
                          className="flex items-center justify-between text-xs gap-2"
                        >
                          <span className="text-slate-500 inline-flex items-center gap-1.5">
                            <CheckCircle2 className="w-3 h-3 text-amber-700 shrink-0" />
                            {k}
                          </span>
                          <span className="text-slate-800 font-medium text-right">
                            {v}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="px-5 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-3">
                  <p className="text-[11px] text-slate-500">
                    {item.minOrder ? `Min: ${item.minOrder}` : item.unit}
                  </p>
                  <Link
                    href={`/contact?division=${item.division}&item=${encodeURIComponent(
                      item.name
                    )}`}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-semibold px-3.5 py-2 text-xs transition-colors"
                  >
                    Request Quote <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}
