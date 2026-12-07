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
  formatINR,
  parseSpecs,
  type DivisionKey,
  type AvailabilityStatus,
} from "@/lib/constants";
import type { CatalogItemDTO } from "@/components/admin/CatalogManager";

export function ServicesExplorer({
  items,
  initialDivision = "ALL",
}: {
  items: CatalogItemDTO[];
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
            className={`px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer transition-colors ${
              division === "ALL"
                ? "bg-amber-500 text-zinc-950"
                : "bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white"
            }`}
          >
            All Verticals ({items.length})
          </button>
          {DIVISION_ORDER.map((key) => (
            <button
              key={key}
              onClick={() => setDivision(key)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer transition-colors ${
                division === key
                  ? "bg-amber-500 text-zinc-950"
                  : "bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white"
              }`}
            >
              {DIVISIONS[key].shortLabel} (
              {items.filter((i) => i.division === key).length})
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search tipper, Volvo, M-Sand..."
            className="w-full rounded-xl bg-zinc-900 border border-zinc-800 pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-amber-500"
          />
        </div>
      </div>

      {division !== "ALL" && division in DIVISIONS && (
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 flex flex-col md:flex-row gap-6 items-center">
          <Image
            src={DIVISIONS[division as DivisionKey].defaultImage}
            alt={DIVISIONS[division as DivisionKey].label}
            width={800}
            height={500}
            className="w-full md:w-64 h-36 object-cover rounded-xl border border-zinc-800 bg-zinc-950 shrink-0"
          />
          <div className="space-y-2">
            <p className="text-xs font-mono text-amber-400">
              {DIVISIONS[division as DivisionKey].tagline}
            </p>
            <h2 className="font-display text-2xl font-bold text-white">
              {DIVISIONS[division as DivisionKey].label}
            </h2>
            <p className="text-sm text-zinc-400">
              {DIVISIONS[division as DivisionKey].description}
            </p>
          </div>
        </div>
      )}

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-12 text-center text-zinc-500">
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
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: Math.min(idx * 0.03, 0.25) }}
                className="rounded-2xl border border-zinc-800 bg-zinc-900/60 overflow-hidden flex flex-col justify-between hover:border-amber-500/40 transition-colors"
              >
                <div>
                  <div className="relative h-44 bg-zinc-950 border-b border-zinc-800 overflow-hidden">
                    <Image
                      src={item.imageUrl || div?.defaultImage || "/images/tipper-fleet.svg"}
                      alt={item.name}
                      width={800}
                      height={500}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-3 left-3 flex items-center gap-2">
                      <span
                        className={`text-[10px] font-semibold px-2.5 py-1 rounded-full border backdrop-blur-md ${
                          div?.badgeClass || "border-zinc-700 text-zinc-300"
                        }`}
                      >
                        {div?.shortLabel || item.division}
                      </span>
                    </div>
                    <div className="absolute top-3 right-3">
                      <span
                        className={`inline-flex items-center gap-1.5 text-[10px] font-semibold px-2.5 py-1 rounded-full border backdrop-blur-md ${avail.badgeClass}`}
                      >
                        <span className={`w-1.5 h-1.5 rounded-full ${avail.dotClass}`} />
                        {avail.label}
                      </span>
                    </div>
                  </div>

                  <div className="p-5 space-y-3">
                    <div>
                      <p className="text-[11px] font-mono text-zinc-500">
                        {item.subCategory}
                      </p>
                      <h3 className="font-display text-lg font-bold text-white mt-0.5">
                        {item.name}
                      </h3>
                    </div>
                    <p className="text-xs text-zinc-400 leading-relaxed">
                      {item.shortDesc}
                    </p>

                    <div className="pt-2 space-y-1.5 border-t border-zinc-800/80">
                      {Object.entries(specs).map(([k, v]) => (
                        <div
                          key={k}
                          className="flex items-center justify-between text-xs gap-2"
                        >
                          <span className="text-zinc-500 inline-flex items-center gap-1">
                            <CheckCircle2 className="w-3 h-3 text-amber-400/70" />
                            {k}
                          </span>
                          <span className="text-zinc-200 font-medium text-right">
                            {v}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="px-5 py-4 bg-zinc-950/70 border-t border-zinc-800 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xl font-bold text-amber-400">
                      {formatINR(item.price)}
                    </p>
                    <p className="text-[11px] text-zinc-500">
                      {item.unit} {item.minOrder ? `• Min: ${item.minOrder}` : ""}
                    </p>
                  </div>
                  <Link
                    href={`/contact?division=${item.division}&item=${encodeURIComponent(
                      item.name
                    )}`}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 font-semibold px-3.5 py-2 text-xs transition-colors"
                  >
                    Book / Quote <ArrowRight className="w-3.5 h-3.5" />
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
