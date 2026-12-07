import { Suspense } from "react";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getAdminSession } from "@/lib/auth";
import { AdminShell } from "@/components/admin/AdminShell";
import { CatalogManager } from "@/components/admin/CatalogManager";

async function ProductsContent() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  const items = await prisma.catalogItem.findMany({
    orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
  });

  return (
    <AdminShell adminEmail={session.email} adminName={session.name}>
      <CatalogManager initialItems={items} />
    </AdminShell>
  );
}

export default function AdminProductsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-slate-50 text-slate-500 flex items-center justify-center">
          Loading Catalog Manager...
        </div>
      }
    >
      <ProductsContent />
    </Suspense>
  );
}
