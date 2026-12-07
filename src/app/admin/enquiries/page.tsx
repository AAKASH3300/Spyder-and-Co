import { Suspense } from "react";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getAdminSession } from "@/lib/auth";
import { AdminShell } from "@/components/admin/AdminShell";
import { EnquiriesManager } from "@/components/admin/EnquiriesManager";

async function EnquiriesContent() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  const rows = await prisma.enquiry.findMany({
    orderBy: { createdAt: "desc" },
  });

  const serialized = rows.map((r) => ({
    ...r,
    createdAt: r.createdAt.toISOString(),
  }));

  return (
    <AdminShell adminEmail={session.email} adminName={session.name}>
      <EnquiriesManager initialEnquiries={serialized} />
    </AdminShell>
  );
}

export default function AdminEnquiriesPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-slate-50 text-slate-500 flex items-center justify-center">
          Loading Enquiries...
        </div>
      }
    >
      <EnquiriesContent />
    </Suspense>
  );
}
