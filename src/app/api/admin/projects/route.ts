import { NextRequest, NextResponse } from "next/server";
import { revalidateTag } from "next/cache";
import { prisma } from "@/lib/prisma";
import { getAdminSession } from "@/lib/auth";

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

  const projects = await prisma.projectCaseStudy.findMany({
    orderBy: [{ featured: "desc" }, { createdAt: "desc" }],
  });
  return NextResponse.json({ projects });
}

export async function POST(request: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const title = String(body.title ?? "").trim();
    const client = String(body.client ?? "").trim();
    const location = String(body.location ?? "").trim();
    const division = String(body.division ?? "CRUSHER").trim();
    const duration = String(body.duration ?? "").trim();
    const metricLabel = String(body.metricLabel ?? "Scope Delivered").trim();
    const metricValue = String(body.metricValue ?? "").trim();
    const summary = String(body.summary ?? "").trim();

    if (!title || !client || !location || !summary) {
      return NextResponse.json(
        { error: "Title, client, location, and summary are required." },
        { status: 400 }
      );
    }

    const base = slugify(title) || "project";
    const exists = await prisma.projectCaseStudy.findUnique({ where: { slug: base } });
    const slug = exists ? `${base}-${Date.now().toString().slice(-4)}` : base;

    const scope = Array.isArray(body.scope)
      ? JSON.stringify(body.scope)
      : typeof body.scope === "string"
      ? body.scope
      : JSON.stringify([]);

    const project = await prisma.projectCaseStudy.create({
      data: {
        slug,
        title,
        client,
        location,
        division,
        duration: duration || "On Schedule",
        metricLabel,
        metricValue: metricValue || "Completed",
        summary,
        scope,
        imageUrl: body.imageUrl ? String(body.imageUrl).trim() : null,
        featured: body.featured !== false,
      },
    });

    revalidateTag("projects", { expire: 0 });
    return NextResponse.json({ project }, { status: 201 });
  } catch (error) {
    console.error("Create project error:", error);
    return NextResponse.json(
      { error: "Failed to create project case study." },
      { status: 500 }
    );
  }
}
