import { Suspense } from "react";
import { notFound, redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getAdminSession } from "@/lib/auth";
import { getSiteSettings } from "@/lib/data";
import { deskForDivision } from "@/lib/constants";
import { parseLines } from "@/lib/quote";
import { QuoteDocument } from "@/components/admin/QuoteDocument";

async function QuoteContent({ params }: { params: Promise<{ id: string }> }) {
  if (!(await getAdminSession())) {
    redirect("/admin/login");
  }

  const { id } = await params;
  const [quote, settings] = await Promise.all([
    prisma.quotation.findUnique({ where: { id } }),
    getSiteSettings(),
  ]);
  if (!quote) notFound();

  const enquiry = quote.enquiryId
    ? await prisma.enquiry.findUnique({ where: { id: quote.enquiryId } })
    : null;

  return (
    <QuoteDocument
      quote={{
        ...quote,
        lines: parseLines(quote.lines),
        createdAt: quote.createdAt.toISOString(),
      }}
      deskPhone={deskForDivision(settings, enquiry?.division ?? "GENERAL").phone}
      email={settings.email}
      address={settings.headOfficeAddress}
    />
  );
}

export default function QuotePage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<p className="p-8 text-slate-500">Loading quotation...</p>}>
      <QuoteContent params={params} />
    </Suspense>
  );
}
