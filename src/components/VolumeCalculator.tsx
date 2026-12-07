"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Ruler, Layers, ArrowRight, Truck } from "lucide-react";
import { formatINR } from "@/lib/constants";
import type { CatalogItemDTO } from "@/components/admin/CatalogManager";

export function VolumeCalculator({ items }: { items: CatalogItemDTO[] }) {
  const router = useRouter();
  const [mode, setMode] = useState<"BLOCKS" | "SLAB">("BLOCKS");

  // Masonry wall inputs
  const [wallLength, setWallLength] = useState("40");
  const [wallHeight, setWallHeight] = useState("10");
  const [blockInch, setBlockInch] = useState<"4" | "6" | "8">("6");
  const [wastagePct, setWastagePct] = useState(5);

  // Concrete / Aggregate slab inputs
  const [slabLength, setSlabLength] = useState("30");
  const [slabWidth, setSlabWidth] = useState("25");
  const [slabDepthIn, setSlabDepthIn] = useState("5");

  const msandItem = items.find((i) => i.slug === "m-sand-manufactured");
  const psandItem = items.find((i) => i.slug === "p-sand-plastering");
  const agg20Item = items.find((i) => i.slug === "aggregate-20mm-chips");
  const blockItem = items.find((i) =>
    i.slug.includes(`spyder-solid-block-${blockInch}-inch`)
  );

  // Masonry calculations (400mm x 200mm block face ~ 0.861 sq.ft)
  const wallArea = Math.max(0, Number(wallLength) || 0) * Math.max(0, Number(wallHeight) || 0);
  const rawBlocks = wallArea / 0.861;
  const totalBlocks = Math.ceil(rawBlocks * (1 + wastagePct / 100));
  const mortarPSandUnits = Math.max(
    1,
    Math.ceil((wallArea * (Number(blockInch) / 12) * 0.25) / 100)
  );
  const blockUnitPrice = blockItem?.price ?? (blockInch === "4" ? 34 : blockInch === "8" ? 58 : 46);
  const psandUnitPrice = psandItem?.price ?? 4600;
  const masonryEstimate = totalBlocks * blockUnitPrice + mortarPSandUnits * psandUnitPrice;

  // Slab / Footing concrete mix calculations (1:1.5:3 nominal volumetric ratio)
  const wetCft =
    Math.max(0, Number(slabLength) || 0) *
    Math.max(0, Number(slabWidth) || 0) *
    (Math.max(0, Number(slabDepthIn) || 0) / 12);
  const dryCft = wetCft * 1.54 * (1 + wastagePct / 100);
  const msandCft = dryCft * (1.5 / 5.5);
  const agg20Cft = dryCft * (3 / 5.5);
  const msandUnits = Math.max(1, Math.ceil(msandCft / 100));
  const agg20Units = Math.max(1, Math.ceil(agg20Cft / 100));
  const tipperLoads = Math.max(1, Math.ceil((msandUnits + agg20Units) / 4));
  const slabEstimate =
    msandUnits * (msandItem?.price ?? 4200) +
    agg20Units * (agg20Item?.price ?? 3400);

  function sendWallQuote() {
    const params = new URLSearchParams({
      division: "BLOCKS",
      item: `${totalBlocks} x Spyder ${blockInch}" Solid Blocks + ${mortarPSandUnits} Unit(s) P-Sand`,
      qty: `${wallArea.toFixed(0)} sq.ft wall (${wastagePct}% margin)`,
      estimate: String(Math.round(masonryEstimate)),
    });
    router.push(`/contact?${params.toString()}`);
  }

  function sendSlabQuote() {
    const params = new URLSearchParams({
      division: "CRUSHER",
      item: `${msandUnits} Unit(s) M-Sand + ${agg20Units} Unit(s) 20mm Aggregate Chips`,
      qty: `${wetCft.toFixed(0)} CFT concrete (~${tipperLoads} Tipper load(s))`,
      estimate: String(Math.round(slabEstimate)),
    });
    router.push(`/contact?${params.toString()}`);
  }

  return (
    <section className="rounded-xl border border-slate-200 bg-slate-50 p-6 sm:p-8 space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-amber-700 font-semibold">
            Engineering Utility
          </p>
          <h2 className="font-display text-2xl font-bold text-slate-950 mt-1">
            Volume-to-Load Material Calculator
          </h2>
          <p className="text-xs text-slate-600 mt-1">
            Calculate exact Spyder Solid Blocks, M-Sand, P-Sand, 20mm Chips, and tipper loads from your site dimensions.
          </p>
        </div>

        <div className="inline-flex rounded-lg border border-slate-200 bg-white p-1 self-start">
          <button
            type="button"
            onClick={() => setMode("BLOCKS")}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-md text-xs font-semibold cursor-pointer transition-colors ${
              mode === "BLOCKS"
                ? "bg-slate-900 text-white"
                : "text-slate-600 hover:text-slate-950"
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            Wall &amp; Solid Blocks
          </button>
          <button
            type="button"
            onClick={() => setMode("SLAB")}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-md text-xs font-semibold cursor-pointer transition-colors ${
              mode === "SLAB"
                ? "bg-slate-900 text-white"
                : "text-slate-600 hover:text-slate-950"
            }`}
          >
            <Ruler className="w-3.5 h-3.5" />
            Slab &amp; Aggregates
          </button>
        </div>
      </div>

      {mode === "BLOCKS" ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 bg-white p-5 rounded-xl border border-slate-200">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Total Wall Length (ft)
              </label>
              <input
                type="number"
                min="1"
                value={wallLength}
                onChange={(e) => setWallLength(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:outline-none focus:border-slate-900"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Wall Height (ft)
              </label>
              <input
                type="number"
                min="1"
                value={wallHeight}
                onChange={(e) => setWallHeight(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:outline-none focus:border-slate-900"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Spyder Solid Block Thickness
              </label>
              <select
                value={blockInch}
                onChange={(e) => setBlockInch(e.target.value as "4" | "6" | "8")}
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:outline-none focus:border-slate-900"
              >
                <option value="4">4 Inch (400 x 100 x 200 mm)</option>
                <option value="6">6 Inch (400 x 150 x 200 mm)</option>
                <option value="8">8 Inch (400 x 200 x 200 mm)</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Site Wastage Margin: {wastagePct}%
              </label>
              <input
                type="range"
                min="0"
                max="15"
                step="1"
                value={wastagePct}
                onChange={(e) => setWastagePct(Number(e.target.value))}
                className="w-full accent-slate-900 mt-2"
              />
            </div>
          </div>

          <div className="lg:col-span-5 rounded-xl bg-slate-900 text-white p-6 space-y-4">
            <div className="flex items-baseline justify-between border-b border-slate-800 pb-3">
              <span className="text-xs font-mono text-slate-400 uppercase">
                Estimated Material Cost
              </span>
              <span className="font-display text-2xl font-extrabold tabular-nums">
                {formatINR(masonryEstimate)}
              </span>
            </div>
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="rounded-lg bg-slate-950/60 border border-slate-800 p-3">
                <p className="font-display text-lg font-bold tabular-nums">
                  {totalBlocks}
                </p>
                <p className="text-[11px] text-slate-400">
                  {blockInch}&quot; Blocks
                </p>
              </div>
              <div className="rounded-lg bg-slate-950/60 border border-slate-800 p-3">
                <p className="font-display text-lg font-bold tabular-nums">
                  {mortarPSandUnits}
                </p>
                <p className="text-[11px] text-slate-400">Unit(s) P-Sand</p>
              </div>
              <div className="rounded-lg bg-slate-950/60 border border-slate-800 p-3">
                <p className="font-display text-lg font-bold tabular-nums">
                  {wallArea.toFixed(0)}
                </p>
                <p className="text-[11px] text-slate-400">Sq.ft Area</p>
              </div>
            </div>
            <button
              type="button"
              onClick={sendWallQuote}
              className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-white hover:bg-slate-100 text-slate-950 font-semibold py-2.5 px-4 text-sm transition-colors cursor-pointer"
            >
              Send Block Calculation to Quote
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 bg-white p-5 rounded-xl border border-slate-200">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Slab / Footing Length (ft)
              </label>
              <input
                type="number"
                min="1"
                value={slabLength}
                onChange={(e) => setSlabLength(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:outline-none focus:border-slate-900"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Slab / Footing Width (ft)
              </label>
              <input
                type="number"
                min="1"
                value={slabWidth}
                onChange={(e) => setSlabWidth(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:outline-none focus:border-slate-900"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Thickness / Depth (inches)
              </label>
              <input
                type="number"
                min="1"
                value={slabDepthIn}
                onChange={(e) => setSlabDepthIn(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:outline-none focus:border-slate-900"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Spillage Margin: {wastagePct}%
              </label>
              <input
                type="range"
                min="0"
                max="15"
                step="1"
                value={wastagePct}
                onChange={(e) => setWastagePct(Number(e.target.value))}
                className="w-full accent-slate-900 mt-2"
              />
            </div>
          </div>

          <div className="lg:col-span-5 rounded-xl bg-slate-900 text-white p-6 space-y-4">
            <div className="flex items-baseline justify-between border-b border-slate-800 pb-3">
              <span className="text-xs font-mono text-slate-400 uppercase">
                Estimated Aggregate Cost
              </span>
              <span className="font-display text-2xl font-extrabold tabular-nums">
                {formatINR(slabEstimate)}
              </span>
            </div>
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="rounded-lg bg-slate-950/60 border border-slate-800 p-3">
                <p className="font-display text-lg font-bold tabular-nums">
                  {msandUnits}
                </p>
                <p className="text-[11px] text-slate-400">Unit(s) M-Sand</p>
              </div>
              <div className="rounded-lg bg-slate-950/60 border border-slate-800 p-3">
                <p className="font-display text-lg font-bold tabular-nums">
                  {agg20Units}
                </p>
                <p className="text-[11px] text-slate-400">Unit(s) 20mm</p>
              </div>
              <div className="rounded-lg bg-slate-950/60 border border-slate-800 p-3">
                <p className="font-display text-lg font-bold tabular-nums inline-flex items-center gap-1">
                  <Truck className="w-4 h-4 text-amber-400" />
                  {tipperLoads}
                </p>
                <p className="text-[11px] text-slate-400">Tipper Load(s)</p>
              </div>
            </div>
            <button
              type="button"
              onClick={sendSlabQuote}
              className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-white hover:bg-slate-100 text-slate-950 font-semibold py-2.5 px-4 text-sm transition-colors cursor-pointer"
            >
              Send Aggregate Calculation to Quote
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
