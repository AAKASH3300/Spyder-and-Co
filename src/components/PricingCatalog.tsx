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
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
      {/* LEFT 8 COLS: LIVE RATE SCHEDULE */}
      <div className="xl:col-span-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-1.5">
            <button
              onClick={() => setDivision("ALL")}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold cursor-pointer transition-colors border ${
                division === "ALL"
                  ? "bg-slate-900 text-white border-slate-900"
                  : "bg-white border-slate-200 text-slate-700 hover:border-slate-300"
              }`}
            >
              All ({items.length})
            </button>
            {DIVISION_ORDER.map((key) => (
              <button
                key={key}
                onClick={() => setDivision(key)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold cursor-pointer transition-colors border ${
                  division === key
                    ? "bg-slate-900 text-white border-slate-900"
                    : "bg-white border-slate-200 text-slate-700 hover:border-slate-300"
                }`}
              >
                {DIVISIONS[key].shortLabel}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter items..."
              className="w-full rounded-lg bg-white border border-slate-300 pl-9 pr-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-slate-900"
            />
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-[11px] uppercase tracking-wider text-slate-500">
                  <th className="py-3.5 px-5">Product / Asset</th>
                  <th className="py-3.5 px-4">Division</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4">Rate (INR)</th>
                  <th className="py-3.5 px-5 text-right">Estimate</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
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
                      className="hover:bg-slate-50/80 transition-colors"
                    >
                      <td className="py-4 px-5">
                        <p className="font-semibold text-slate-950">
                          {item.name}
                        </p>
                        <p className="text-xs text-slate-500 mt-0.5">
                          {item.minOrder ? `Min: ${item.minOrder} • ` : ""}
                          {item.subCategory}
                        </p>
                      </td>
                      <td className="py-4 px-4">
                        <span
                          className={`inline-block text-[11px] font-medium px-2.5 py-0.5 rounded border ${
                            div?.badgeClass || "border-slate-200 text-slate-700"
                          }`}
                        >
                          {div?.shortLabel || item.division}
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <span
                          className={`inline-flex items-center gap-1.5 text-[11px] font-medium px-2.5 py-0.5 rounded border ${avail.badgeClass}`}
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${avail.dotClass}`}
                          />
                          {avail.label}
                        </span>
                      </td>
                      <td className="py-4 px-4 whitespace-nowrap">
                        <span className="text-base font-bold text-slate-950 tabular-nums">
                          {formatINR(item.price)}
                        </span>
                        <span className="text-xs text-slate-500 ml-1">
                          {item.unit}
                        </span>
                      </td>
                      <td className="py-4 px-5 text-right whitespace-nowrap">
                        <button
                          onClick={() => addToEstimate(item)}
                          className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold cursor-pointer transition-colors border ${
                            inCart
                              ? "bg-emerald-50 text-emerald-800 border-emerald-200"
                              : "bg-slate-900 hover:bg-slate-800 text-white border-slate-900"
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

      {/* RIGHT 4 COLS: STICKY PROJECT COST ESTIMATOR */}
      <aside
        id="estimator"
        className="xl:col-span-4 xl:sticky xl:top-28 rounded-xl border border-slate-200 bg-slate-50 p-6 shadow-sm space-y-5"
      >
        <div className="flex items-start justify-between gap-3 pb-4 border-b border-slate-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-slate-900 text-white flex items-center justify-center shrink-0">
              <Calculator className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <h2 className="font-display text-lg font-bold text-slate-950">
                Project Cost Estimator
              </h2>
              <p className="text-xs text-slate-500">
                Configure quantities for a quote
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-3 max-h-[380px] overflow-y-auto pr-1">
          {estimateLines.length === 0 ? (
            <p className="text-sm text-slate-500 py-8 text-center">
              Select &ldquo;Add&rdquo; on any item in the rate schedule to calculate your estimate.
            </p>
          ) : (
            estimateLines.map(({ item, qty }) => (
              <div
                key={item.id}
                className="rounded-lg border border-slate-200 bg-white p-3.5 space-y-2.5"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-semibold text-slate-950 text-xs">
                      {item.name}
                    </p>
                    <p className="text-[11px] text-slate-500">
                      {formatINR(item.price)} {item.unit}
                    </p>
                  </div>
                  <button
                    onClick={() => updateQty(item.id, 0)}
                    className="p-1 rounded text-slate-400 hover:text-rose-600 cursor-pointer"
                    title="Remove"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="flex items-center justify-between gap-2 pt-1 border-t border-slate-100">
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() =>
                        updateQty(
                          item.id,
                          qty - (item.division === "BLOCKS" ? 50 : 1)
                        )
                      }
                      className="w-7 h-7 rounded border border-slate-200 hover:bg-slate-100 flex items-center justify-center text-slate-700 cursor-pointer"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <input
                      type="number"
                      min="1"
                      value={qty}
                      onChange={(e) =>
                        updateQty(item.id, Math.max(1, Number(e.target.value) || 1))
                      }
                      className="w-16 rounded border border-slate-200 px-1.5 py-1 text-center text-xs font-semibold text-slate-900 tabular-nums focus:outline-none focus:border-slate-900"
                    />
                    <button
                      onClick={() =>
                        updateQty(
                          item.id,
                          qty + (item.division === "BLOCKS" ? 50 : 1)
                        )
                      }
                      className="w-7 h-7 rounded border border-slate-200 hover:bg-slate-100 flex items-center justify-center text-slate-700 cursor-pointer"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                  <p className="font-bold text-slate-950 text-sm tabular-nums">
                    {formatINR(item.price * qty)}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="pt-4 border-t border-slate-200 space-y-4">
          <div className="flex items-baseline justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Indicative Total
            </span>
            <span className="font-display text-2xl font-extrabold text-slate-950 tabular-nums">
              {formatINR(grandTotal)}
            </span>
          </div>

          <button
            onClick={proceedToEnquiry}
            disabled={estimateLines.length === 0}
            className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-slate-900 hover:bg-slate-800 disabled:opacity-50 text-white font-semibold px-5 py-3 text-sm transition-colors cursor-pointer"
          >
            Submit Estimate for Quote
            <ArrowRight className="w-4 h-4" />
          </button>

          <p className="text-[11px] text-slate-500 leading-relaxed">
            Excludes site-distance haulage adjustments &amp; applicable GST. Final formal quote issued by dispatch.
          </p>
        </div>
      </aside>
    </div>
  );
}
