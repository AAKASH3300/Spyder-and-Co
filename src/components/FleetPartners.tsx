"use client";

import { useEffect, useState } from "react";

const OEM_PARTNERS = [
  { name: "TATA PRIMA", category: "Heavy Tippers" },
  { name: "ASHOK LEYLAND CAPTAIN", category: "Haulage Fleet" },
  { name: "BHARATBENZ", category: "Quarry Tippers" },
  { name: "VOLVO EC210", category: "Heavy Excavators" },
  { name: "HITACHI ZAXIS 210", category: "Earthmoving" },
  { name: "JCB JS 140", category: "Site Trenching" },
  { name: "HYUNDAI 210", category: "Quarry Operations" },
  { name: "IS 383 CRUSHER", category: "M-Sand & Aggregates" },
];

export function FleetPartners() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) {
        setActiveIndex((i) => (i + 1) % OEM_PARTNERS.length);
      }
    }, 1800);
    return () => window.clearInterval(timer);
  }, [paused]);

  return (
    <section
      className="border-b border-slate-200 bg-white py-10"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="container-enterprise space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-slate-500 font-semibold">
            Standardized Fleet OEMs &amp; Certified Quality Benchmarks
          </p>
          <p className="text-xs font-mono text-amber-700 font-semibold">
            {OEM_PARTNERS[activeIndex].name} — {OEM_PARTNERS[activeIndex].category}
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
          {OEM_PARTNERS.map((oem, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={oem.name}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`text-left rounded-lg border px-3.5 py-3 transition-all cursor-pointer ${
                  active
                    ? "border-slate-900 bg-slate-900 text-white shadow-sm"
                    : "border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300"
                }`}
              >
                <p className="font-display text-xs font-bold tracking-tight truncate">
                  {oem.name}
                </p>
                <p
                  className={`text-[10px] mt-0.5 truncate ${
                    active ? "text-slate-300" : "text-slate-500"
                  }`}
                >
                  {oem.category}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
