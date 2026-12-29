import type { DivisionKey } from "@/lib/constants";

export interface Company {
  slug: string;
  name: string;
  monogram: string;
  sector: string;
  summary: string;
  about: string;
  divisions: DivisionKey[];
  offerings: string[];
  accent: { mark: string; text: string };
  comingSoon?: boolean;
}

/** Companies under the Spyder & Co holding group. Add a new one here. */
export const COMPANIES: Company[] = [
  {
    slug: "fleet-earthmoving",
    name: "Spyder & Co Fleet",
    monogram: "SF",
    sector: "Haulage & Earthmoving",
    summary: "Heavy tippers and excavators for quarry, road and building work.",
    about:
      "Operated directly by Spyder & Co: tipper haulage for bulk materials and excavators with operators for foundations, site grading and quarry loading.",
    divisions: ["TRANSPORT", "EXCAVATOR"],
    offerings: ["Tipper haulage", "Excavator hire", "Site clearing & grading", "Foundation excavation"],
    accent: { mark: "bg-amber-500 text-slate-950", text: "text-amber-700" },
  },
  {
    slug: "construction-materials",
    name: "Spyder Construction Blocks & Materials",
    monogram: "SC",
    sector: "Building Materials",
    summary: "Solid blocks, M-Sand, P-Sand and aggregates from our own crusher.",
    about:
      "Vibro-compacted solid blocks and crushed stone products, supplied to contractors, builders and home owners with delivery to site.",
    divisions: ["BLOCKS", "CRUSHER"],
    offerings: ['4", 6" and 8" solid blocks', "M-Sand & P-Sand", "12mm, 20mm & 40mm aggregates", "Delivery to site"],
    accent: { mark: "bg-orange-600 text-white", text: "text-orange-700" },
  },
  {
    slug: "spyderzlink",
    name: "Spyderzlink",
    monogram: "SZ",
    sector: "Passenger Transport",
    summary: "Overnight coaches between Udumalpet and Chennai, and private charters.",
    about:
      "Nightly AC Sleeper and Semi-Sleeper services in both directions, plus coach charters for weddings, colleges and corporate travel.",
    divisions: ["BUS"],
    offerings: ["Udumalpet → Chennai", "Chennai → Udumalpet", "Group & event charters", "Corporate travel"],
    accent: { mark: "bg-sky-600 text-white", text: "text-sky-700" },
  },
  {
    slug: "spyder-mines",
    name: "Spyder Mines",
    monogram: "SM",
    sector: "Mining",
    summary: "Our upcoming mining company.",
    about: "Spyder Mines is in planning. Details will be announced here.",
    divisions: [],
    offerings: [],
    accent: { mark: "bg-slate-700 text-white", text: "text-slate-600" },
    comingSoon: true,
  },
];
