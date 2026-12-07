"use client";

import { useState } from "react";
import Link from "next/link";
import { Truck, Hammer, Check } from "lucide-react";
import {
  AVAILABILITY_META,
  formatINR,
  parseSpecs,
  type AvailabilityStatus,
} from "@/lib/constants";
import type { CatalogItemDTO } from "@/components/admin/CatalogManager";

export function FleetComparison({ items }: { items: CatalogItemDTO[] }) {
  const [group, setGroup] = useState<"EXCAVATOR" | "TRANSPORT">("EXCAVATOR");

  const candidates = items.filter((i) => i.division === group);
  const [selectedSlugs, setSelectedSlugs] = useState<string[]>([]);

  const activeItems =
    selectedSlugs.length > 0
      ? candidates.filter((c) => selectedSlugs.includes(c.slug))
      : candidates.slice(0, 3);

  function toggleSlug(slug: string) {
    setSelectedSlugs((prev) => {
      if (prev.includes(slug)) return prev.filter((s) => s !== slug);
      if (prev.length >= 3) return [...prev.slice(1), slug];
      return [...prev, slug];
    });
  }

  const allSpecKeys = Array.from(
    new Set(activeItems.flatMap((item) => Object.keys(parseSpecs(item.specs))))
  );

  return (
    <section className="rounded-xl border border-slate-200 bg-slate-50 p-6 sm:p-8 space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-amber-700 font-semibold">
            Jobsite Matching Matrix
          </p>
          <h2 className="font-display text-2xl font-bold text-slate-950 mt-1">
            Side-by-Side Fleet &amp; Machinery Comparison
          </h2>
          <p className="text-xs text-slate-600 mt-1">
            Compare operating weight, payload capacity, applications, and deployment rates before booking.
          </p>
        </div>

        <div className="inline-flex rounded-lg border border-slate-200 bg-white p-1 self-start">
          <button
            type="button"
            onClick={() => {
              setGroup("EXCAVATOR");
              setSelectedSlugs([]);
            }}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-md text-xs font-semibold cursor-pointer transition-colors ${
              group === "EXCAVATOR"
                ? "bg-slate-900 text-white"
                : "text-slate-600 hover:text-slate-950"
            }`}
          >
            <Hammer className="w-3.5 h-3.5" />
            Excavators
          </button>
          <button
            type="button"
            onClick={() => {
              setGroup("TRANSPORT");
              setSelectedSlugs([]);
            }}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-md text-xs font-semibold cursor-pointer transition-colors ${
              group === "TRANSPORT"
                ? "bg-slate-900 text-white"
                : "text-slate-600 hover:text-slate-950"
            }`}
          >
            <Truck className="w-3.5 h-3.5" />
            Heavy Tippers
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs text-slate-500 mr-1">Compare (up to 3):</span>
        {candidates.map((item) => {
          const checked = activeItems.some((a) => a.slug === item.slug);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => toggleSlug(item.slug)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border cursor-pointer transition-colors ${
                checked
                  ? "bg-slate-900 text-white border-slate-900"
                  : "bg-white text-slate-700 border-slate-200 hover:border-slate-300"
              }`}
            >
              {checked && <Check className="w-3 h-3 text-amber-400" />}
              {item.name}
            </button>
          );
        })}
      </div>

      <div className="rounded-xl border border-slate-200 bg-white overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50">
              <th className="py-3.5 px-4 text-xs font-mono uppercase tracking-wider text-slate-500 w-44">
                Specification
              </th>
              {activeItems.map((item) => (
                <th key={item.id} className="py-3.5 px-4 text-sm font-bold text-slate-950">
                  {item.name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            <tr>
              <td className="py-3 px-4 text-xs font-semibold text-slate-500">
                Base Rate
              </td>
              {activeItems.map((item) => (
                <td key={item.id} className="py-3 px-4 font-bold text-slate-950 tabular-nums">
                  {formatINR(item.price)}{" "}
                  <span className="text-xs font-normal text-slate-500">
                    {item.unit}
                  </span>
                </td>
              ))}
            </tr>
            <tr>
              <td className="py-3 px-4 text-xs font-semibold text-slate-500">
                Status
              </td>
              {activeItems.map((item) => {
                const avail =
                  AVAILABILITY_META[item.availability as AvailabilityStatus] ||
                  AVAILABILITY_META.AVAILABLE;
                return (
                  <td key={item.id} className="py-3 px-4">
                    <span
                      className={`inline-flex items-center gap-1.5 text-[11px] font-medium px-2.5 py-0.5 rounded border ${avail.badgeClass}`}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full ${avail.dotClass}`} />
                      {avail.label}
                    </span>
                  </td>
                );
              })}
            </tr>
            <tr>
              <td className="py-3 px-4 text-xs font-semibold text-slate-500">
                Minimum Engagement
              </td>
              {activeItems.map((item) => (
                <td key={item.id} className="py-3 px-4 text-xs text-slate-700">
                  {item.minOrder || "Standard Shift"}
                </td>
              ))}
            </tr>
            {allSpecKeys.map((key) => (
              <tr key={key}>
                <td className="py-3 px-4 text-xs font-semibold text-slate-500">
                  {key}
                </td>
                {activeItems.map((item) => {
                  const specs = parseSpecs(item.specs);
                  return (
                    <td key={item.id} className="py-3 px-4 text-xs text-slate-800">
                      {specs[key] || "—"}
                    </td>
                  );
                })}
              </tr>
            ))}
            <tr>
              <td className="py-3 px-4 text-xs font-semibold text-slate-500">
                Action
              </td>
              {activeItems.map((item) => (
                <td key={item.id} className="py-3 px-4">
                  <Link
                    href={`/contact?division=${item.division}&item=${encodeURIComponent(
                      item.name
                    )}`}
                    className="inline-block rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold px-3.5 py-2 transition-colors"
                  >
                    Book This Unit
                  </Link>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}
