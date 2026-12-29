import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { COMPANIES } from "@/lib/companies";
import { TiltCard } from "@/components/motion/TiltCard";

export function GroupCompanies() {
  return (
    <section id="companies" className="py-20 bg-slate-50 border-b border-slate-200">
      <div className="container-enterprise space-y-10">
        <div className="max-w-2xl">
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-amber-700 font-semibold">
            The Spyder &amp; Co Group
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-950 mt-1.5">
            One group, our family of companies
          </h2>
          <p className="text-sm text-slate-600 mt-3">
            Spyder &amp; Co is the parent company. Each business has its own team and contact desk.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
          {COMPANIES.map((company) => (
            <TiltCard
              key={company.slug}
              className="rounded-xl border border-slate-200 bg-white shadow-sm"
            >
              <Link href={`/companies/${company.slug}`} className="flex h-full flex-col gap-4 p-6">
                <div className="flex items-start justify-between gap-3">
                  <span
                    className={`w-14 h-14 rounded-xl flex items-center justify-center font-display text-xl font-extrabold shadow-[0_6px_0_rgba(15,23,42,0.18)] ${company.accent.mark}`}
                  >
                    {company.monogram}
                  </span>
                  {company.comingSoon && (
                    <span className="text-[10px] font-semibold uppercase tracking-wider rounded border border-slate-300 px-2 py-1 text-slate-500">
                      Coming soon
                    </span>
                  )}
                </div>
                <div className="space-y-1.5">
                  <p className={`text-[11px] font-mono uppercase tracking-wider font-semibold ${company.accent.text}`}>
                    {company.sector}
                  </p>
                  <h3 className="font-display text-lg font-bold text-slate-950 leading-snug">
                    {company.name}
                  </h3>
                  <p className="text-sm text-slate-600">{company.summary}</p>
                </div>
                <span className="mt-auto inline-flex items-center gap-1 text-xs font-semibold text-slate-900">
                  View company <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
