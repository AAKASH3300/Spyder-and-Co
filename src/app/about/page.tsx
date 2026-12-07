import { Suspense } from "react";
import Link from "next/link";
import {
  ShieldCheck,
  Mountain,
  Truck,
  Boxes,
  Bus,
  Hammer,
  ArrowRight,
  Award,
} from "lucide-react";
import { getSiteSettings } from "@/lib/data";
import { PublicShell } from "@/components/PublicShell";

async function AboutContent() {
  const settings = await getSiteSettings();

  return (
    <PublicShell settings={settings}>
      <section className="py-16 lg:py-20 border-b border-slate-200 bg-slate-50 bg-light-grid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-2 rounded border border-slate-300 bg-white px-3 py-1 text-[11px] font-mono uppercase tracking-wider text-slate-700">
              <Award className="w-3.5 h-3.5 text-amber-700" /> Corporate Profile
            </span>
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-slate-950 leading-tight">
              Vertically Integrated from Quarry &amp; Crusher to Site &amp; Highway.
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              Headquartered in Udumalpet, Tamil Nadu, <strong className="text-slate-950">Spyder &amp; Co</strong> unifies heavy earthmoving, tipper logistics, our own stone crusher plant, Spyder Construction Solid Blocks, and Spyderzlink intercity omni bus connectivity between Udumalpet and Chennai.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 bg-white">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              icon: Mountain,
              title: "Own Stone Crusher Unit",
              desc: "Zero intermediary markups. We crush, hydro-wash, and grade our own M-Sand, P-Sand, 20mm, and 40mm granite chips for consistent structural strength.",
            },
            {
              icon: Boxes,
              title: "Spyder Construction Blocks",
              desc: "Vibro-compacted 4\", 6\", and 8\" solid concrete blocks produced using our own graded aggregates and cured for dimensional accuracy.",
            },
            {
              icon: Truck,
              title: "Heavy Tipper Fleet",
              desc: "Tata Prima, Ashok Leyland Captain, and BharatBenz 6x4/8x4 tippers delivering bulk loads reliably on schedule across Tamil Nadu.",
            },
            {
              icon: Hammer,
              title: "Excavators & Earthmoving",
              desc: "Volvo EC210, Hitachi 210, JCB JS 140, and Hyundai 210 hydraulic excavators with certified operators for quarry and civil infrastructure.",
            },
            {
              icon: Bus,
              title: "Spyderzlink Omni Bus",
              desc: "Punctual nightly AC Sleeper and Semi-Sleeper connectivity between Udumalpet and Chennai, plus dedicated group coach charters.",
            },
            {
              icon: ShieldCheck,
              title: "Quality & Uptime Standard",
              desc: "In-house fleet maintenance, calibrated weighbridge dispatch, and transparent pricing managed directly by our operations desk.",
            },
          ].map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                className="rounded-xl border border-slate-200 bg-white p-6 space-y-3 shadow-sm"
              >
                <div className="w-10 h-10 rounded-lg bg-slate-900 text-white flex items-center justify-center">
                  <Icon className="w-5 h-5 text-amber-400" />
                </div>
                <h2 className="font-display text-lg font-bold text-slate-950">
                  {card.title}
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {card.desc}
                </p>
              </div>
            );
          })}
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-900 text-white p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <h2 className="font-display text-2xl font-bold">
              Ready to source materials, hire machinery, or book Spyderzlink?
            </h2>
            <p className="text-sm text-slate-300">
              Review our published rate card and project cost estimator, or contact our Udumalpet operations desk directly.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/pricing"
              className="inline-flex items-center gap-2 rounded-lg bg-white hover:bg-slate-100 text-slate-950 font-semibold px-5 py-3 text-sm"
            >
              View Rate Card <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-600 hover:border-slate-400 text-white font-medium px-5 py-3 text-sm"
            >
              Contact Desk
            </Link>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}

export default function AboutPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-white text-slate-500 flex items-center justify-center">
          Loading Corporate Profile...
        </div>
      }
    >
      <AboutContent />
    </Suspense>
  );
}
