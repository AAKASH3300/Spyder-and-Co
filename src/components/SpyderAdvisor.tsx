"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Sparkles, X, Send, ArrowRight } from "lucide-react";
import { formatINR } from "@/lib/constants";

interface AdvisorRecommendation {
  id: string;
  name: string;
  division: string;
  price: number;
  unit: string;
  suggestedQty: number;
  subtotal: number;
  reason: string;
}

const QUICK_PROMPTS = [
  "Materials for 1,500 sq.ft house slab & 6-inch solid block walls",
  "Heavy excavation for rocky quarry clearing in Pollachi",
  "Spyderzlink AC Sleeper Udumalpet to Chennai for 3 passengers",
];

export function SpyderAdvisor() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{
    summary: string;
    recommendations: AdvisorRecommendation[];
    estimatedTotal: number;
  } | null>(null);

  async function askAdvisor(promptText: string) {
    const clean = promptText.trim();
    if (!clean) return;
    setLoading(true);
    try {
      const res = await fetch("/api/advisor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: clean }),
      });
      if (res.ok) {
        const data = await res.json();
        setResult(data);
      }
    } finally {
      setLoading(false);
    }
  }

  function sendToRfq() {
    if (!result || result.recommendations.length === 0) return;
    const summaryItems = result.recommendations
      .map((r) => `${r.name} (${r.suggestedQty} ${r.unit})`)
      .join(", ");
    const params = new URLSearchParams({
      division: result.recommendations[0].division,
      item: summaryItems,
      qty: `${result.recommendations.length} recommended item(s)`,
      estimate: String(Math.round(result.estimatedTotal)),
    });
    setOpen(false);
    router.push(`/contact?${params.toString()}`);
  }

  return (
    <div className="fixed bottom-5 right-5 z-40">
      {!open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex items-center gap-2.5 rounded-full bg-slate-900 hover:bg-slate-800 text-white font-semibold px-5 py-3 text-xs shadow-xl border border-slate-700 cursor-pointer transition-all"
        >
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span>Spyder Project Advisor</span>
        </button>
      ) : (
        <div className="w-[340px] sm:w-[400px] rounded-xl border border-slate-200 bg-white shadow-2xl overflow-hidden">
          <div className="bg-slate-900 text-white px-4 py-3.5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <div>
                <p className="font-display text-sm font-bold leading-none">
                  Spyder Project Advisor
                </p>
                <p className="text-[10px] text-slate-400 mt-0.5">
                  Instant fleet, crusher &amp; transit recommendations
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="p-1 rounded text-slate-400 hover:text-white cursor-pointer"
              aria-label="Close Advisor"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-4 space-y-4 max-h-[420px] overflow-y-auto">
            {!result && (
              <div className="space-y-2">
                <p className="text-xs font-medium text-slate-600">
                  Describe your jobsite or travel need, or choose an example:
                </p>
                <div className="space-y-1.5">
                  {QUICK_PROMPTS.map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => {
                        setQuery(p);
                        askAdvisor(p);
                      }}
                      className="w-full text-left text-xs rounded-lg border border-slate-200 bg-slate-50 hover:border-slate-900 px-3 py-2 text-slate-700 cursor-pointer transition-colors"
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {loading && (
              <p className="text-xs font-mono text-slate-500 py-4 text-center">
                Matching Spyder &amp; Co live catalog...
              </p>
            )}

            {result && !loading && (
              <div className="space-y-3">
                <p className="text-xs text-slate-700 font-medium">
                  {result.summary}
                </p>
                <div className="space-y-2">
                  {result.recommendations.map((rec) => (
                    <div
                      key={rec.id}
                      className="rounded-lg border border-slate-200 bg-slate-50 p-3 space-y-1"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-xs font-bold text-slate-950">
                          {rec.name}
                        </p>
                        <span className="text-xs font-bold text-slate-950 tabular-nums shrink-0">
                          {formatINR(rec.subtotal)}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500">
                        Qty: {rec.suggestedQty} ({rec.unit}) • {rec.reason}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="pt-2 border-t border-slate-200 flex items-center justify-between">
                  <div>
                    <p className="text-[10px] font-mono uppercase text-slate-500">
                      Indicative Total
                    </p>
                    <p className="font-display text-base font-extrabold text-slate-950 tabular-nums">
                      {formatINR(result.estimatedTotal)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={sendToRfq}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold px-3.5 py-2 cursor-pointer"
                  >
                    Send to Quote <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              askAdvisor(query);
            }}
            className="p-3 border-t border-slate-200 bg-slate-50 flex gap-2"
          >
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Ask for sand, blocks, excavator..."
              className="flex-1 rounded-lg bg-white border border-slate-300 px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-slate-900"
            />
            <button
              type="submit"
              disabled={loading}
              className="rounded-lg bg-slate-900 hover:bg-slate-800 text-white px-3 py-2 cursor-pointer disabled:opacity-50"
              aria-label="Ask Advisor"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
