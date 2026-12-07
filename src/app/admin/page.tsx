import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import {
  Package,
  MessageSquare,
  CheckCircle2,
  ArrowUpRight,
  Truck,
  Sparkles,
} from "lucide-react";
import { prisma } from "@/lib/prisma";
import { getAdminSession } from "@/lib/auth";
import { AdminShell } from "@/components/admin/AdminShell";
import { DIVISIONS, formatINR, type DivisionKey } from "@/lib/constants";

async function AdminOverviewContent() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  const [catalogItems, enquiries] = await Promise.all([
    prisma.catalogItem.findMany({ orderBy: { sortOrder: "asc" } }),
    prisma.enquiry.findMany({ orderBy: { createdAt: "desc" }, take: 5 }),
  ]);

  const availableCount = catalogItems.filter(
    (item) => item.availability === "AVAILABLE"
  ).length;
  const newEnquiriesCount = await prisma.enquiry.count({
    where: { status: "NEW" },
  });
  const totalEnquiriesCount = await prisma.enquiry.count();

  return (
    <AdminShell adminEmail={session.email} adminName={session.name}>
      <div className="space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-white">
              Operations Overview
            </h1>
            <p className="text-sm text-zinc-400">
              Control live pricing, fleet availability, crusher stock, and Spyderzlink enquiries.
            </p>
          </div>
          <Link
            href="/admin/products"
            className="inline-flex items-center gap-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 font-semibold px-4 py-2.5 text-sm transition-colors self-start"
          >
            <Sparkles className="w-4 h-4" />
            Manage Catalog &amp; Pricing
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5">
            <div className="flex items-center justify-between text-zinc-400 text-xs uppercase tracking-wider">
              Total Catalog Items
              <Package className="w-4 h-4 text-amber-400" />
            </div>
            <p className="text-3xl font-bold text-white mt-2">
              {catalogItems.length}
            </p>
            <p className="text-xs text-zinc-500 mt-1">
              Across all 5 business divisions
            </p>
          </div>

          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5">
            <div className="flex items-center justify-between text-zinc-400 text-xs uppercase tracking-wider">
              Ready / Available
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            </div>
            <p className="text-3xl font-bold text-white mt-2">
              {availableCount}
            </p>
            <p className="text-xs text-zinc-500 mt-1">
              Shown as Available Now on site
            </p>
          </div>

          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5">
            <div className="flex items-center justify-between text-zinc-400 text-xs uppercase tracking-wider">
              New Enquiries
              <MessageSquare className="w-4 h-4 text-cyan-400" />
            </div>
            <p className="text-3xl font-bold text-white mt-2">
              {newEnquiriesCount}
            </p>
            <p className="text-xs text-zinc-500 mt-1">
              Out of {totalEnquiriesCount} total leads
            </p>
          </div>

          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5">
            <div className="flex items-center justify-between text-zinc-400 text-xs uppercase tracking-wider">
              Business Verticals
              <Truck className="w-4 h-4 text-amber-400" />
            </div>
            <p className="text-3xl font-bold text-white mt-2">5</p>
            <p className="text-xs text-zinc-500 mt-1">
              Tippers, Excavators, Crusher, Blocks, Bus
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-semibold text-white">
                Recent Customer Enquiries
              </h2>
              <Link
                href="/admin/enquiries"
                className="text-xs text-amber-400 hover:text-amber-300 inline-flex items-center gap-1"
              >
                View all <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="space-y-3">
              {enquiries.length === 0 ? (
                <p className="text-sm text-zinc-500">No enquiries yet.</p>
              ) : (
                enquiries.map((enq) => (
                  <div
                    key={enq.id}
                    className="rounded-xl border border-zinc-800/80 bg-zinc-950/60 p-4 flex items-start justify-between gap-4"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-semibold text-white truncate">
                          {enq.name}
                        </p>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30">
                          {enq.status}
                        </span>
                      </div>
                      <p className="text-xs text-zinc-400 mt-0.5">
                        {enq.phone} • {enq.itemName || enq.division}
                      </p>
                      <p className="text-xs text-zinc-500 mt-1 line-clamp-1">
                        {enq.message}
                      </p>
                    </div>
                    {enq.estimatedTotal && (
                      <span className="text-xs font-semibold text-emerald-400 whitespace-nowrap">
                        ~{formatINR(enq.estimatedTotal)}
                      </span>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-semibold text-white">
                Featured Pricing Snapshot
              </h2>
              <Link
                href="/admin/products"
                className="text-xs text-amber-400 hover:text-amber-300 inline-flex items-center gap-1"
              >
                Edit prices <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="space-y-2.5">
              {catalogItems
                .filter((i) => i.featured)
                .slice(0, 6)
                .map((item) => {
                  const div = DIVISIONS[item.division as DivisionKey];
                  return (
                    <div
                      key={item.id}
                      className="rounded-xl border border-zinc-800/80 bg-zinc-950/60 px-4 py-3 flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-white truncate">
                          {item.name}
                        </p>
                        <p className="text-xs text-zinc-500">
                          {div?.shortLabel || item.division}
                        </p>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="text-sm font-bold text-amber-400">
                          {formatINR(item.price)}
                        </p>
                        <p className="text-[11px] text-zinc-500">{item.unit}</p>
                      </div>
                    </div>
                  );
                })}
            </div>
          </div>
        </div>
      </div>
    </AdminShell>
  );
}

export default function AdminDashboardPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-zinc-950 text-zinc-400 flex items-center justify-center">
          Loading Spyder Admin Console...
        </div>
      }
    >
      <AdminOverviewContent />
    </Suspense>
  );
}
