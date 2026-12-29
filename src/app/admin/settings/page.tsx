import { Suspense } from "react";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { DEFAULT_SITE_SETTINGS } from "@/lib/default-data";
import { getAdminSession } from "@/lib/auth";
import { AdminShell } from "@/components/admin/AdminShell";
import { SettingsManager } from "@/components/admin/SettingsManager";

async function SettingsContent() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  const rows = await prisma.siteSetting.findMany();
  const map: Record<string, string> = { ...DEFAULT_SITE_SETTINGS };
  for (const r of rows) map[r.key] = r.value;

  return (
    <AdminShell adminEmail={session.email} adminName={session.name}>
      <SettingsManager initialSettings={map} />
    </AdminShell>
  );
}

export default function AdminSettingsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-slate-50 text-slate-500 flex items-center justify-center">
          Loading Settings...
        </div>
      }
    >
      <SettingsContent />
    </Suspense>
  );
}
