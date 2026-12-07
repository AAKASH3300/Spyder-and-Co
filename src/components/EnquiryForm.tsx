"use client";

import { useState } from "react";
import { Send, CheckCircle2, PhoneCall, MessageCircle } from "lucide-react";
import { DIVISIONS, DIVISION_ORDER, formatINR, type DivisionKey } from "@/lib/constants";

export function EnquiryForm({
  initialDivision = "CRUSHER",
  initialItem = "",
  initialQty = "",
  initialEstimate,
  whatsappNumber = "919876543210",
  phone = "+91 98765 43210",
}: {
  initialDivision?: string;
  initialItem?: string;
  initialQty?: string;
  initialEstimate?: number;
  whatsappNumber?: string;
  phone?: string;
}) {
  const [name, setName] = useState("");
  const [phoneInput, setPhoneInput] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [division, setDivision] = useState(
    initialDivision in DIVISIONS || initialDivision === "GENERAL"
      ? initialDivision
      : "CRUSHER"
  );
  const [itemName, setItemName] = useState(initialItem);
  const [quantity, setQuantity] = useState(initialQty);
  const [location, setLocation] = useState("");
  const [message, setMessage] = useState(
    initialItem
      ? `Interested in ${initialItem}${
          initialQty ? ` (${initialQty})` : ""
        }. Please share availability and final quote.`
      : ""
  );
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone: phoneInput,
          email,
          company,
          division,
          itemName,
          quantity,
          location,
          message,
          estimatedTotal: initialEstimate ?? null,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not submit enquiry.");
        setSubmitting(false);
        return;
      }
      setSubmitted(true);
    } catch {
      setError("Network error while submitting your enquiry.");
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div className="rounded-3xl border border-emerald-500/30 bg-emerald-500/10 p-8 text-center space-y-4">
        <div className="w-14 h-14 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <h2 className="font-display text-2xl font-bold text-white">
          Enquiry Received by Spyder &amp; Co
        </h2>
        <p className="text-sm text-zinc-300 max-w-md mx-auto">
          Thank you, <strong>{name}</strong>. Our operations desk has logged your request and will contact you on <strong>{phoneInput}</strong> shortly.
        </p>
        <button
          onClick={() => {
            setSubmitted(false);
            setName("");
            setPhoneInput("");
            setMessage("");
          }}
          className="rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 font-semibold px-5 py-2.5 text-sm cursor-pointer"
        >
          Send Another Enquiry
        </button>
      </div>
    );
  }

  const locationLabel =
    division === "BUS"
      ? "Boarding & Dropping Point (e.g. Udumalpet to Kilambakkam)"
      : "Delivery Site / Project Location";

  const whatsappUrl = `https://wa.me/${whatsappNumber.replace(
    /[^\d]/g,
    ""
  )}?text=${encodeURIComponent(
    `Hello Spyder & Co, I would like a quote for ${
      itemName || DIVISIONS[division as DivisionKey]?.label || "your services"
    }.`
  )}`;

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-zinc-800 bg-zinc-900/60 p-6 sm:p-8 space-y-5"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-zinc-800">
        <div>
          <h2 className="font-display text-xl font-bold text-white">
            Send Quote or Booking Enquiry
          </h2>
          <p className="text-xs text-zinc-400">
            Directly routed to our Udumalpet &amp; fleet dispatch inbox.
          </p>
        </div>
        {initialEstimate && (
          <div className="rounded-xl bg-amber-500/15 border border-amber-500/30 px-3.5 py-2 text-right">
            <p className="text-[10px] font-mono text-amber-300 uppercase">
              Attached Estimate
            </p>
            <p className="text-base font-bold text-amber-400">
              {formatINR(initialEstimate)}
            </p>
          </div>
        )}
      </div>

      {error && (
        <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-300">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs text-zinc-400 mb-1.5">
            Your Name *
          </label>
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Full Name"
            className="w-full rounded-xl bg-zinc-950 border border-zinc-800 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-amber-500"
          />
        </div>

        <div>
          <label className="block text-xs text-zinc-400 mb-1.5">
            Phone / WhatsApp *
          </label>
          <input
            required
            value={phoneInput}
            onChange={(e) => setPhoneInput(e.target.value)}
            placeholder="+91 98XXX XXXXX"
            className="w-full rounded-xl bg-zinc-950 border border-zinc-800 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-amber-500"
          />
        </div>

        <div>
          <label className="block text-xs text-zinc-400 mb-1.5">
            Email (Optional)
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className="w-full rounded-xl bg-zinc-950 border border-zinc-800 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-amber-500"
          />
        </div>

        <div>
          <label className="block text-xs text-zinc-400 mb-1.5">
            Company / Project Name (Optional)
          </label>
          <input
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Builder / Contractor Name"
            className="w-full rounded-xl bg-zinc-950 border border-zinc-800 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-amber-500"
          />
        </div>

        <div>
          <label className="block text-xs text-zinc-400 mb-1.5">
            Business Division *
          </label>
          <select
            value={division}
            onChange={(e) => setDivision(e.target.value)}
            className="w-full rounded-xl bg-zinc-950 border border-zinc-800 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-amber-500"
          >
            {DIVISION_ORDER.map((key) => (
              <option key={key} value={key}>
                {DIVISIONS[key].label}
              </option>
            ))}
            <option value="GENERAL">General Enquiry</option>
          </select>
        </div>

        <div>
          <label className="block text-xs text-zinc-400 mb-1.5">
            Item / Machine / Route
          </label>
          <input
            value={itemName}
            onChange={(e) => setItemName(e.target.value)}
            placeholder="e.g. M-Sand, Hitachi 210, Tata Prima, Bus Seat"
            className="w-full rounded-xl bg-zinc-950 border border-zinc-800 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-amber-500"
          />
        </div>

        <div>
          <label className="block text-xs text-zinc-400 mb-1.5">
            Quantity / Duration
          </label>
          <input
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            placeholder="e.g. 10 Units, 500 Blocks, 15 Days, 2 Seats"
            className="w-full rounded-xl bg-zinc-950 border border-zinc-800 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-amber-500"
          />
        </div>

        <div>
          <label className="block text-xs text-zinc-400 mb-1.5">
            {locationLabel}
          </label>
          <input
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="City / Site / Boarding Point"
            className="w-full rounded-xl bg-zinc-950 border border-zinc-800 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-amber-500"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs text-zinc-400 mb-1.5">
          Project / Requirement Details *
        </label>
        <textarea
          required
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us your schedule, material grades, or travel dates..."
          className="w-full rounded-xl bg-zinc-950 border border-zinc-800 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-amber-500"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
        <div className="flex flex-wrap gap-2">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 px-4 py-2.5 text-xs font-semibold transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            WhatsApp Desk
          </a>
          <a
            href={`tel:${phone.replace(/\s+/g, "")}`}
            className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-800 hover:border-zinc-700 bg-zinc-950 text-zinc-300 px-4 py-2.5 text-xs font-semibold transition-colors"
          >
            <PhoneCall className="w-4 h-4 text-amber-400" />
            {phone}
          </a>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center gap-2 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-60 text-zinc-950 font-bold px-6 py-3 text-sm transition-colors cursor-pointer"
        >
          <Send className="w-4 h-4" />
          {submitting ? "Submitting..." : "Submit Enquiry"}
        </button>
      </div>
    </form>
  );
}
