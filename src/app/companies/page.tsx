import type { Metadata } from "next";
import { getSiteSettings } from "@/lib/data";
import { PublicShell } from "@/components/PublicShell";
import { GroupCompanies } from "@/components/GroupCompanies";

export const metadata: Metadata = {
  title: "Our Companies | Spyder & Co",
  description: "The companies of the Spyder & Co group: fleet and earthmoving, construction materials, Spyderzlink and Spyder Mines.",
};

export default async function CompaniesPage() {
  const settings = await getSiteSettings();
  return (
    <PublicShell settings={settings}>
      <GroupCompanies />
    </PublicShell>
  );
}
