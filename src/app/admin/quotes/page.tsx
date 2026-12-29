import { Suspense } from "react";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getAdminSession } from "@/lib/auth";
import { AdminShell } from "@/components/admin/AdminShell";
import { QuoteBuilder } from "@/components/admin/QuoteBuilder";

async function QuotesContent({
  searchParams,
}: {
  searchParams: Promise<{ enquiry?: string }>;
}) {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  const { enquiry: enquiryId } = await searchParams;
  const [items, enquiry, quotes] = await Promise.all([
    prisma.catalogItem.findMany({ orderBy: { sortOrder: "asc" } }),
    enquiryId ? prisma.enquiry.findUnique({ where: { id: enquiryId } }) : null,
    prisma.quotation.findMany({ orderBy: { createdAt: "desc" }, take: 50 }),
  ]);
  const last = quotes[0];

  return (
    <AdminShell adminEmail={session.email} adminName={session.name}>
      <QuoteBuilder
        key={enquiry?.id ?? "new"}
        items={items.map((item) => ({
          ...item,
          createdAt: undefined,
          updatedAt: undefined,
        }))}
        enquiry={
          enquiry && {
            id: enquiry.id,
            name: enquiry.name,
            phone: enquiry.phone,
            email: enquiry.email,
            location: enquiry.location,
            itemName: enquiry.itemName,
            quantity: enquiry.quantity,
            message: enquiry.message,
          }
        }
        // Prefill running costs from the previous quotation
        fuel={{
          dieselPrice: last?.dieselPrice ?? 0,
          mileageKmpl: last?.mileageKmpl ?? 0,
          otherPerKm: last?.otherPerKm ?? 0,
        }}
        history={quotes.map((q) => ({
          id: q.id,
          number: q.number,
          customerName: q.customerName,
          total: q.total,
          createdAt: q.createdAt.toISOString(),
        }))}
      />
    </AdminShell>
  );
}

export default function AdminQuotesPage({
  searchParams,
}: {
  searchParams: Promise<{ enquiry?: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-slate-50 text-slate-500 flex items-center justify-center">
          Loading Quotations...
        </div>
      }
    >
      <QuotesContent searchParams={searchParams} />
    </Suspense>
  );
}
