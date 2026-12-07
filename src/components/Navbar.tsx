"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, PhoneCall, RotateCw, Shield } from "lucide-react";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Products & Services" },
  { href: "/pricing", label: "Pricing & Estimator" },
  { href: "/contact", label: "Contact" },
];

export function Navbar({
  phone = "+91 98765 43210",
  announcement,
}: {
  phone?: string;
  announcement?: string;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  function replayIntro() {
    window.dispatchEvent(new CustomEvent("spyder:replay-intro"));
  }

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-800/80 bg-zinc-950/85 backdrop-blur-xl">
      {announcement && (
        <div className="bg-amber-500 text-zinc-950 text-[11px] font-semibold py-1.5 overflow-hidden border-b border-amber-400">
          <div className="animate-marquee whitespace-nowrap">
            <span className="mx-8">{announcement}</span>
            <span className="mx-8">{announcement}</span>
            <span className="mx-8">{announcement}</span>
            <span className="mx-8">{announcement}</span>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-400 to-orange-600 text-zinc-950 font-display font-bold text-lg flex items-center justify-center shadow-[0_0_20px_rgba(245,158,11,0.3)] group-hover:rotate-12 transition-transform">
              S
            </div>
            <div>
              <span className="font-display font-bold text-base tracking-tight text-white block leading-none">
                SPYDER &amp; CO
              </span>
              <span className="text-[10px] font-mono text-amber-400 tracking-widest uppercase">
                Infra • Materials • Link
              </span>
            </div>
          </Link>

          <button
            onClick={replayIntro}
            title="Replay S-P-Y-D-E-R Intro"
            className="hidden sm:inline-flex items-center gap-1 rounded-lg border border-zinc-800 hover:border-amber-500/40 bg-zinc-900/80 px-2 py-1 text-[10px] font-mono text-zinc-400 hover:text-amber-400 transition-colors cursor-pointer"
          >
            <RotateCw className="w-3 h-3" />
            Intro
          </button>
        </div>

        <nav className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3.5 py-2 rounded-xl text-sm font-medium transition-colors ${
                  active
                    ? "bg-amber-500/15 text-amber-400 border border-amber-500/30"
                    : "text-zinc-300 hover:text-white hover:bg-zinc-900"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-2.5">
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-800 hover:border-zinc-700 bg-zinc-900/70 px-3 py-2 text-xs font-medium text-zinc-300 hover:text-white transition-colors"
          >
            <Shield className="w-3.5 h-3.5 text-amber-400" />
            Admin
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 font-semibold px-4 py-2 text-sm transition-colors"
          >
            <PhoneCall className="w-3.5 h-3.5" />
            Get Quote
          </Link>
        </div>

        <button
          onClick={() => setOpen(!open)}
          aria-label="Toggle Menu"
          className="md:hidden p-2 rounded-xl border border-zinc-800 text-zinc-200 hover:bg-zinc-900 cursor-pointer"
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-zinc-800 bg-zinc-950 px-4 py-4 space-y-2">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`block px-4 py-2.5 rounded-xl text-sm font-medium ${
                  active
                    ? "bg-amber-500/15 text-amber-400 border border-amber-500/30"
                    : "text-zinc-300 hover:bg-zinc-900"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <div className="pt-2 border-t border-zinc-800 flex items-center justify-between gap-2">
            <Link
              href="/admin"
              onClick={() => setOpen(false)}
              className="flex-1 text-center rounded-xl border border-zinc-800 py-2.5 text-xs font-medium text-zinc-300"
            >
              Admin Panel
            </Link>
            <a
              href={`tel:${phone.replace(/\s+/g, "")}`}
              className="flex-1 text-center rounded-xl bg-amber-500 text-zinc-950 font-semibold py-2.5 text-xs"
            >
              Call Now
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
