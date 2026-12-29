import { formatINR } from "@/lib/constants";

export interface QuoteLine {
  description: string;
  qty: number;
  unit: string;
  rate: number;
}

export interface QuoteInput {
  lines: QuoteLine[];
  distanceKm: number;
  trips: number;
  roundTrip: boolean;
  dieselPrice: number;
  mileageKmpl: number;
  otherPerKm: number;
  gstPercent: number;
}

export interface QuoteDTO extends QuoteInput {
  id: string;
  number: string;
  enquiryId: string | null;
  customerName: string;
  phone: string;
  email: string | null;
  location: string | null;
  validDays: number;
  notes: string | null;
  total: number;
  createdAt: string;
}

/** Transport = km travelled x (diesel cost per km + other running cost per km). */
export function quoteTotals(q: QuoteInput) {
  const goods = q.lines.reduce((sum, l) => sum + l.qty * l.rate, 0);
  const km = q.distanceKm * (q.roundTrip ? 2 : 1) * q.trips;
  const fuelPerKm = q.mileageKmpl > 0 ? q.dieselPrice / q.mileageKmpl : 0;
  const transport = Math.round(km * (fuelPerKm + q.otherPerKm));
  const gst = Math.round(((goods + transport) * q.gstPercent) / 100);
  return { goods, km, transport, gst, total: Math.round(goods + transport + gst) };
}

export function parseLines(raw: string): QuoteLine[] {
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

/** Plain-text quotation for WhatsApp and email. Internal fuel figures are left out. */
export function quoteMessage(q: QuoteDTO, deskPhone: string) {
  const t = quoteTotals(q);
  return [
    `Spyder & Co — Quotation ${q.number}`,
    `Dear ${q.customerName},`,
    "",
    ...q.lines.map(
      (l) => `• ${l.description}: ${l.qty} ${l.unit} x ${formatINR(l.rate)} = ${formatINR(l.qty * l.rate)}`
    ),
    t.transport ? `• Transport${q.location ? ` to ${q.location}` : ""}: ${formatINR(t.transport)}` : "",
    t.gst ? `• GST ${q.gstPercent}%: ${formatINR(t.gst)}` : "",
    "",
    `Total: ${formatINR(t.total)}`,
    `Valid for ${q.validDays} days. Rates may change with market and diesel prices.`,
    q.notes ?? "",
    `Contact: ${deskPhone}`,
  ]
    .filter((line, i, all) => line !== "" || all[i - 1] !== "")
    .join("\n");
}

/** wa.me needs a country code; local 10-digit numbers are assumed Indian. */
export function whatsappDigits(phone: string) {
  const digits = phone.replace(/\D/g, "").replace(/^0+/, "");
  return digits.length === 10 ? `91${digits}` : digits;
}
