"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Plus, X } from "lucide-react";
import { formatINR } from "@/lib/constants";
import { quoteTotals, type QuoteLine } from "@/lib/quote";
import { VolumeCalculator } from "@/components/VolumeCalculator";
import type { CatalogItemDTO } from "@/components/admin/CatalogManager";

interface EnquirySummary {
  id: string;
  name: string;
  phone: string;
  email: string | null;
  location: string | null;
  itemName: string | null;
  quantity: string | null;
  message: string;
}

type DraftLine = { description: string; qty: string; unit: string; rate: string };

const input =
  "w-full rounded-lg bg-white border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:outline-none focus:border-slate-900";
const card = "rounded-xl border border-slate-200 bg-white p-5 space-y-4 shadow-sm";

function Field({
  label,
  value,
  onChange,
  type = "number",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
}) {
  return (
    <label className="block">
      <span className="block text-xs font-semibold text-slate-700 mb-1">{label}</span>
      <input
        type={type}
        min={type === "number" ? 0 : undefined}
        step="any"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={input}
      />
    </label>
  );
}

export function QuoteBuilder({
  items,
  enquiry,
  fuel,
  history,
}: {
  items: CatalogItemDTO[];
  enquiry: EnquirySummary | null;
  fuel: { dieselPrice: number; mileageKmpl: number; otherPerKm: number };
  history: { id: string; number: string; customerName: string; total: number; createdAt: string }[];
}) {
  const router = useRouter();
  const [lines, setLines] = useState<DraftLine[]>([]);
  const [form, setForm] = useState({
    customerName: enquiry?.name ?? "",
    phone: enquiry?.phone ?? "",
    email: enquiry?.email ?? "",
    location: enquiry?.location ?? "",
    distanceKm: "",
    trips: "1",
    dieselPrice: fuel.dieselPrice ? String(fuel.dieselPrice) : "",
    mileageKmpl: fuel.mileageKmpl ? String(fuel.mileageKmpl) : "",
    otherPerKm: fuel.otherPerKm ? String(fuel.otherPerKm) : "",
    gstPercent: "",
    validDays: "7",
    notes: "",
  });
  const [roundTrip, setRoundTrip] = useState(true);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const set = (key: keyof typeof form) => (value: string) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const parsed: QuoteLine[] = lines.map((l) => ({
    ...l,
    qty: Number(l.qty) || 0,
    rate: Number(l.rate) || 0,
  }));
  const totals = quoteTotals({
    lines: parsed,
    distanceKm: Number(form.distanceKm) || 0,
    trips: Number(form.trips) || 0,
    roundTrip,
    dieselPrice: Number(form.dieselPrice) || 0,
    mileageKmpl: Number(form.mileageKmpl) || 0,
    otherPerKm: Number(form.otherPerKm) || 0,
    gstPercent: Number(form.gstPercent) || 0,
  });

  function addItem(slug: string, qty = 1) {
    const item = items.find((i) => i.slug === slug);
    if (!item) return;
    setLines((prev) => [
      ...prev,
      {
        description: item.name,
        qty: String(qty),
        unit: item.unit.replace(/^per\s+/i, ""),
        rate: String(item.price),
      },
    ]);
  }

  const editLine = (index: number, key: keyof DraftLine, value: string) =>
    setLines((prev) => prev.map((l, i) => (i === index ? { ...l, [key]: value } : l)));

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError("");
    const res = await fetch("/api/admin/quotes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, roundTrip, lines: parsed, enquiryId: enquiry?.id }),
    });
    const data = await res.json();
    if (res.ok) {
      router.push(`/admin/quotes/${data.id}`);
    } else {
      setError(data.error);
      setSaving(false);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-slate-950">Quotations</h1>
        <p className="text-sm text-slate-600">
          Set today&apos;s rates and transport cost, then send the quotation to the customer.
        </p>
      </div>

      {enquiry && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950">
          <p className="font-semibold">Customer request</p>
          <p>{[enquiry.itemName, enquiry.quantity].filter(Boolean).join(" • ")}</p>
          <p>{enquiry.message}</p>
        </div>
      )}

      <form onSubmit={save} className="space-y-5">
        <div className={card}>
          <h2 className="font-display font-bold">Customer</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            <Field label="Name" type="text" value={form.customerName} onChange={set("customerName")} />
            <Field label="Phone / WhatsApp" type="text" value={form.phone} onChange={set("phone")} />
            <Field label="Email (optional)" type="email" value={form.email} onChange={set("email")} />
            <Field label="Delivery site" type="text" value={form.location} onChange={set("location")} />
          </div>
        </div>

        <div className={card}>
          <h2 className="font-display font-bold">Items and today&apos;s rates</h2>
          <select
            value=""
            onChange={(e) => addItem(e.target.value)}
            className={input}
            aria-label="Add item from catalogue"
          >
            <option value="">+ Add item from catalogue…</option>
            {items.map((item) => (
              <option key={item.id} value={item.slug}>
                {item.name} — {formatINR(item.price)} {item.unit}
              </option>
            ))}
          </select>

          {lines.map((line, i) => (
            <div key={i} className="grid grid-cols-12 gap-2 items-end">
              <div className="col-span-12 sm:col-span-5">
                <Field label="Description" type="text" value={line.description} onChange={(v) => editLine(i, "description", v)} />
              </div>
              <div className="col-span-3 sm:col-span-2">
                <Field label="Qty" value={line.qty} onChange={(v) => editLine(i, "qty", v)} />
              </div>
              <div className="col-span-3 sm:col-span-2">
                <Field label="Unit" type="text" value={line.unit} onChange={(v) => editLine(i, "unit", v)} />
              </div>
              <div className="col-span-5 sm:col-span-2">
                <Field label="Rate (₹)" value={line.rate} onChange={(v) => editLine(i, "rate", v)} />
              </div>
              <button
                type="button"
                onClick={() => setLines((prev) => prev.filter((_, n) => n !== i))}
                className="col-span-1 h-10 flex items-center justify-center text-slate-500 hover:text-rose-600 cursor-pointer"
                aria-label="Remove line"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ))}

          <button
            type="button"
            onClick={() => setLines((prev) => [...prev, { description: "", qty: "1", unit: "unit", rate: "" }])}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" /> Custom line
          </button>
        </div>

        <div className={card}>
          <h2 className="font-display font-bold">Transport</h2>
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
            <Field label="Distance one way (km)" value={form.distanceKm} onChange={set("distanceKm")} />
            <Field label="Trips" value={form.trips} onChange={set("trips")} />
            <Field label="Diesel (₹ / litre)" value={form.dieselPrice} onChange={set("dieselPrice")} />
            <Field label="Mileage (km / litre)" value={form.mileageKmpl} onChange={set("mileageKmpl")} />
            <Field label="Driver & wear (₹ / km)" value={form.otherPerKm} onChange={set("otherPerKm")} />
          </div>
          <label className="flex items-center gap-2 text-sm text-slate-700">
            <input type="checkbox" checked={roundTrip} onChange={(e) => setRoundTrip(e.target.checked)} />
            Charge the return journey
          </label>
        </div>

        <div className={card}>
          <div className="grid sm:grid-cols-3 gap-3">
            <Field label="GST %" value={form.gstPercent} onChange={set("gstPercent")} />
            <Field label="Valid for (days)" value={form.validDays} onChange={set("validDays")} />
            <Field label="Note to customer" type="text" value={form.notes} onChange={set("notes")} />
          </div>
          <dl className="text-sm space-y-1 border-t border-slate-100 pt-3">
            {[
              ["Items", totals.goods],
              [`Transport (${totals.km} km)`, totals.transport],
              ["GST", totals.gst],
            ].map(([label, value]) => (
              <div key={label} className="flex justify-between">
                <dt className="text-slate-500">{label}</dt>
                <dd className="tabular-nums">{formatINR(value as number)}</dd>
              </div>
            ))}
            <div className="flex justify-between text-lg font-bold">
              <dt>Total</dt>
              <dd className="tabular-nums">{formatINR(totals.total)}</dd>
            </div>
          </dl>
          {error && <p className="text-sm text-rose-700">{error}</p>}
          <button
            disabled={saving}
            className="rounded-lg bg-slate-900 text-white font-semibold px-5 py-2.5 text-sm cursor-pointer disabled:opacity-60"
          >
            {saving ? "Saving..." : "Generate quotation"}
          </button>
        </div>
      </form>

      <details className="rounded-xl border border-slate-200 bg-white p-4">
        <summary className="cursor-pointer text-sm font-semibold">
          Material quantity calculator (wall or slab)
        </summary>
        <div className="pt-4">
          <VolumeCalculator onAdd={(picked) => picked.forEach((p) => addItem(p.slug, p.qty))} />
        </div>
      </details>

      <div className={card}>
        <h2 className="font-display font-bold">Recent quotations</h2>
        {history.length === 0 && <p className="text-sm text-slate-500">None yet.</p>}
        <ul className="divide-y divide-slate-100">
          {history.map((q) => (
            <li key={q.id}>
              <Link href={`/admin/quotes/${q.id}`} className="flex justify-between gap-3 py-2 text-sm hover:text-amber-700">
                <span>
                  {q.number} • {q.customerName}
                </span>
                <span className="tabular-nums font-semibold">{formatINR(q.total)}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
