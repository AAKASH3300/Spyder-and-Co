"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Truck,
  Hammer,
  Mountain,
  Boxes,
  Bus,
  CheckCircle2,
  Calculator,
  MapPin,
  Clock,
  RotateCw,
  ShieldCheck,
} from "lucide-react";
import { TextReveal } from "@/components/motion/TextReveal";
import { Reveal } from "@/components/motion/Reveal";
import { FleetPartners } from "@/components/FleetPartners";
import { FaqAccordion } from "@/components/FaqAccordion";
import { ServingCorridor } from "@/components/ServingCorridor";
import { ClientReviews } from "@/components/ClientReviews";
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

const DIVISION_TAB_LABELS: Record<DivisionKey, string> = {
  TRANSPORT: "Tippers",
  EXCAVATOR: "Excavators",
  CRUSHER: "Crusher",
  BLOCKS: "Blocks",
  BUS: "Spyderzlink",
};

const DIVISION_ICONS: Record<DivisionKey, React.ComponentType<{ className?: string }>> = {
  TRANSPORT: Truck,
  EXCAVATOR: Hammer,
  CRUSHER: Mountain,
  BLOCKS: Boxes,
  BUS: Bus,
};

export function HomeShowcase({
  items,
  settings,
}: {
  items: CatalogItemDTO[];
  settings: Record<string, string>;
}) {
  const [activeDivision, setActiveDivision] = useState<DivisionKey>("TRANSPORT");

  const activeMeta = DIVISIONS[activeDivision];
  const activeItems = items.filter((i) => i.division === activeDivision);
  const featuredItems = items.filter((i) => i.featured).slice(0, 6);

  function replayIntro() {
    window.dispatchEvent(new CustomEvent("spyder:replay-intro"));
  }

  return (
    <div className="overflow-x-hidden bg-white">
      {/* EXECUTIVE HERO SECTION */}
      <section className="bg-[#0B1120] text-white border-b border-slate-800 bg-blueprint-grid relative">
        <div className="container-enterprise py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-7 space-y-6"
            >
              <div className="inline-flex items-center gap-2.5 text-[11px] font-mono uppercase tracking-[0.2em] text-slate-300 border border-slate-700 bg-slate-900/80 px-3.5 py-1.5 rounded">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                Spyder &amp; Co • Est. Infrastructure &amp; Mobility Group
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight text-white leading-[1.08]">
                <TextReveal>Integrated Infrastructure, Heavy Fleet &amp; Regional Transit.</TextReveal>
              </h1>

              <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed font-normal">
                From our <strong className="text-white font-semibold">own stone crusher unit</strong> and{" "}
                <strong className="text-white font-semibold">Spyder Construction Solid Blocks</strong> to{" "}
                <strong className="text-white font-semibold">Tata Prima, Captain &amp; BharatBenz tippers</strong>,{" "}
                <strong className="text-white font-semibold">Volvo &amp; Hitachi 210 excavators</strong>, and{" "}
                <strong className="text-white font-semibold">Spyderzlink Udumalpet ↔ Chennai</strong> luxury coaches.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href="/pricing"
                  className="inline-flex items-center gap-2 rounded-lg bg-white hover:bg-slate-100 text-slate-950 font-semibold px-6 py-3.5 text-sm transition-colors shadow-sm"
                >
                  View Rate Card &amp; Estimator
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-600 hover:border-slate-400 text-white font-medium px-6 py-3.5 text-sm transition-colors"
                >
                  Explore Fleet &amp; Materials
                </Link>
                <button
                  onClick={replayIntro}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 hover:border-slate-600 px-3.5 py-3.5 text-xs font-mono text-slate-400 hover:text-white transition-colors cursor-pointer"
                >
                  <RotateCw className="w-3.5 h-3.5" />
                  Intro
                </button>
              </div>
            </motion.div>

            {/* Right Blueprint Division Specification Deck */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="lg:col-span-5"
            >
              <div className="rounded-xl border border-slate-800 bg-slate-900/90 p-5 shadow-2xl space-y-4">
                <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 border-b border-slate-800 pb-3">
                  <span>{activeMeta.code} • TECHNICAL OVERVIEW</span>
                  <span className="text-emerald-400 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    ACTIVE OPERATIONS
                  </span>
                </div>

                <div className="rounded-lg overflow-hidden border border-slate-800 bg-[#0B1120]">
                  <Image
                    src={activeMeta.defaultImage}
                    alt={activeMeta.label}
                    width={800}
                    height={500}
                    className="w-full aspect-[16/10] object-contain"
                  />
                </div>

                <div className="space-y-1">
                  <p className="text-[11px] font-mono uppercase tracking-wider text-amber-500">
                    {activeMeta.tagline}
                  </p>
                  <h2 className="font-display text-lg font-bold text-white">
                    {activeMeta.label}
                  </h2>
                </div>

                <div className="grid grid-cols-5 gap-1.5 pt-1">
                  {DIVISION_ORDER.map((key) => {
                    const Icon = DIVISION_ICONS[key];
                    const active = key === activeDivision;
                    return (
                      <button
                        key={key}
                        onClick={() => setActiveDivision(key)}
                        className={`flex flex-col items-center justify-center gap-1 py-2.5 px-1 rounded-lg text-[10px] font-medium transition-colors cursor-pointer border ${
                          active
                            ? "bg-white text-slate-950 border-white font-semibold"
                            : "bg-slate-950/60 border-slate-800 text-slate-400 hover:text-white hover:border-slate-700"
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                        <span className="truncate max-w-full">
                          {DIVISION_TAB_LABELS[key]}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* INSTITUTIONAL METRICS STRIP */}
      <section className="border-b border-slate-200 bg-white">
        <div className="container-enterprise py-8 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { value: "Own Crusher", label: "Direct-from-Plant M-Sand, P-Sand & Chips" },
            { value: "210-Class", label: "Volvo, Hitachi, JS 140 & Hyundai Fleet" },
            { value: "Heavy Tippers", label: "Tata Prima, Captain & BharatBenz Haulage" },
            { value: "Udumalpet ↔ Chennai", label: "Daily Executive Spyderzlink Coaches" },
          ].map((stat) => (
            <div key={stat.value} className="border-l-2 border-slate-900 pl-4">
              <p className="font-display text-lg sm:text-xl font-bold text-slate-950">
                {stat.value}
              </p>
              <p className="text-xs text-slate-500 mt-0.5">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* OEM FLEET & QUALITY BENCHMARKS */}
      <FleetPartners />

      {/* INTERACTIVE 5-DIVISION PORTFOLIO */}
      <section className="py-20 bg-slate-50 border-b border-slate-200">
        <div className="container-enterprise">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-mono uppercase tracking-[0.2em] text-amber-700 font-semibold">
                Enterprise Capabilities
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-950 mt-1.5">
                Five Specialized Operating Divisions
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900 hover:text-amber-700 transition-colors"
            >
              View Full Portfolio &amp; Specs <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-4 mb-8">
            {DIVISION_ORDER.map((key) => {
              const Icon = DIVISION_ICONS[key];
              const active = key === activeDivision;
              return (
                <button
                  key={key}
                  onClick={() => setActiveDivision(key)}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all cursor-pointer border ${
                    active
                      ? "bg-slate-900 text-white border-slate-900 shadow-sm"
                      : "bg-white border-slate-200 text-slate-700 hover:border-slate-300 hover:text-slate-950"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {DIVISIONS[key].label}
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeDivision}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
              className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-5 space-y-5">
                  <div className="rounded-lg overflow-hidden border border-slate-200 bg-[#0B1120]">
                    <Image
                      src={activeMeta.defaultImage}
                      alt={activeMeta.label}
                      width={800}
                      height={500}
                      className="w-full aspect-[16/10] object-contain"
                    />
                  </div>
                  <div className="space-y-2">
                    <p className="text-xs font-mono uppercase tracking-wider text-amber-700 font-semibold">
                      {activeMeta.code} • {activeMeta.shortLabel}
                    </p>
                    <h3 className="font-display text-2xl font-bold text-slate-950">
                      {activeMeta.label}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {activeMeta.description}
                    </p>
                  </div>
                  <div className="grid grid-cols-2 gap-2.5 pt-2">
                    {activeMeta.highlights.map((tag) => (
                      <div
                        key={tag}
                        className="flex items-center gap-2 text-xs font-medium text-slate-700 bg-slate-50 border border-slate-200 rounded-lg px-3 py-2"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-amber-700 shrink-0" />
                        <span className="truncate">{tag}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {activeItems.slice(0, 4).map((item) => {
                    const avail =
                      AVAILABILITY_META[
                        item.availability as AvailabilityStatus
                      ] || AVAILABILITY_META.AVAILABLE;
                    const specs = parseSpecs(item.specs);
                    const firstSpecs = Object.entries(specs).slice(0, 2);

                    return (
                      <div
                        key={item.id}
                        className="rounded-lg border border-slate-200 bg-white p-5 flex flex-col justify-between hover:border-slate-400 transition-colors"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-2.5">
                            <span className="text-[11px] font-mono text-slate-500">
                              {item.subCategory}
                            </span>
                            <span
                              className={`inline-flex items-center gap-1.5 text-[10px] font-medium px-2 py-0.5 rounded border ${avail.badgeClass}`}
                            >
                              <span className={`w-1.5 h-1.5 rounded-full ${avail.dotClass}`} />
                              {avail.label}
                            </span>
                          </div>
                          <h4 className="font-display font-bold text-slate-950 text-base">
                            {item.name}
                          </h4>
                          <p className="text-xs text-slate-600 mt-1.5 line-clamp-2 leading-relaxed">
                            {item.shortDesc}
                          </p>
                          {firstSpecs.length > 0 && (
                            <div className="mt-3 pt-3 border-t border-slate-100 space-y-1.5">
                              {firstSpecs.map(([k, v]) => (
                                <div
                                  key={k}
                                  className="flex justify-between text-[11px]"
                                >
                                  <span className="text-slate-500">{k}</span>
                                  <span className="text-slate-800 font-medium">
                                    {v}
                                  </span>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>

                        <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                          <div>
                            <span className="text-lg font-bold text-slate-950 tabular-nums">
                              {formatINR(item.price)}
                            </span>
                            <span className="text-xs text-slate-500 ml-1">
                              {item.unit}
                            </span>
                          </div>
                          <Link
                            href={`/contact?division=${item.division}&item=${encodeURIComponent(
                              item.name
                            )}`}
                            className="text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 px-3 py-1.5 rounded-md transition-colors"
                          >
                            Request Quote
                          </Link>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* SPYDERZLINK EXECUTIVE ROUTE TIMETABLE */}
      <section className="py-20 bg-white border-b border-slate-200">
        <div className="container-enterprise">
          <div className="rounded-xl border border-slate-200 bg-slate-900 text-white overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-7 p-8 sm:p-10 space-y-5">
                <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.2em] text-sky-300 border border-slate-700 bg-slate-800/70 px-3 py-1 rounded">
                  <Bus className="w-3.5 h-3.5" />
                  Spyderzlink Passenger Division
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
                  Udumalpet ↔ Chennai Daily Express
                </h2>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
                  Overnight AC Sleeper and Semi-Sleeper coaches operating daily between Udumalpet and Chennai, with dedicated private coach charters for corporate and group travel.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="rounded-lg border border-slate-700 bg-slate-950/60 p-4">
                    <p className="text-[11px] font-mono uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-amber-500" /> Udumalpet → Chennai
                    </p>
                    <p className="text-sm font-semibold text-white mt-1.5 flex items-center gap-2">
                      <Clock className="w-4 h-4 text-sky-400 shrink-0" />
                      {settings.busDepartureUdumalpet || "08:30 PM Daily"}
                    </p>
                  </div>
                  <div className="rounded-lg border border-slate-700 bg-slate-950/60 p-4">
                    <p className="text-[11px] font-mono uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-amber-500" /> Chennai → Udumalpet
                    </p>
                    <p className="text-sm font-semibold text-white mt-1.5 flex items-center gap-2">
                      <Clock className="w-4 h-4 text-sky-400 shrink-0" />
                      {settings.busDepartureChennai || "09:00 PM Daily"}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 pt-2">
                  <Link
                    href="/contact?division=BUS&item=Spyderzlink%20Seat%20Booking"
                    className="inline-flex items-center gap-2 rounded-lg bg-white hover:bg-slate-100 text-slate-950 font-semibold px-5 py-3 text-sm transition-colors"
                  >
                    Reserve Seats / Charter
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  {settings.busBookingUrl && (
                    <a
                      href={settings.busBookingUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg border border-slate-600 text-white hover:bg-slate-800 font-medium px-5 py-3 text-sm transition-colors"
                    >
                      Ticket Booking Portal
                    </a>
                  )}
                </div>
              </div>

              <div className="lg:col-span-5 bg-[#0B1120] border-t lg:border-t-0 lg:border-l border-slate-800 flex items-center justify-center p-6">
                <Image
                  src="/images/spyderzlink-bus.svg"
                  alt="Spyderzlink Luxury Omni Bus"
                  width={800}
                  height={500}
                  className="w-full h-auto rounded-lg border border-slate-800"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED LIVE RATE SCHEDULE */}
      <section className="py-20 bg-slate-50">
        <div className="container-enterprise">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-mono uppercase tracking-[0.2em] text-amber-700 font-semibold">
                Published Rate Schedule
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-950 mt-1.5">
                Standard Materials &amp; Fleet Pricing
              </h2>
            </div>
            <Link
              href="/pricing#estimator"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white hover:border-slate-900 text-slate-900 font-semibold px-4 py-2.5 text-sm transition-colors shadow-sm"
            >
              <Calculator className="w-4 h-4 text-amber-700" />
              Open Project Cost Estimator
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {featuredItems.map((item) => {
              const div = DIVISIONS[item.division as DivisionKey];
              return (
                <div
                  key={item.id}
                  className="rounded-xl border border-slate-200 bg-white p-6 flex flex-col justify-between hover:border-slate-400 transition-colors shadow-sm"
                >
                  <div>
                    <span
                      className={`inline-block text-[11px] font-medium px-2.5 py-0.5 rounded border mb-3 ${
                        div?.badgeClass || "border-slate-200 text-slate-700"
                      }`}
                    >
                      {div?.shortLabel || item.division}
                    </span>
                    <h3 className="font-display text-lg font-bold text-slate-950">
                      {item.name}
                    </h3>
                    <p className="text-sm text-slate-600 mt-2 line-clamp-2 leading-relaxed">
                      {item.shortDesc}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                    <div>
                      <span className="text-2xl font-bold text-slate-950 tabular-nums">
                        {formatINR(item.price)}
                      </span>
                      <span className="text-xs text-slate-500 ml-1.5">
                        {item.unit}
                      </span>
                    </div>
                    <Link
                      href={`/pricing?division=${item.division}`}
                      className="text-xs font-semibold text-slate-900 hover:text-amber-700 inline-flex items-center gap-1"
                    >
                      Estimate <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Enterprise Quality & Direct Dispatch Banner */}
          <Reveal className="mt-14 rounded-xl border border-slate-200 bg-white p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-lg bg-slate-900 text-white flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5 text-amber-400" />
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-slate-950">
                  Need Custom Bulk Contracts or Site Deployment?
                </h3>
                <p className="text-sm text-slate-600 mt-1">
                  Speak directly with our Udumalpet operations desk for project-scale aggregate supply, long-term tipper/excavator contracts, or Spyderzlink group bookings.
                </p>
              </div>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-semibold px-5 py-3 text-sm shrink-0 transition-colors"
            >
              Contact Operations Desk <ArrowRight className="w-4 h-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      <ClientReviews />
      <FaqAccordion />
      <ServingCorridor />
    </div>
  );
}
