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
  Sparkles,
  RotateCw,
} from "lucide-react";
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
    <div className="overflow-x-hidden">
      {/* HERO SECTION */}
      <section className="relative pt-14 pb-20 lg:pt-20 lg:pb-28 border-b border-zinc-900 bg-grid-industrial">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(245,158,11,0.16),_transparent_55%)] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-7 space-y-6"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3.5 py-1.5 text-xs font-mono text-amber-300">
                <Sparkles className="w-3.5 h-3.5" />
                OWN CRUSHER • HEAVY FLEET • SPYDERZLINK OMNI BUS
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.08]">
                Powering Infrastructure.{" "}
                <span className="bg-gradient-to-r from-amber-400 via-orange-400 to-yellow-300 bg-clip-text text-transparent">
                  Connecting Cities.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-zinc-400 max-w-2xl leading-relaxed">
                <strong className="text-zinc-200">Spyder &amp; Co</strong> integrates{" "}
                <span className="text-zinc-200">Tata Prima, Captain &amp; BharatBenz tippers</span>,{" "}
                <span className="text-zinc-200">Volvo, Hitachi 210, JS 140 &amp; Hyundai 210 excavators</span>,{" "}
                our <span className="text-zinc-200">own stone crusher unit</span> (M-Sand, P-Sand, 20mm &amp; 40mm chips),{" "}
                <span className="text-zinc-200">Spyder Construction Solid Blocks</span>, and{" "}
                <span className="text-cyan-300">Spyderzlink Udumalpet ↔ Chennai</span> omni buses.
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/pricing"
                  className="inline-flex items-center gap-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold px-6 py-3.5 text-sm shadow-[0_0_30px_rgba(245,158,11,0.25)] transition-all"
                >
                  View Live Pricing &amp; Estimator
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 rounded-xl border border-zinc-700 hover:border-amber-500/50 bg-zinc-900/80 text-white font-semibold px-6 py-3.5 text-sm transition-colors"
                >
                  Explore Fleet &amp; Products
                </Link>
                <button
                  onClick={replayIntro}
                  className="inline-flex items-center gap-2 rounded-xl border border-zinc-800 hover:border-zinc-700 bg-zinc-950 px-4 py-3.5 text-xs font-mono text-zinc-400 hover:text-amber-400 transition-colors cursor-pointer"
                >
                  <RotateCw className="w-3.5 h-3.5" />
                  Replay S-P-Y-D-E-R Intro
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-zinc-800/80">
                {[
                  { value: "Own Unit", label: "Stone Crusher & Yard" },
                  { value: "210-Class", label: "Volvo & Hitachi Fleet" },
                  { value: "24/7", label: "Bulk Tipper Logistics" },
                  { value: "Daily AC", label: "Udumalpet ↔ Chennai" },
                ].map((stat) => (
                  <div key={stat.label}>
                    <p className="font-display text-xl font-bold text-amber-400">
                      {stat.value}
                    </p>
                    <p className="text-xs text-zinc-500">{stat.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right Interactive Division Quick Deck */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="lg:col-span-5"
            >
              <div className="rounded-3xl border border-zinc-800 bg-zinc-900/80 backdrop-blur-xl p-5 shadow-2xl space-y-4">
                <div className="flex items-center justify-between text-xs font-mono text-zinc-400">
                  <span>SPYDER 5-DIVISION DECK</span>
                  <span className="text-emerald-400 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    LIVE RATES ACTIVE
                  </span>
                </div>

                <div className="relative rounded-2xl overflow-hidden border border-zinc-800 bg-zinc-950 aspect-[16/10]">
                  <Image
                    src={activeMeta.defaultImage}
                    alt={activeMeta.label}
                    width={800}
                    height={500}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-zinc-950 via-zinc-950/75 to-transparent p-4">
                    <p className="text-xs font-mono text-amber-400">
                      {activeMeta.tagline}
                    </p>
                    <p className="text-lg font-bold text-white">
                      {activeMeta.label}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-5 gap-1.5">
                  {DIVISION_ORDER.map((key) => {
                    const Icon = DIVISION_ICONS[key];
                    const active = key === activeDivision;
                    return (
                      <button
                        key={key}
                        onClick={() => setActiveDivision(key)}
                        className={`flex flex-col items-center justify-center gap-1 py-2.5 px-1 rounded-xl text-[10px] font-semibold transition-all cursor-pointer ${
                          active
                            ? "bg-amber-500 text-zinc-950 shadow-lg"
                            : "bg-zinc-950 border border-zinc-800 text-zinc-400 hover:text-white"
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                        <span className="truncate max-w-full">
                          {DIVISIONS[key].shortLabel.split(" ")[0]}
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

      {/* INTERACTIVE 5 VERTICALS EXPLORER */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-mono uppercase tracking-widest text-amber-400">
              Our Core Capabilities
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mt-1">
              Five Divisions Under One Roof
            </h2>
          </div>
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-400 hover:text-amber-300"
          >
            Full Catalog &amp; Specs <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="flex flex-wrap gap-2 mb-8">
          {DIVISION_ORDER.map((key) => {
            const Icon = DIVISION_ICONS[key];
            const active = key === activeDivision;
            return (
              <button
                key={key}
                onClick={() => setActiveDivision(key)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                  active
                    ? "bg-amber-500 text-zinc-950 shadow-[0_0_24px_rgba(245,158,11,0.25)]"
                    : "bg-zinc-900 border border-zinc-800 text-zinc-300 hover:border-zinc-700 hover:text-white"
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
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.28 }}
            className="rounded-3xl border border-zinc-800 bg-zinc-900/50 p-6 sm:p-8"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5 space-y-4">
                <div className="rounded-2xl overflow-hidden border border-zinc-800 bg-zinc-950">
                  <Image
                    src={activeMeta.defaultImage}
                    alt={activeMeta.label}
                    width={800}
                    height={500}
                    className="w-full h-56 object-cover"
                  />
                </div>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  {activeMeta.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {activeMeta.highlights.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1.5 text-xs px-3 py-1 rounded-full bg-zinc-950 border border-zinc-800 text-zinc-300"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-amber-400" />
                      {tag}
                    </span>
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
                      className="rounded-2xl border border-zinc-800 bg-zinc-950/80 p-5 flex flex-col justify-between hover:border-amber-500/40 transition-colors"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <span className="text-[11px] font-mono text-zinc-500">
                            {item.subCategory}
                          </span>
                          <span
                            className={`text-[10px] px-2 py-0.5 rounded-full border ${avail.badgeClass}`}
                          >
                            {avail.label}
                          </span>
                        </div>
                        <h3 className="font-display font-bold text-white text-base">
                          {item.name}
                        </h3>
                        <p className="text-xs text-zinc-400 mt-1.5 line-clamp-2">
                          {item.shortDesc}
                        </p>
                        {firstSpecs.length > 0 && (
                          <div className="mt-3 pt-3 border-t border-zinc-900 space-y-1">
                            {firstSpecs.map(([k, v]) => (
                              <div
                                key={k}
                                className="flex justify-between text-[11px]"
                              >
                                <span className="text-zinc-500">{k}</span>
                                <span className="text-zinc-300 font-medium">
                                  {v}
                                </span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="mt-4 pt-3 border-t border-zinc-900 flex items-center justify-between">
                        <div>
                          <span className="text-lg font-bold text-amber-400">
                            {formatINR(item.price)}
                          </span>
                          <span className="text-xs text-zinc-500 ml-1">
                            {item.unit}
                          </span>
                        </div>
                        <Link
                          href={`/contact?division=${item.division}&item=${encodeURIComponent(
                            item.name
                          )}`}
                          className="text-xs font-semibold text-white bg-zinc-800 hover:bg-amber-500 hover:text-zinc-950 px-3 py-1.5 rounded-lg transition-colors"
                        >
                          Enquire
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </section>

      {/* SPYDERZLINK ROUTE SPOTLIGHT */}
      <section className="py-16 border-y border-zinc-900 bg-zinc-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-cyan-500/25 bg-gradient-to-br from-zinc-900 via-zinc-950 to-cyan-950/30 p-6 sm:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-cyan-300 bg-cyan-500/10 border border-cyan-500/30 px-3 py-1 rounded-full">
                  <Bus className="w-3.5 h-3.5" />
                  Spyderzlink Intercity Omni Bus
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
                  Udumalpet ↔ Chennai Daily Express
                </h2>
                <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                  Travel comfortably overnight between Udumalpet and Chennai in our luxury AC Sleeper &amp; Semi-Sleeper coaches — plus full-bus private charters for corporate and family trips.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="rounded-2xl border border-zinc-800 bg-zinc-950/80 p-4">
                    <p className="text-xs font-mono text-cyan-400 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5" /> UDUMALPET → CHENNAI
                    </p>
                    <p className="text-sm font-semibold text-white mt-1.5 flex items-center gap-1.5">
                      <Clock className="w-4 h-4 text-amber-400" />
                      {settings.busDepartureUdumalpet || "08:30 PM Daily"}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-zinc-800 bg-zinc-950/80 p-4">
                    <p className="text-xs font-mono text-cyan-400 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5" /> CHENNAI → UDUMALPET
                    </p>
                    <p className="text-sm font-semibold text-white mt-1.5 flex items-center gap-1.5">
                      <Clock className="w-4 h-4 text-amber-400" />
                      {settings.busDepartureChennai || "09:00 PM Daily"}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 pt-2">
                  <Link
                    href="/contact?division=BUS&item=Spyderzlink%20Seat%20Booking"
                    className="inline-flex items-center gap-2 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-zinc-950 font-bold px-5 py-3 text-sm transition-colors"
                  >
                    Book / Enquire Seats
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  {settings.busBookingUrl && (
                    <a
                      href={settings.busBookingUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-cyan-500/40 text-cyan-300 hover:bg-cyan-500/10 font-semibold px-5 py-3 text-sm transition-colors"
                    >
                      Online Ticket Portal
                    </a>
                  )}
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-2xl overflow-hidden border border-cyan-500/20 bg-zinc-950 shadow-2xl">
                  <Image
                    src="/images/spyderzlink-bus.svg"
                    alt="Spyderzlink Luxury Omni Bus"
                    width={800}
                    height={500}
                    className="w-full h-auto object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED LIVE RATE CARDS + ESTIMATOR CTA */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-mono uppercase tracking-widest text-amber-400">
              Transparent Rate Card
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mt-1">
              Featured Materials &amp; Fleet Rates
            </h2>
          </div>
          <Link
            href="/pricing#estimator"
            className="inline-flex items-center gap-2 rounded-xl bg-amber-500/15 border border-amber-500/30 hover:bg-amber-500/25 text-amber-300 font-semibold px-4 py-2.5 text-sm transition-colors"
          >
            <Calculator className="w-4 h-4" />
            Launch Material Cost Estimator
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {featuredItems.map((item) => {
            const div = DIVISIONS[item.division as DivisionKey];
            return (
              <motion.div
                key={item.id}
                whileHover={{ y: -4 }}
                className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 flex flex-col justify-between hover:border-amber-500/40 transition-colors"
              >
                <div>
                  <span
                    className={`inline-block text-[11px] px-2.5 py-0.5 rounded-full border mb-3 ${
                      div?.badgeClass || "border-zinc-700 text-zinc-300"
                    }`}
                  >
                    {div?.shortLabel || item.division}
                  </span>
                  <h3 className="font-display text-lg font-bold text-white">
                    {item.name}
                  </h3>
                  <p className="text-sm text-zinc-400 mt-2 line-clamp-2">
                    {item.shortDesc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-zinc-800 flex items-center justify-between">
                  <div>
                    <span className="text-2xl font-bold text-amber-400">
                      {formatINR(item.price)}
                    </span>
                    <span className="text-xs text-zinc-500 ml-1.5">
                      {item.unit}
                    </span>
                  </div>
                  <Link
                    href={`/pricing?division=${item.division}`}
                    className="text-xs font-semibold text-amber-400 hover:text-amber-300 inline-flex items-center gap-1"
                  >
                    Estimate <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
