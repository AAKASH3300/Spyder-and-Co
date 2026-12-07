"use client";

import { useState } from "react";
import { Save, Check } from "lucide-react";

const FIELD_DEFS = [
  { key: "companyName", label: "Company Name" },
  { key: "tagline", label: "Brand Tagline" },
  { key: "phone", label: "Primary Phone" },
  { key: "whatsapp", label: "WhatsApp Number (digits with country code)" },
  { key: "email", label: "Official Email" },
  { key: "headOfficeAddress", label: "Head Office Address" },
  { key: "crusherAddress", label: "Crusher Unit Address" },
  { key: "busDepartureUdumalpet", label: "Spyderzlink Udumalpet → Chennai Timing" },
  { key: "busDepartureChennai", label: "Spyderzlink Chennai → Udumalpet Timing" },
  { key: "busBookingUrl", label: "External Bus Booking URL (Optional)" },
  { key: "announcementText", label: "Live Ticker Announcement" },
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
        <h1 className="text-2xl font-bold text-white">
          Site, Contact &amp; Spyderzlink Settings
        </h1>
        <p className="text-sm text-zinc-400">
          Update contact numbers, crusher addresses, bus timings, and live ticker text.
        </p>
      </div>

      {saved && (
        <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300 flex items-center gap-2">
          <Check className="w-4 h-4" /> Settings updated across the live site!
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 space-y-4"
      >
        {FIELD_DEFS.map((field) => (
          <div key={field.key}>
            <label className="block text-xs font-medium text-zinc-400 mb-1.5">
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
              className="w-full rounded-xl bg-zinc-950 border border-zinc-800 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-amber-500"
            />
          </div>
        ))}

        <div className="pt-2">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 font-semibold px-5 py-2.5 text-sm transition-colors cursor-pointer disabled:opacity-60"
          >
            <Save className="w-4 h-4" />
            {saving ? "Saving..." : "Save Site Settings"}
          </button>
        </div>
      </form>
    </div>
  );
}
