"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  PhoneCall,
  Mail,
  RotateCw,
  Shield,
  MapPin,
  ChevronDown,
  ArrowRight,
  Calculator,
} from "lucide-react";
import { MagneticAction } from "@/components/motion/MagneticAction";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Group" },
  { href: "/services", label: "Divisions & Fleet", hasMega: true },
  { href: "/projects", label: "Projects" },
  { href: "/pricing", label: "Rate Card & Estimator" },
  { href: "/contact", label: "Contact" },
];

const MEGA_GROUPS = [
  {
    title: "Heavy Fleet & Earthmoving",
    href: "/services?division=TRANSPORT",
    items: [
      { label: "Tata Prima Heavy Tippers", href: "/services?division=TRANSPORT" },
      { label: "Ashok Leyland Captain Fleet", href: "/services?division=TRANSPORT" },
      { label: "BharatBenz Quarry Tippers", href: "/services?division=TRANSPORT" },
      { label: "Volvo EC210 & Hitachi 210", href: "/services?division=EXCAVATOR" },
      { label: "JCB JS 140 & Hyundai 210", href: "/services?division=EXCAVATOR" },
    ],
  },
  {
    title: "Own Crusher & Solid Blocks",
    href: "/services?division=CRUSHER",
    items: [
      { label: "Washed M-Sand (IS 383)", href: "/services?division=CRUSHER" },
      { label: "Fine Plastering P-Sand", href: "/services?division=CRUSHER" },
      { label: "20mm & 40mm Aggregate Chips", href: "/services?division=CRUSHER" },
      { label: "Spyder 4\" / 6\" / 8\" Solid Blocks", href: "/services?division=BLOCKS" },
    ],
  },
  {
    title: "Spyderzlink Intercity Transit",
    href: "/services?division=BUS",
    items: [
      { label: "Udumalpet → Chennai Express", href: "/services?division=BUS" },
      { label: "Chennai → Udumalpet Express", href: "/services?division=BUS" },
      { label: "Corporate & Group Bus Charter", href: "/contact?division=BUS" },
    ],
  },
];

