import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, PhoneCall } from "lucide-react";
import { getSiteSettings } from "@/lib/data";
import { deskForDivision, DIVISIONS, telHref } from "@/lib/constants";
import { COMPANIES } from "@/lib/companies";
import { PublicShell } from "@/components/PublicShell";
import { DivisionViewer } from "@/components/three/DivisionViewer";

export function generateStaticParams() {
  return COMPANIES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const company = COMPANIES.find((c) => c.slug === slug);
  return company
    ? { title: `${company.name} | Spyder & Co`, description: company.summary }
    : {};
}

export default async function CompanyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const company = COMPANIES.find((c) => c.slug === slug);
  if (!company) notFound();

  const settings = await getSiteSettings();
  const division = company.divisions[0];
  const desk = deskForDivision(settings, division ?? "GENERAL");

  return (
    <PublicShell settings={settings}>
      <section className="bg-[#0B1120] text-white bg-blueprint-grid">
        <div className="container-enterprise py-14 grid lg:grid-cols-2 gap-10 items-center">
          <div className="space-y-5">
            <Link href="/companies" className="text-xs font-mono uppercase tracking-wider text-slate-400 hover:text-white">
              A Spyder &amp; Co company
            </Link>
            <div className="flex items-center gap-4">
              <span className={`w-16 h-16 shrink-0 rounded-xl flex items-center justify-center font-display text-2xl font-extrabold ${company.accent.mark}`}>
                {company.monogram}
              </span>
              <h1 className="font-display text-3xl sm:text-4xl font-extrabold">{company.name}</h1>
            </div>
            <p className="text-slate-300 leading-relaxed max-w-xl">{company.about}</p>
            <div className="flex flex-wrap gap-3">
              <Link
                href={`/contact?division=${division ?? "GENERAL"}`}
                className="inline-flex items-center gap-2 rounded-lg bg-white text-slate-950 font-semibold px-5 py-3 text-sm"
              >
                {company.comingSoon ? "Register interest" : "Request a Quotation"}
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={telHref(desk.phone)}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-600 px-5 py-3 text-sm font-medium"
              >
                <PhoneCall className="w-4 h-4" /> {desk.phone}
              </a>
            </div>
          </div>
          {division && (
            <div className="rounded-xl overflow-hidden border border-slate-800">
              <DivisionViewer division={division} />
            </div>
          )}
        </div>
      </section>

      {!company.comingSoon && (
        <section className="py-14 container-enterprise space-y-8">
          <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {company.offerings.map((offering) => (
              <li key={offering} className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium">
                <CheckCircle2 className="w-4 h-4 text-amber-700 shrink-0" /> {offering}
              </li>
            ))}
          </ul>
          <div className="grid md:grid-cols-2 gap-5">
            {company.divisions.map((key) => (
              <Link
                key={key}
                href={`/services?division=${key}`}
                className="rounded-xl border border-slate-200 p-6 hover:border-slate-400"
              >
                <h2 className="font-display text-xl font-bold">{DIVISIONS[key].label}</h2>
                <p className="text-sm text-slate-600 mt-2">{DIVISIONS[key].description}</p>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold">
                  See the range <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </PublicShell>
  );
}
