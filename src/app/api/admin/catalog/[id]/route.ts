import { NextRequest, NextResponse } from "next/server";
import { revalidateTag } from "next/cache";
import { prisma } from "@/lib/prisma";
import { getAdminSession } from "@/lib/auth";

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    const body = await request.json();

    const data: Record<string, unknown> = {};
    if (body.name !== undefined) data.name = String(body.name).trim();
    if (body.division !== undefined) data.division = String(body.division).trim();
    if (body.subCategory !== undefined) data.subCategory = String(body.subCategory).trim();
    if (body.price !== undefined && Number.isFinite(Number(body.price))) {
      data.price = Number(body.price);
    }
    if (body.unit !== undefined) data.unit = String(body.unit).trim();
    if (body.minOrder !== undefined) {
      data.minOrder = body.minOrder ? String(body.minOrder).trim() : null;
    }
    if (body.availability !== undefined) data.availability = String(body.availability);
    if (body.featured !== undefined) data.featured = Boolean(body.featured);
    if (body.shortDesc !== undefined) data.shortDesc = String(body.shortDesc).trim();
    if (body.imageUrl !== undefined) {
      data.imageUrl = body.imageUrl ? String(body.imageUrl).trim() : null;
    }
    if (body.specs !== undefined) {
      data.specs =
        typeof body.specs === "string" ? body.specs : JSON.stringify(body.specs);
    }
    if (body.sortOrder !== undefined && Number.isFinite(Number(body.sortOrder))) {
      data.sortOrder = Number(body.sortOrder);
    }

    const item = await prisma.catalogItem.update({
      where: { id },
      data,
    });

    revalidateTag("catalog", { expire: 0 });
    return NextResponse.json({ item });
  } catch (error) {
    console.error("Admin update catalog error:", error);
    return NextResponse.json(
      { error: "Failed to update catalog item." },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    await prisma.catalogItem.delete({ where: { id } });
    revalidateTag("catalog", { expire: 0 });
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Admin delete catalog error:", error);
    return NextResponse.json(
      { error: "Failed to delete catalog item." },
      { status: 500 }
    );
  }
}
