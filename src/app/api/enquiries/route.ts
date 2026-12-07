import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const name = String(body.name ?? "").trim();
    const phone = String(body.phone ?? "").trim();
    const message = String(body.message ?? "").trim();
    const division = String(body.division ?? "GENERAL").trim() || "GENERAL";

    if (!name || !phone || !message) {
      return NextResponse.json(
        { error: "Name, phone number, and message are required." },
        { status: 400 }
      );
    }

    const estimatedRaw = body.estimatedTotal;
    const estimatedTotal =
      typeof estimatedRaw === "number" && Number.isFinite(estimatedRaw)
        ? estimatedRaw
        : null;

    const enquiry = await prisma.enquiry.create({
      data: {
        name,
        phone,
        email: body.email ? String(body.email).trim() : null,
        company: body.company ? String(body.company).trim() : null,
        division,
        itemName: body.itemName ? String(body.itemName).trim() : null,
        quantity: body.quantity ? String(body.quantity).trim() : null,
        location: body.location ? String(body.location).trim() : null,
        message,
        estimatedTotal,
        status: "NEW",
      },
    });

    return NextResponse.json({ enquiry }, { status: 201 });
  } catch (error) {
    console.error("Failed to create enquiry:", error);
    return NextResponse.json(
      { error: "Unable to submit enquiry right now." },
      { status: 500 }
    );
  }
}
