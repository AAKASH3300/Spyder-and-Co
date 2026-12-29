import { NextRequest, NextResponse } from "next/server";
import { getPublicCatalog } from "@/lib/data";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const division = searchParams.get("division") || undefined;
  const featured = searchParams.get("featured");
  const q = searchParams.get("q")?.trim().toLowerCase();

  let items = await getPublicCatalog(division);

  if (featured === "true") {
    items = items.filter((item) => item.featured);
  }

  if (q) {
    items = items.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.subCategory.toLowerCase().includes(q) ||
        item.shortDesc.toLowerCase().includes(q)
    );
  }

  return NextResponse.json({ items });
}
