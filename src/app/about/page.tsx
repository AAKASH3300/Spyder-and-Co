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
      <section className="py-16 lg:py-24 border-b border-zinc-900 bg-grid-industrial relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3.5 py-1 text-xs font-mono text-amber-300">
              <Award className="w-3.5 h-3.5" /> ABOUT SPYDER &amp; CO
            </span>
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-white leading-tight">
              Vertically Integrated from{" "}
              <span className="text-amber-400">Quarry &amp; Crusher</span> to{" "}
              <span className="text-amber-400">Site &amp; Highway</span>.
            </h1>
            <p className="text-base sm:text-lg text-zinc-400 leading-relaxed">
              Headquartered in Udumalpet, Tamil Nadu, <strong className="text-white">Spyder &amp; Co</strong> unites heavy earthmoving, tipper logistics, our own stone crusher plant, Spyder Construction Solid Blocks, and Spyderzlink express omni bus connectivity between Udumalpet and Chennai.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              icon: Mountain,
              title: "Own Stone Crusher Unit",
              desc: "Zero middlemen. We crush, hydro-wash, and grade our own M-Sand, P-Sand, 20mm, and 40mm blue metal chips for consistent concrete strength.",
            },
            {
              icon: Boxes,
              title: "Spyder Construction Blocks",
              desc: "Vibro-compacted 4\", 6\", and 8\" solid concrete blocks produced using our own graded aggregates and cured for crisp edges and durability.",
            },
            {
              icon: Truck,
              title: "Heavy Tipper Fleet",
              desc: "Tata Prima, Ashok Leyland Captain, and BharatBenz 6x4/8x4 tippers delivering bulk loads on schedule across Tamil Nadu.",
            },
            {
              icon: Hammer,
              title: "Excavators & Earthmoving",
              desc: "Volvo, Hitachi 210, JCB JS 140, and Hyundai 210 hydraulic excavators with experienced operators for quarry & civil works.",
            },
            {
              icon: Bus,
              title: "Spyderzlink Omni Bus",
              desc: "Reliable nightly AC Sleeper & Semi-Sleeper connectivity between Udumalpet and Chennai, alongside group coach charters.",
            },
            {
              icon: ShieldCheck,
              title: "Quality & Uptime Promise",
              desc: "In-house fleet maintenance, calibrated weighbridge dispatch, and transparent pricing configured directly by our operations desk.",
            },
          ].map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 space-y-3"
              >
                <div className="w-11 h-11 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-400 flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <h2 className="font-display text-xl font-bold text-white">
                  {card.title}
                </h2>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  {card.desc}
                </p>
              </div>
            );
          })}
        </div>

        <div className="rounded-3xl border border-zinc-800 bg-zinc-900/60 p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <h2 className="font-display text-2xl font-bold text-white">
              Ready to source materials, hire machinery, or book Spyderzlink?
            </h2>
            <p className="text-sm text-zinc-400">
              Explore live rates and use our interactive cost estimator, or send a direct enquiry to our Udumalpet operations desk.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/pricing"
              className="inline-flex items-center gap-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 font-semibold px-5 py-3 text-sm"
            >
              View Live Pricing <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl border border-zinc-700 hover:border-amber-500/40 text-white font-semibold px-5 py-3 text-sm"
            >
              Contact Us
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
        <div className="min-h-screen bg-zinc-950 text-zinc-400 flex items-center justify-center">
          Loading About Spyder &amp; Co...
        </div>
      }
    >
      <AboutContent />
    </Suspense>
  );
}
