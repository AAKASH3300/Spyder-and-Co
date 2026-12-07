"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, PhoneCall, Mail, RotateCw, Shield, MapPin } from "lucide-react";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Group" },
  { href: "/services", label: "Divisions & Fleet" },
  { href: "/pricing", label: "Rate Card & Estimator" },
  { href: "/contact", label: "Contact" },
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

  function replayIntro() {
    window.dispatchEvent(new CustomEvent("spyder:replay-intro"));
  }

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
      {/* Executive Utility Bar */}
      <div className="bg-slate-900 text-slate-300 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4">
          <div className="flex items-center gap-5 truncate">
            <span className="inline-flex items-center gap-1.5 text-slate-300">
              <MapPin className="w-3.5 h-3.5 text-amber-500" />
              Udumalpet • Chennai Operations
            </span>
            <a
              href={`tel:${phone.replace(/\s+/g, "")}`}
              className="hidden sm:inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <PhoneCall className="w-3.5 h-3.5 text-amber-500" />
              {phone}
            </a>
            <a
              href={`mailto:${email}`}
              className="hidden md:inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-amber-500" />
              {email}
            </a>
          </div>
          <div className="flex items-center gap-4 shrink-0">
            <button
              onClick={replayIntro}
              className="inline-flex items-center gap-1 text-[11px] font-mono text-slate-400 hover:text-white transition-colors cursor-pointer"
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

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-9 h-9 rounded-lg bg-slate-900 text-white font-display font-extrabold text-base flex items-center justify-center border border-slate-800 group-hover:bg-amber-700 transition-colors">
            S
          </div>
          <div>
            <span className="font-display font-bold text-base tracking-tight text-slate-900 block leading-none">
              SPYDER &amp; CO
            </span>
            <span className="text-[10px] font-mono text-slate-500 tracking-widest uppercase mt-0.5 block">
              Infrastructure &amp; Mobility
            </span>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                  active
                    ? "bg-slate-100 text-slate-950 font-semibold"
                    : "text-slate-600 hover:text-slate-950 hover:bg-slate-50"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-semibold px-4 py-2.5 text-sm transition-colors shadow-sm"
          >
            Request Quote
          </Link>
        </div>

        <button
          onClick={() => setOpen(!open)}
          aria-label="Toggle Menu"
          className="md:hidden p-2 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 cursor-pointer"
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-1.5">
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
