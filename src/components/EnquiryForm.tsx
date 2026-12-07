"use client";

import { useState } from "react";
import {
  Send,
  CheckCircle2,
  PhoneCall,
  MessageCircle,
  ArrowRight,
  ArrowLeft,
} from "lucide-react";
import { DIVISIONS, DIVISION_ORDER, formatINR, type DivisionKey } from "@/lib/constants";

const STEPS = [
  { id: 0, code: "01", title: "Contact Details" },
  { id: 1, code: "02", title: "Division & Asset" },
  { id: 2, code: "03", title: "Location & Schedule" },
];

export function EnquiryForm({
  initialDivision = "CRUSHER",
  initialItem = "",
  initialQty = "",
  initialLocation = "",
  initialEstimate,
  whatsappNumber = "919876543210",
  phone = "+91 98765 43210",
}: {
  initialDivision?: string;
  initialItem?: string;
  initialQty?: string;
  initialLocation?: string;
  initialEstimate?: number;
  whatsappNumber?: string;
  phone?: string;
}) {
  const [step, setStep] = useState(0);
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
  const [location, setLocation] = useState(initialLocation);
  const [message, setMessage] = useState(
    initialItem
      ? `Requesting quote and availability for ${initialItem}${
          initialQty ? ` (${initialQty})` : ""
        }.`
      : ""
  );
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  function goToNextStep() {
    setError(null);
    if (step === 0 && (!name.trim() || !phoneInput.trim())) {
      setError("Please enter your full name and phone/WhatsApp number.");
      return;
    }
    setStep((s) => Math.min(2, s + 1));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (step < 2) {
      goToNextStep();
      return;
    }

    if (!message.trim()) {
      setError("Please add brief requirement details before submitting.");
      return;
    }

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
      <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-8 text-center space-y-4">
        <div className="w-12 h-12 rounded-lg bg-emerald-600 text-white flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        <h2 className="font-display text-2xl font-bold text-slate-950">
          Enquiry Logged with Spyder &amp; Co
        </h2>
        <p className="text-sm text-slate-700 max-w-md mx-auto">
          Thank you, <strong>{name}</strong>. Our dispatch &amp; operations team has logged your request and will contact you on <strong>{phoneInput}</strong>.
        </p>
        <button
          onClick={() => {
            setSubmitted(false);
            setStep(0);
            setName("");
            setPhoneInput("");
            setMessage("");
          }}
          className="rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-semibold px-5 py-2.5 text-sm cursor-pointer"
        >
          Submit Another Request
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
    `Hello Spyder & Co, I would like a formal quote for ${
      itemName || DIVISIONS[division as DivisionKey]?.label || "your services"
    }.`
  )}`;

  const inputClass =
    "w-full rounded-lg bg-white border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-slate-900";

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm space-y-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200">
        <div>
          <h2 className="font-display text-xl font-bold text-slate-950">
            Guided Quote &amp; Booking Request
          </h2>
          <p className="text-xs text-slate-500">
            Step {step + 1} of 3 — {STEPS[step].title}
          </p>
        </div>
        {initialEstimate && (
          <div className="rounded-lg bg-slate-50 border border-slate-200 px-3.5 py-2 text-right">
            <p className="text-[10px] font-mono text-slate-500 uppercase">
              Attached Estimate
            </p>
            <p className="text-base font-bold text-slate-950 tabular-nums">
              {formatINR(initialEstimate)}
            </p>
          </div>
        )}
      </div>

      {/* Stepper Indicator */}
      <div className="grid grid-cols-3 gap-2">
        {STEPS.map((s) => {
          const active = s.id === step;
          const completed = s.id < step;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => {
                if (s.id <= step) setStep(s.id);
              }}
              className={`text-left rounded-lg border px-3 py-2.5 transition-colors cursor-pointer ${
                active
                  ? "border-slate-900 bg-slate-900 text-white"
                  : completed
                  ? "border-emerald-200 bg-emerald-50 text-emerald-900"
                  : "border-slate-200 bg-slate-50 text-slate-500"
              }`}
            >
              <span className="text-[10px] font-mono block opacity-75">
                {s.code}
              </span>
              <span className="text-xs font-semibold block truncate">
                {s.title}
              </span>
            </button>
          );
        })}
      </div>

      {error && (
        <div className="rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
          {error}
        </div>
      )}

      {/* Step 1: Contact Details */}
      {step === 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">
              Full Name *
            </label>
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your Name"
              className={inputClass}
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">
              Phone / WhatsApp *
            </label>
            <input
              required
              value={phoneInput}
              onChange={(e) => setPhoneInput(e.target.value)}
              placeholder="+91 98XXX XXXXX"
              className={inputClass}
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">
              Email (Optional)
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@company.com"
              className={inputClass}
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">
              Company / Organization (Optional)
            </label>
            <input
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="Builder / Contractor / Firm"
              className={inputClass}
            />
          </div>
        </div>
      )}

      {/* Step 2: Division & Asset */}
      {step === 1 && (
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-2">
              Select Business Division *
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {DIVISION_ORDER.map((key) => {
                const selected = division === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setDivision(key)}
                    className={`text-left rounded-lg border px-3.5 py-2.5 text-xs font-semibold transition-colors cursor-pointer ${
                      selected
                        ? "border-slate-900 bg-slate-900 text-white"
                        : "border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300"
                    }`}
                  >
                    {DIVISIONS[key].label}
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => setDivision("GENERAL")}
                className={`text-left rounded-lg border px-3.5 py-2.5 text-xs font-semibold transition-colors cursor-pointer ${
                  division === "GENERAL"
                    ? "border-slate-900 bg-slate-900 text-white"
                    : "border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300"
                }`}
              >
                General Corporate Enquiry
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1.5">
                Item / Machine / Route
              </label>
              <input
                value={itemName}
                onChange={(e) => setItemName(e.target.value)}
                placeholder="e.g. M-Sand, Hitachi 210, Tata Prima"
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1.5">
                Quantity / Duration
              </label>
              <input
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                placeholder="e.g. 10 Units, 500 Blocks, 15 Days"
                className={inputClass}
              />
            </div>
          </div>
        </div>
      )}

      {/* Step 3: Location & Schedule */}
      {step === 2 && (
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">
              {locationLabel}
            </label>
            <input
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="City / Site / Boarding Point"
              className={inputClass}
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">
              Requirement Specifications &amp; Schedule *
            </label>
            <textarea
              required
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Specify delivery timeline, material grade, fleet duration, or travel date..."
              className={inputClass}
            />
          </div>
        </div>
      )}

      {/* Navigation & Direct Desk Actions */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-100">
        <div className="flex flex-wrap gap-2">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-300 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 px-3.5 py-2 text-xs font-semibold transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            WhatsApp
          </a>
          <a
            href={`tel:${phone.replace(/\s+/g, "")}`}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 hover:border-slate-300 bg-slate-50 text-slate-800 px-3.5 py-2 text-xs font-semibold transition-colors"
          >
            <PhoneCall className="w-4 h-4 text-amber-700" />
            {phone}
          </a>
        </div>

        <div className="flex items-center gap-2">
          {step > 0 && (
            <button
              type="button"
              onClick={() => setStep((s) => Math.max(0, s - 1))}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 hover:bg-slate-50 text-slate-700 font-semibold px-4 py-2.5 text-sm cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </button>
          )}
          {step < 2 ? (
            <button
              type="button"
              onClick={goToNextStep}
              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-semibold px-5 py-2.5 text-sm cursor-pointer"
            >
              Continue
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-2 rounded-lg bg-slate-900 hover:bg-slate-800 disabled:opacity-60 text-white font-semibold px-6 py-2.5 text-sm transition-colors cursor-pointer"
            >
              <Send className="w-4 h-4" />
              {submitting ? "Submitting..." : "Submit Enquiry"}
            </button>
          )}
        </div>
      </div>
    </form>
  );
}
