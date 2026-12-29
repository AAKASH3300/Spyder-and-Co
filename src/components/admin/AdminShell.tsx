"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Package,
  FolderKanban,
  MessageSquare,
  Settings,
  FileText,
  LogOut,
  ExternalLink,
  Shield,
} from "lucide-react";

const NAV_ITEMS = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/products", label: "Products & Pricing", icon: Package },
  { href: "/admin/projects", label: "Projects & Photos", icon: FolderKanban },
  { href: "/admin/enquiries", label: "Enquiries Inbox", icon: MessageSquare },
  { href: "/admin/quotes", label: "Quotations", icon: FileText },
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
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col lg:flex-row">
      <aside className="lg:w-64 lg:shrink-0 border-b lg:border-b-0 lg:border-r border-slate-200 bg-white flex flex-col">
        <div className="p-5 border-b border-slate-200 flex items-center justify-between lg:block">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-slate-900 text-white flex items-center justify-center font-display font-bold text-base">
              S
            </div>
            <div>
              <p className="font-display text-sm font-bold text-slate-950 leading-tight">
                Spyder &amp; Co
              </p>
              <p className="text-[11px] text-slate-500 flex items-center gap-1 mt-0.5">
                <Shield className="w-3 h-3 text-amber-700" /> Admin Console
              </p>
            </div>
          </div>
          <Link
            href="/"
            className="lg:hidden inline-flex items-center gap-1.5 text-xs text-slate-600 hover:text-slate-950 border border-slate-200 rounded-lg px-2.5 py-1.5"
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
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                  active
                    ? "bg-slate-900 text-white font-semibold"
                    : "text-slate-600 hover:text-slate-950 hover:bg-slate-100"
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto p-4 border-t border-slate-200 hidden lg:block space-y-3">
          <div className="rounded-lg bg-slate-50 border border-slate-200 p-3">
            <p className="text-xs font-semibold text-slate-900 truncate">
              {adminName}
            </p>
            <p className="text-[11px] text-slate-500 truncate">{adminEmail}</p>
          </div>
          <div className="flex gap-2">
            <Link
              href="/"
              className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 hover:border-slate-300 bg-white py-2 px-3 text-xs text-slate-700 hover:text-slate-950 transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              Live Site
            </Link>
            <button
              onClick={handleLogout}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50 hover:bg-rose-100 py-2 px-3 text-xs text-rose-700 transition-colors cursor-pointer"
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
