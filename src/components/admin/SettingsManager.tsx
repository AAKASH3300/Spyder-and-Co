"use client";

import { useState } from "react";
import { Save, Check } from "lucide-react";

const FIELD_DEFS = [
  { key: "companyName", label: "Company Name" },
  { key: "tagline", label: "Brand Tagline" },
  { key: "phone", label: "Primary Phone" },
  { key: "whatsapp", label: "WhatsApp Number (digits with country code)" },
  { key: "busPhone", label: "Spyderzlink Phone" },
  { key: "materialsPhone", label: "Construction Blocks & Materials Phone" },
  { key: "email", label: "Official Email" },
  { key: "headOfficeAddress", label: "Head Office Address" },
  { key: "crusherAddress", label: "Crusher Unit Address" },
  { key: "busDepartureUdumalpet", label: "Spyderzlink Udumalpet → Chennai Timing" },
  { key: "busDepartureChennai", label: "Spyderzlink Chennai → Udumalpet Timing" },
  { key: "busBookingUrl", label: "External Bus Booking URL (Optional)" },
];

export function SettingsManager({
  initialSettings,
}: {
  initialSettings: Record<string, string>;
}) {
  const [settings, setSettings] = useState<Record<string, string>>(initialSettings);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setSaved(false);
    try {
      const res = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ settings }),
      });
      if (res.ok) {
        setSaved(true);
        setTimeout(() => setSaved(false), 3000);
      }
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="font-display text-2xl font-bold text-slate-950">
          Site, Contact &amp; Spyderzlink Settings
        </h1>
        <p className="text-sm text-slate-600">
          Update contact numbers, crusher addresses, and bus departure timings.
        </p>
      </div>

      {saved && (
        <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800 flex items-center gap-2">
          <Check className="w-4 h-4" /> Settings updated across the live site.
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="rounded-xl border border-slate-200 bg-white p-6 space-y-4 shadow-sm"
      >
        {FIELD_DEFS.map((field) => (
          <div key={field.key}>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              {field.label}
            </label>
            <input
              type="text"
              value={settings[field.key] ?? ""}
              onChange={(e) =>
                setSettings((prev) => ({
                  ...prev,
                  [field.key]: e.target.value,
                }))
              }
              className="w-full rounded-lg bg-white border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-slate-900"
            />
          </div>
        ))}

        <div className="pt-2">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-semibold px-5 py-2.5 text-sm transition-colors cursor-pointer disabled:opacity-60"
          >
            <Save className="w-4 h-4" />
            {saving ? "Saving..." : "Save Settings"}
          </button>
        </div>
      </form>
    </div>
  );
}
