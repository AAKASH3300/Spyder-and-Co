export type DivisionKey = "TRANSPORT" | "EXCAVATOR" | "CRUSHER" | "BLOCKS" | "BUS";

export type AvailabilityStatus = "AVAILABLE" | "ON_REQUEST" | "BUSY";

export type EnquiryStatus = "NEW" | "CONTACTED" | "QUOTED" | "CLOSED";

export interface DivisionMeta {
  key: DivisionKey;
  code: string;
  label: string;
  shortLabel: string;
  tagline: string;
  description: string;
  badgeClass: string;
  defaultImage: string;
  highlights: string[];
}

export const DIVISIONS: Record<DivisionKey, DivisionMeta> = {
  TRANSPORT: {
    key: "TRANSPORT",
    code: "DIV-01",
    label: "Heavy Tipper & Fleet Logistics",
    shortLabel: "Tipper Fleet",
    tagline: "Tata Prima • Ashok Leyland Captain • BharatBenz",
    description:
      "GPS-tracked 6x4 and 8x4 heavy tipper fleet engineered for bulk quarry haulage, aggregate dispatch, and infrastructure earthworks.",
    badgeClass: "bg-slate-100 text-slate-800 border-slate-300",
    defaultImage: "/images/tipper-fleet.svg",
    highlights: ["Tata Prima", "Ashok Leyland Captain", "BharatBenz", "GPS-Tracked Fleet"],
  },
  EXCAVATOR: {
    key: "EXCAVATOR",
    code: "DIV-02",
    label: "Excavators & Earthmoving",
    shortLabel: "Excavators",
    tagline: "Volvo EC210 • Hitachi 210 • JCB JS 140 • Hyundai 210",
    description:
      "Heavy crawler excavators deployed with certified operators for deep foundation works, quarry loading, site grading, and rock breaking.",
    badgeClass: "bg-amber-50 text-amber-900 border-amber-200",
    defaultImage: "/images/excavator-fleet.svg",
    highlights: ["Volvo EC210", "Hitachi ZAXIS 210", "JCB JS 140", "Hyundai 210"],
  },
  CRUSHER: {
    key: "CRUSHER",
    code: "DIV-03",
    label: "Stone Crusher & Aggregates",
    shortLabel: "Crusher Materials",
    tagline: "Own Crusher Unit • M-Sand • P-Sand • 20mm & 40mm Chips",
    description:
      "Direct-from-crusher hydro-washed M-Sand, fine P-Sand, and precision-screened granite aggregates with weighbridge quality control.",
    badgeClass: "bg-stone-100 text-stone-800 border-stone-300",
    defaultImage: "/images/crusher-materials.svg",
    highlights: ["Own Crusher Plant", "IS 383 M-Sand", "Washed P-Sand", "20mm & 40mm Chips"],
  },
  BLOCKS: {
    key: "BLOCKS",
    code: "DIV-04",
    label: "Spyder Construction Blocks",
    shortLabel: "Solid Blocks",
    tagline: "High-Density Vibro-Compacted Solid Blocks",
    description:
      "Precision-molded 4\", 6\", and 8\" Spyder solid concrete blocks manufactured from our own crusher sand and chips for high load strength.",
    badgeClass: "bg-orange-50 text-orange-900 border-orange-200",
    defaultImage: "/images/solid-blocks.svg",
    highlights: ["4\" Partition Blocks", "6\" Structural Blocks", "8\" Heavy Load Blocks", "14-Day Curing"],
  },
  BUS: {
    key: "BUS",
    code: "DIV-05",
    label: "Spyderzlink Intercity Transit",
    shortLabel: "Spyderzlink Bus",
    tagline: "Udumalpet ↔ Chennai Nightly Executive Coaches",
    description:
      "Punctual overnight AC Sleeper and Semi-Sleeper passenger connectivity between Udumalpet and Chennai, plus corporate and group charters.",
    badgeClass: "bg-sky-50 text-sky-900 border-sky-200",
    defaultImage: "/images/spyderzlink-bus.svg",
    highlights: ["Udumalpet → Chennai", "Chennai → Udumalpet", "AC Sleeper Coaches", "Private Charters"],
  },
};

export const DIVISION_ORDER: DivisionKey[] = [
  "TRANSPORT",
  "EXCAVATOR",
  "CRUSHER",
  "BLOCKS",
  "BUS",
];

export const AVAILABILITY_META: Record<
  AvailabilityStatus,
  { label: string; dotClass: string; badgeClass: string }
> = {
  AVAILABLE: {
    label: "Available",
    dotClass: "bg-emerald-600",
    badgeClass: "bg-emerald-50 text-emerald-800 border-emerald-200",
  },
  ON_REQUEST: {
    label: "On Request",
    dotClass: "bg-amber-600",
    badgeClass: "bg-amber-50 text-amber-800 border-amber-200",
  },
  BUSY: {
    label: "Deployed",
    dotClass: "bg-rose-600",
    badgeClass: "bg-rose-50 text-rose-800 border-rose-200",
  },
};

export function formatINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function parseSpecs(specsRaw: string): Record<string, string> {
  try {
    const parsed = JSON.parse(specsRaw);
    if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
      return Object.fromEntries(
        Object.entries(parsed).map(([k, v]) => [k, String(v)])
      );
    }
  } catch {
    // Ignore malformed JSON and return empty specs object
  }
  return {};
}

export interface Desk {
  label: string;
  phone: string;
  whatsapp: string;
}

export function telHref(phone: string): string {
  return `tel:${phone.replace(/\s+/g, "")}`;
}

export function getDesks(settings: Record<string, string>) {
  const main = settings.phone || "+91 94984 11866";
  const materials = settings.materialsPhone || "+91 63696 89567";
  const bus = settings.busPhone || "+91 97099 98888";
  const digits = (value: string) => value.replace(/\D/g, "");

  return {
    main: {
      label: "Spyder & Co",
      phone: main,
      whatsapp: digits(settings.whatsapp || main),
    },
    materials: {
      label: "Construction Blocks & Materials",
      phone: materials,
      whatsapp: digits(materials),
    },
    bus: { label: "Spyderzlink", phone: bus, whatsapp: digits(bus) },
  } satisfies Record<string, Desk>;
}

export function deskForDivision(
  settings: Record<string, string>,
  division: string
): Desk {
  const desks = getDesks(settings);
  if (division === "BUS") return desks.bus;
  if (division === "CRUSHER" || division === "BLOCKS") return desks.materials;
  return desks.main;
}
