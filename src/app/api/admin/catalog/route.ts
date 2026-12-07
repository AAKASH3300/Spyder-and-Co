import { NextRequest, NextResponse } from "next/server";
import { revalidateTag } from "next/cache";
import { prisma } from "@/lib/prisma";
import { getAdminSession } from "@/lib/auth";
import { DIVISIONS } from "@/lib/constants";

function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");
}

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const items = await prisma.catalogItem.findMany({
    orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
  });
  return NextResponse.json({ items });
}

export async function POST(request: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const name = String(body.name ?? "").trim();
    const division = String(body.division ?? "").trim();
    const subCategory = String(body.subCategory ?? "").trim();
    const price = Number(body.price);
    const unit = String(body.unit ?? "").trim();
    const shortDesc = String(body.shortDesc ?? "").trim();

    if (!name || !division || !(division in DIVISIONS) || !unit || !Number.isFinite(price)) {
      return NextResponse.json(
        { error: "Valid name, division, price, and unit are required." },
        { status: 400 }
      );
    }

    const baseSlug = slugify(body.slug ? String(body.slug) : name) || "item";
    const existing = await prisma.catalogItem.findUnique({ where: { slug: baseSlug } });
    const slug = existing ? `${baseSlug}-${Date.now().toString().slice(-4)}` : baseSlug;

    const specsValue =
      typeof body.specs === "string"
        ? body.specs
        : JSON.stringify(body.specs ?? {});

    const item = await prisma.catalogItem.create({
      data: {
        slug,
        name,
        division,
        subCategory: subCategory || DIVISIONS[division as keyof typeof DIVISIONS].shortLabel,
        price,
        unit,
        minOrder: body.minOrder ? String(body.minOrder).trim() : null,
        availability: String(body.availability ?? "AVAILABLE"),
        featured: Boolean(body.featured),
        shortDesc: shortDesc || `${name} supplied by Spyder & Co.`,
        specs: specsValue,
        imageUrl: body.imageUrl
          ? String(body.imageUrl).trim()
          : DIVISIONS[division as keyof typeof DIVISIONS].defaultImage,
        sortOrder: Number.isFinite(Number(body.sortOrder)) ? Number(body.sortOrder) : 99,
      },
    });

    revalidateTag("catalog", { expire: 0 });
    return NextResponse.json({ item }, { status: 201 });
  } catch (error) {
    console.error("Admin create catalog error:", error);
    return NextResponse.json(
      { error: "Failed to create catalog item." },
      { status: 500 }
    );
  }
}
