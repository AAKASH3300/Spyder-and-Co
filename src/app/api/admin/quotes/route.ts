import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAdminSession } from "@/lib/auth";
import { quoteTotals, type QuoteLine } from "@/lib/quote";

const num = (value: unknown) => {
  const n = Number(value);
  return Number.isFinite(n) && n > 0 ? n : 0;
};
const text = (value: unknown) => String(value ?? "").trim();

export async function POST(request: NextRequest) {
  if (!(await getAdminSession())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const lines: QuoteLine[] = (Array.isArray(body.lines) ? body.lines : [])
      .map((l: Record<string, unknown>) => ({
        description: text(l.description),
        qty: num(l.qty),
        unit: text(l.unit),
        rate: num(l.rate),
      }))
      .filter((l: QuoteLine) => l.description && l.qty && l.rate);
    const customerName = text(body.customerName);
    const phone = text(body.phone);

    if (!customerName || !phone || lines.length === 0) {
      return NextResponse.json(
        { error: "Customer name, phone and at least one line with quantity and rate are required." },
        { status: 400 }
      );
    }

    const input = {
      lines,
      distanceKm: num(body.distanceKm),
      trips: Math.round(num(body.trips)),
      roundTrip: Boolean(body.roundTrip),
      dieselPrice: num(body.dieselPrice),
      mileageKmpl: num(body.mileageKmpl),
      otherPerKm: num(body.otherPerKm),
      gstPercent: num(body.gstPercent),
    };
    const enquiryId = text(body.enquiryId) || null;

    const quotation = await prisma.quotation.create({
      data: {
        ...input,
        lines: JSON.stringify(lines),
        number: `SPQ-${Date.now().toString(36).toUpperCase()}`,
        enquiryId,
        customerName,
        phone,
        email: text(body.email) || null,
        location: text(body.location) || null,
        validDays: Math.round(num(body.validDays)) || 7,
        notes: text(body.notes) || null,
        total: quoteTotals(input).total,
      },
    });

    if (enquiryId) {
      await prisma.enquiry.updateMany({ where: { id: enquiryId }, data: { status: "QUOTED" } });
    }

    return NextResponse.json({ id: quotation.id }, { status: 201 });
  } catch (error) {
    console.error("Create quotation error:", error);
    return NextResponse.json({ error: "Failed to save the quotation." }, { status: 500 });
  }
}