export function Navbar({
  phone = "+91 98765 43210",
  email = "info@spyderco.in",
}: {
  phone?: string;
  email?: string;
  announcement?: string;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    let previousY = Math.max(0, window.scrollY);
    const onWheel = (event: WheelEvent) => {
      if (event.deltaY < 0) setHidden(false);
    };
    const onScroll = () => {
      const currentY = Math.max(0, window.scrollY);
      const delta = currentY - previousY;
      if (
        currentY <= 24 ||
        open ||
        megaOpen ||
        headerRef.current?.contains(document.activeElement)
      ) {
        setHidden(false);
        previousY = currentY;
      } else if (Math.abs(delta) >= 6) {
        setHidden(delta > 0);
        previousY = currentY;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("wheel", onWheel, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("wheel", onWheel);
    };
  }, [pathname, open, megaOpen]);

  function replayIntro() {
    window.dispatchEvent(new CustomEvent("spyder:replay-intro"));
  }

  return (
    <header
      ref={headerRef}
      onMouseLeave={() => setMegaOpen(false)}
      onFocusCapture={() => setHidden(false)}
      className={`sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 transition-transform duration-300 ${
        hidden && !open && !megaOpen ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      {/* Executive Utility Bar */}
      <div className="bg-slate-900 text-slate-300 text-xs border-b border-slate-800">
        <div className="container-enterprise h-9 flex items-center justify-between gap-4">
          <div className="flex items-center gap-6 truncate">
            <span className="inline-flex items-center gap-1.5 text-slate-300">
              <MapPin className="w-3.5 h-3.5 text-amber-500 shrink-0" />
              Udumalpet • Chennai Operations
            </span>
            <a
              href={`tel:${phone.replace(/\s+/g, "")}`}
              className="hidden sm:inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <PhoneCall className="w-3.5 h-3.5 text-amber-500 shrink-0" />
              {phone}
            </a>
            <a
              href={`mailto:${email}`}
              className="hidden md:inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-amber-500 shrink-0" />
              {email}
            </a>
          </div>
          <div className="flex items-center gap-5 shrink-0">
            <button
              onClick={replayIntro}
              className="inline-flex items-center gap-1.5 text-[11px] font-mono text-slate-400 hover:text-white transition-colors cursor-pointer"
              title="Replay S-P-Y-D-E-R Intro"
            >
              <RotateCw className="w-3 h-3" />
              Intro
            </button>
            <Link
              href="/admin"
              className="inline-flex items-center gap-1.5 text-[11px] font-medium text-slate-300 hover:text-white transition-colors"
            >
              <Shield className="w-3 h-3 text-amber-500" />
              Admin Portal
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar (3-column balanced alignment) */}
      <div className="container-enterprise h-16 flex lg:grid lg:grid-cols-[1fr_auto_1fr] items-center justify-between gap-6">
        <Link href="/" className="flex items-center gap-3 group shrink-0 w-max">
          <div className="w-9 h-9 rounded-lg bg-slate-900 text-white font-display font-extrabold text-base flex items-center justify-center border border-slate-800 group-hover:bg-amber-700 transition-colors">
            S
          </div>
          <div>
            <span className="font-display font-bold text-base tracking-tight text-slate-900 block leading-none">
              SPYDER &amp; CO
            </span>
            <span className="text-[10px] font-mono text-slate-500 tracking-widest uppercase mt-1 block leading-none">
              Infrastructure &amp; Mobility
            </span>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center h-full gap-1">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onMouseEnter={() => setMegaOpen(Boolean(link.hasMega))}
                onFocus={() => setMegaOpen(Boolean(link.hasMega))}
                onClick={() => setMegaOpen(false)}
                className={`relative h-full px-4 inline-flex items-center gap-1 text-sm font-medium transition-colors whitespace-nowrap ${
                  active || (link.hasMega && megaOpen)
                    ? "text-slate-950 font-semibold"
                    : "text-slate-600 hover:text-slate-950"
                }`}
              >
                {link.label}
                {link.hasMega && (
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                      megaOpen ? "rotate-180" : ""
                    }`}
                  />
                )}
                {active && (
                  <span className="absolute inset-x-3 bottom-0 h-0.5 bg-slate-900 rounded-t" />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center justify-end gap-3 shrink-0">
          <span className="hidden sm:inline-flex quote-action-ring">
            <MagneticAction
              href="/contact"
              className="relative z-10 inline-flex items-center justify-center rounded-full bg-slate-900 hover:bg-slate-800 text-white font-semibold px-5 py-2 text-xs tracking-wide uppercase whitespace-nowrap"
            >
              Request Quote
            </MagneticAction>
          </span>

          <button
            onClick={() => setOpen(!open)}
            aria-label="Toggle Menu"
            className="lg:hidden p-2 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Desktop Architectural Mega-Menu */}
      {megaOpen && (
        <div className="hidden lg:block absolute inset-x-0 top-full bg-white border-b border-slate-200 shadow-2xl fade-rise">
          <div className="container-enterprise py-8 grid grid-cols-12 gap-8 items-start">
            <div className="col-span-9 grid grid-cols-3 gap-8">
              {MEGA_GROUPS.map((group) => (
                <div key={group.title} className="space-y-3">
                  <Link
                    href={group.href}
                    onClick={() => setMegaOpen(false)}
                    className="block pb-2.5 border-b border-slate-200 text-[11px] font-mono uppercase tracking-widest text-amber-700 font-semibold hover:text-slate-950"
                  >
                    {group.title}
                  </Link>
                  <ul className="space-y-1.5">
                    {group.items.map((item) => (
                      <li key={item.label}>
                        <Link
                          href={item.href}
                          onClick={() => setMegaOpen(false)}
                          className="group flex items-center justify-between py-1.5 text-sm text-slate-700 hover:text-slate-950 transition-colors"
                        >
                          <span>{item.label}</span>
                          <ArrowRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-amber-700" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="col-span-3 rounded-xl border border-slate-200 bg-slate-50 p-5 space-y-3">
              <div className="w-9 h-9 rounded-lg bg-slate-900 text-white flex items-center justify-center">
                <Calculator className="w-4 h-4 text-amber-400" />
              </div>
              <h3 className="font-display font-bold text-slate-950 text-base">
                Material &amp; Fleet Estimator
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Calculate M-Sand, P-Sand, 20mm/40mm chips, solid blocks, and machinery costs instantly.
              </p>
              <Link
                href="/pricing#estimator"
                onClick={() => setMegaOpen(false)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-950 hover:text-amber-700"
              >
                Open Estimator <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Drawer */}
      {open && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 sm:px-8 py-4 space-y-1.5">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`block px-3.5 py-2.5 rounded-lg text-sm font-medium ${
                  active
                    ? "bg-slate-100 text-slate-950 font-semibold"
                    : "text-slate-600 hover:bg-slate-50"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <div className="pt-3 border-t border-slate-200 flex gap-2">
            <Link
              href="/admin"
              onClick={() => setOpen(false)}
              className="flex-1 text-center rounded-lg border border-slate-200 py-2.5 text-xs font-medium text-slate-700"
            >
              Admin Portal
            </Link>
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="flex-1 text-center rounded-lg bg-slate-900 text-white font-semibold py-2.5 text-xs"
            >
              Request Quote
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
