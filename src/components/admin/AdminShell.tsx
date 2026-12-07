"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Package,
  MessageSquare,
  Settings,
  LogOut,
  ExternalLink,
  Shield,
} from "lucide-react";

const NAV_ITEMS = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/products", label: "Products & Pricing", icon: Package },
  { href: "/admin/enquiries", label: "Enquiries Inbox", icon: MessageSquare },
  { href: "/admin/settings", label: "Site & Bus Settings", icon: Settings },
];

export function AdminShell({
  children,
  adminEmail,
  adminName,
}: {
  children: React.ReactNode;
  adminEmail: string;
  adminName: string;
}) {
  const pathname = usePathname();
  const router = useRouter();

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col lg:flex-row">
      <aside className="lg:w-64 lg:shrink-0 border-b lg:border-b-0 lg:border-r border-zinc-800 bg-zinc-900/60 backdrop-blur-xl flex flex-col">
        <div className="p-5 border-b border-zinc-800 flex items-center justify-between lg:block">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-amber-500 text-zinc-950 flex items-center justify-center font-black text-base">
              S
            </div>
            <div>
              <p className="text-sm font-bold text-white leading-tight">
                Spyder &amp; Co
              </p>
              <p className="text-[11px] text-amber-400 flex items-center gap-1">
                <Shield className="w-3 h-3" /> Admin Console
              </p>
            </div>
          </div>
          <Link
            href="/"
            className="lg:hidden inline-flex items-center gap-1.5 text-xs text-zinc-400 hover:text-white border border-zinc-800 rounded-lg px-2.5 py-1.5"
          >
            Live Site <ExternalLink className="w-3 h-3" />
          </Link>
        </div>

        <nav className="p-3 flex lg:flex-col gap-1 overflow-x-auto">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-colors ${
                  active
                    ? "bg-amber-500 text-zinc-950 font-semibold"
                    : "text-zinc-400 hover:text-white hover:bg-zinc-800/70"
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto p-4 border-t border-zinc-800 hidden lg:block space-y-3">
          <div className="rounded-xl bg-zinc-950/80 border border-zinc-800 p-3">
            <p className="text-xs font-semibold text-white truncate">
              {adminName}
            </p>
            <p className="text-[11px] text-zinc-400 truncate">{adminEmail}</p>
          </div>
          <div className="flex gap-2">
            <Link
              href="/"
              className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg border border-zinc-800 hover:border-zinc-700 bg-zinc-900 py-2 px-3 text-xs text-zinc-300 hover:text-white transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              Live Site
            </Link>
            <button
              onClick={handleLogout}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-rose-500/30 bg-rose-500/10 hover:bg-rose-500/20 py-2 px-3 text-xs text-rose-300 transition-colors cursor-pointer"
              title="Sign Out"
            >
              <LogOut className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </aside>

      <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
        {children}
      </main>
    </div>
  );
}
