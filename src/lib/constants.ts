export type DivisionKey = "TRANSPORT" | "EXCAVATOR" | "CRUSHER" | "BLOCKS" | "BUS";

export type AvailabilityStatus = "AVAILABLE" | "ON_REQUEST" | "BUSY";

export type EnquiryStatus = "NEW" | "CONTACTED" | "QUOTED" | "CLOSED";

export interface DivisionMeta {
  key: DivisionKey;
  label: string;
  shortLabel: string;
  tagline: string;
  description: string;
  accent: string;
  badgeClass: string;
  defaultImage: string;
  highlights: string[];
}

export const DIVISIONS: Record<DivisionKey, DivisionMeta> = {
  TRANSPORT: {
    key: "TRANSPORT",
    label: "Tipper & Heavy Transport",
    shortLabel: "Tippers",
    tagline: "Tata Prima • Ashok Leyland Captain • BharatBenz",
    description:
      "High-capacity 6x4 & 8x4 tipper fleet engineered for bulk quarry haulage, aggregate dispatch, and infrastructure earthmoving.",
    accent: "from-amber-500 to-orange-600",
    badgeClass: "bg-amber-500/15 text-amber-300 border-amber-500/30",
    defaultImage: "/images/tipper-fleet.svg",
    highlights: ["Tata Prima", "Ashok Leyland Captain", "BharatBenz", "GPS-Tracked Fleet"],
  },
  EXCAVATOR: {
    key: "EXCAVATOR",
    label: "Excavators & Earthmoving",
    shortLabel: "Excavators",
    tagline: "Volvo • Hitachi 210 • JS 140 • Hyundai 210",
    description:
      "Heavy crawler excavators with skilled operators for deep foundations, quarry loading, land grading, and rock breaking.",
    accent: "from-yellow-500 to-amber-600",
    badgeClass: "bg-yellow-500/15 text-yellow-300 border-yellow-500/30",
    defaultImage: "/images/excavator-fleet.svg",
    highlights: ["Volvo EC210", "Hitachi 210", "JCB JS 140", "Hyundai 210"],
  },
  CRUSHER: {
    key: "CRUSHER",
    label: "Crusher & Construction Materials",
    shortLabel: "Crusher Materials",
    tagline: "Own Crusher Unit • M-Sand • P-Sand • 20mm & 40mm Chips",
    description:
      "Direct-from-crusher washed M-Sand, fine P-Sand, and angular granite aggregates screened for strength and consistency.",
    accent: "from-stone-400 to-amber-500",
    badgeClass: "bg-stone-400/15 text-stone-200 border-stone-400/30",
    defaultImage: "/images/crusher-materials.svg",
    highlights: ["Own Crusher Plant", "Double-Washed M-Sand", "Fine P-Sand", "20mm & 40mm Chips"],
  },
  BLOCKS: {
    key: "BLOCKS",
    label: "Spyder Construction Blocks",
    shortLabel: "Solid Blocks",
    tagline: "High-Density Vibro-Compacted Solid Blocks",
    description:
      "Precision-molded 4\", 6\", and 8\" Spyder solid concrete blocks manufactured using our own crusher aggregates for maximum strength.",
    accent: "from-orange-500 to-red-600",
    badgeClass: "bg-orange-500/15 text-orange-300 border-orange-500/30",
    defaultImage: "/images/solid-blocks.svg",
    highlights: ["4\" Partition Blocks", "6\" Structural Blocks", "8\" Heavy Load Blocks", "14-Day Curing"],
  },
  BUS: {
    key: "BUS",
    label: "Spyderzlink Omni Bus",
    shortLabel: "Spyderzlink Bus",
    tagline: "Udumalpet ↔ Chennai Nightly Luxury Coaches",
    description:
      "Seamless overnight AC Sleeper and Semi-Sleeper connectivity between Udumalpet and Chennai, plus full-coach private charters.",
    accent: "from-cyan-400 to-blue-600",
    badgeClass: "bg-cyan-500/15 text-cyan-300 border-cyan-500/30",
    defaultImage: "/images/spyderzlink-bus.svg",
    highlights: ["Udumalpet → Chennai", "Chennai → Udumalpet", "AC Sleeper Berths", "Group Charters"],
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
    label: "Available Now",
    dotClass: "bg-emerald-400",
    badgeClass: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
  },
  ON_REQUEST: {
    label: "On Request",
    dotClass: "bg-amber-400",
    badgeClass: "bg-amber-500/15 text-amber-300 border-amber-500/30",
  },
  BUSY: {
    label: "Currently Booked",
    dotClass: "bg-rose-400",
    badgeClass: "bg-rose-500/15 text-rose-300 border-rose-500/30",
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
