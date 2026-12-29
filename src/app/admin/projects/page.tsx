import { Suspense } from "react";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getAdminSession } from "@/lib/auth";
import { AdminShell } from "@/components/admin/AdminShell";
import { ProjectsManager } from "@/components/admin/ProjectsManager";

async function AdminProjectsContent() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  const projects = await prisma.projectCaseStudy.findMany({
    orderBy: [{ featured: "desc" }, { createdAt: "desc" }],
  });

  return (
    <AdminShell adminEmail={session.email} adminName={session.name}>
      <ProjectsManager initialProjects={projects} />
    </AdminShell>
  );
}

export default function AdminProjectsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-slate-50 text-slate-500 flex items-center justify-center">
          Loading Projects Manager...
        </div>
      }
    >
      <AdminProjectsContent />
    </Suspense>
  );
}
