"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Search,
  Calculator,
  Plus,
  Minus,
  Trash2,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import {
  DIVISIONS,
  DIVISION_ORDER,
  AVAILABILITY_META,
  formatINR,
  type DivisionKey,
  type AvailabilityStatus,
} from "@/lib/constants";
import type { CatalogItemDTO } from "@/components/admin/CatalogManager";

interface EstimateLine {
  item: CatalogItemDTO;
  qty: number;
}

export function PricingCatalog({
  items,
  initialDivision = "ALL",
}: {
  items: CatalogItemDTO[];
  initialDivision?: string;
}) {
  const router = useRouter();
  const [division, setDivision] = useState<string>(
    initialDivision in DIVISIONS ? initialDivision : "ALL"
  );
  const [query, setQuery] = useState("");
  const [estimateLines, setEstimateLines] = useState<EstimateLine[]>(() => {
    const msand = items.find((i) => i.slug === "m-sand-manufactured");
    const block6 = items.find((i) => i.slug === "spyder-solid-block-6-inch");
    const initial: EstimateLine[] = [];
    if (msand) initial.push({ item: msand, qty: 4 });
    if (block6) initial.push({ item: block6, qty: 500 });
    return initial;
  });

  const filtered = items.filter((item) => {
    const matchDiv = division === "ALL" || item.division === division;
    const q = query.trim().toLowerCase();
    const matchQ =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.subCategory.toLowerCase().includes(q);
    return matchDiv && matchQ;
  });

  function addToEstimate(item: CatalogItemDTO) {
    setEstimateLines((prev) => {
      const existing = prev.find((l) => l.item.id === item.id);
      if (existing) {
        return prev.map((l) =>
          l.item.id === item.id ? { ...l, qty: l.qty + 1 } : l
        );
      }
      const defaultQty = item.division === "BLOCKS" ? 200 : 1;
      return [...prev, { item, qty: defaultQty }];
    });
  }

  function updateQty(id: string, qty: number) {
    if (qty <= 0) {
      setEstimateLines((prev) => prev.filter((l) => l.item.id !== id));
      return;
    }
    setEstimateLines((prev) =>
      prev.map((l) => (l.item.id === id ? { ...l, qty } : l))
    );
  }

  const grandTotal = estimateLines.reduce(
    (sum, line) => sum + line.item.price * line.qty,
    0
  );

  function proceedToEnquiry() {
    if (estimateLines.length === 0) return;
    const summaryItems = estimateLines
      .map((l) => `${l.item.name} (${l.qty} ${l.item.unit})`)
      .join(", ");
    const primaryDiv = estimateLines[0].item.division;
    const params = new URLSearchParams({
      division: primaryDiv,
      item: summaryItems,
      qty: `${estimateLines.length} line item(s)`,
      estimate: String(Math.round(grandTotal)),
    });
    router.push(`/contact?${params.toString()}`);
  }

  return (
    <div className="space-y-14">
      {/* LIVE PRICING DIRECTORY */}
      <div className="space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setDivision("ALL")}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold cursor-pointer transition-colors ${
                division === "ALL"
                  ? "bg-amber-500 text-zinc-950"
                  : "bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white"
              }`}
            >
              All Rates ({items.length})
            </button>
            {DIVISION_ORDER.map((key) => (
              <button
                key={key}
                onClick={() => setDivision(key)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold cursor-pointer transition-colors ${
                  division === key
                    ? "bg-amber-500 text-zinc-950"
                    : "bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white"
                }`}
              >
                {DIVISIONS[key].shortLabel}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search material, tipper, block..."
              className="w-full rounded-xl bg-zinc-900 border border-zinc-800 pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-amber-500"
            />
          </div>
        </div>

        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-zinc-800 bg-zinc-950/70 text-[11px] uppercase tracking-wider text-zinc-400">
                  <th className="py-3.5 px-5">Product / Service</th>
                  <th className="py-3.5 px-4">Division</th>
                  <th className="py-3.5 px-4">Min Order</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4">Rate</th>
                  <th className="py-3.5 px-5 text-right">Estimate</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/80 text-sm">
                {filtered.map((item) => {
                  const div = DIVISIONS[item.division as DivisionKey];
                  const avail =
                    AVAILABILITY_META[
                      item.availability as AvailabilityStatus
                    ] || AVAILABILITY_META.AVAILABLE;
                  const inCart = estimateLines.some(
                    (l) => l.item.id === item.id
                  );

                  return (
                    <tr
                      key={item.id}
                      className="hover:bg-zinc-800/30 transition-colors"
                    >
                      <td className="py-4 px-5">
                        <p className="font-semibold text-white">{item.name}</p>
                        <p className="text-xs text-zinc-500 mt-0.5 line-clamp-1">
                          {item.shortDesc}
                        </p>
                      </td>
                      <td className="py-4 px-4">
                        <span
                          className={`inline-block text-[11px] px-2.5 py-1 rounded-full border ${
                            div?.badgeClass || "border-zinc-700 text-zinc-300"
                          }`}
                        >
                          {div?.shortLabel || item.division}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-xs text-zinc-400">
                        {item.minOrder || "—"}
                      </td>
                      <td className="py-4 px-4">
                        <span
                          className={`inline-flex items-center gap-1.5 text-[11px] px-2.5 py-0.5 rounded-full border ${avail.badgeClass}`}
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${avail.dotClass}`}
                          />
                          {avail.label}
                        </span>
                      </td>
                      <td className="py-4 px-4 whitespace-nowrap">
                        <span className="text-base font-bold text-amber-400">
                          {formatINR(item.price)}
                        </span>
                        <span className="text-xs text-zinc-500 ml-1">
                          {item.unit}
                        </span>
                      </td>
                      <td className="py-4 px-5 text-right whitespace-nowrap">
                        <button
                          onClick={() => addToEstimate(item)}
                          className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold cursor-pointer transition-colors ${
                            inCart
                              ? "bg-emerald-500/15 text-emerald-300 border border-emerald-500/30"
                              : "bg-zinc-800 hover:bg-amber-500 text-white hover:text-zinc-950"
                          }`}
                        >
                          {inCart ? (
                            <>
                              <CheckCircle2 className="w-3.5 h-3.5" /> Added
                            </>
                          ) : (
                            <>
                              <Plus className="w-3.5 h-3.5" /> Add
                            </>
                          )}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* INTERACTIVE MATERIAL & FLEET COST ESTIMATOR */}
      <div
        id="estimator"
        className="rounded-3xl border border-amber-500/30 bg-gradient-to-br from-zinc-900 via-zinc-950 to-zinc-900 p-6 sm:p-8 shadow-2xl"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-zinc-800">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-amber-500 text-zinc-950 flex items-center justify-center">
              <Calculator className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-display text-2xl font-bold text-white">
                Instant Material &amp; Fleet Cost Estimator
              </h2>
              <p className="text-xs text-zinc-400">
                Add items from the rate table above, customize quantities, and send directly for an official quote.
              </p>
            </div>
          </div>
          <div className="text-left md:text-right">
            <p className="text-xs uppercase tracking-wider text-zinc-500">
              Estimated Subtotal
            </p>
            <p className="font-display text-3xl font-bold text-amber-400">
              {formatINR(grandTotal)}
            </p>
          </div>
        </div>

        <div className="mt-6 space-y-3">
          {estimateLines.length === 0 ? (
            <p className="text-sm text-zinc-500 py-6 text-center">
              Click &ldquo;Add&rdquo; on any product or fleet item above to build your project estimate.
            </p>
          ) : (
            estimateLines.map(({ item, qty }) => (
              <div
                key={item.id}
                className="rounded-2xl border border-zinc-800 bg-zinc-950/80 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div>
                  <p className="font-semibold text-white text-sm">
                    {item.name}
                  </p>
                  <p className="text-xs text-zinc-500">
                    {formatINR(item.price)} {item.unit}
                  </p>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-4">
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() =>
                        updateQty(
                          item.id,
                          qty - (item.division === "BLOCKS" ? 50 : 1)
                        )
                      }
                      className="w-8 h-8 rounded-lg border border-zinc-800 hover:border-zinc-700 bg-zinc-900 flex items-center justify-center text-zinc-300 cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <input
                      type="number"
                      min="1"
                      value={qty}
                      onChange={(e) =>
                        updateQty(item.id, Math.max(1, Number(e.target.value) || 1))
                      }
                      className="w-20 rounded-lg bg-zinc-900 border border-zinc-800 px-2 py-1.5 text-center text-sm font-semibold text-white focus:outline-none focus:border-amber-500"
                    />
                    <button
                      onClick={() =>
                        updateQty(
                          item.id,
                          qty + (item.division === "BLOCKS" ? 50 : 1)
                        )
                      }
                      className="w-8 h-8 rounded-lg border border-zinc-800 hover:border-zinc-700 bg-zinc-900 flex items-center justify-center text-zinc-300 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <p className="w-28 text-right font-bold text-amber-400 text-sm">
                    {formatINR(item.price * qty)}
                  </p>

                  <button
                    onClick={() => updateQty(item.id, 0)}
                    className="p-2 rounded-lg text-zinc-500 hover:text-rose-400 cursor-pointer"
                    title="Remove"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="mt-6 pt-6 border-t border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-xs text-zinc-500">
            * Indicative base rates from our Udumalpet crusher &amp; fleet desk. Final quote confirms delivery distance &amp; GST.
          </p>
          <button
            onClick={proceedToEnquiry}
            disabled={estimateLines.length === 0}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-50 text-zinc-950 font-bold px-6 py-3 text-sm transition-colors cursor-pointer shrink-0"
          >
            Send Estimate as Enquiry
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
