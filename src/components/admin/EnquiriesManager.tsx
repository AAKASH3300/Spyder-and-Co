"use client";

import { useState } from "react";
import Link from "next/link";
import { Trash2, Phone, Mail, MapPin, Check } from "lucide-react";
import { DIVISIONS, formatINR, type DivisionKey, type EnquiryStatus } from "@/lib/constants";

export interface EnquiryDTO {
  id: string;
  name: string;
  phone: string;
  email: string | null;
  company: string | null;
  division: string;
  itemName: string | null;
  quantity: string | null;
  location: string | null;
  message: string;
  estimatedTotal: number | null;
  status: string;
  createdAt: string;
}

const STATUS_OPTIONS: EnquiryStatus[] = ["NEW", "CONTACTED", "QUOTED", "CLOSED"];

const STATUS_STYLE: Record<string, string> = {
  NEW: "bg-sky-50 text-sky-800 border-sky-200",
  CONTACTED: "bg-amber-50 text-amber-800 border-amber-200",
  QUOTED: "bg-purple-50 text-purple-800 border-purple-200",
  CLOSED: "bg-emerald-50 text-emerald-800 border-emerald-200",
};

export function EnquiriesManager({
  initialEnquiries,
}: {
  initialEnquiries: EnquiryDTO[];
}) {
  const [enquiries, setEnquiries] = useState<EnquiryDTO[]>(initialEnquiries);
  const [statusFilter, setStatusFilter] = useState<string>("ALL");
  const [notice, setNotice] = useState<string | null>(null);

  const visible = enquiries.filter(
    (e) => statusFilter === "ALL" || e.status === statusFilter
  );

  async function updateStatus(id: string, status: EnquiryStatus) {
    const res = await fetch(`/api/admin/enquiries/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      setEnquiries((prev) =>
        prev.map((e) => (e.id === id ? { ...e, status } : e))
      );
      setNotice(`Marked enquiry as ${status}`);
      setTimeout(() => setNotice(null), 2500);
    }
  }

  async function removeEnquiry(id: string) {
    if (!confirm("Delete this enquiry?")) return;
    const res = await fetch(`/api/admin/enquiries/${id}`, { method: "DELETE" });
    if (res.ok) {
      setEnquiries((prev) => prev.filter((e) => e.id !== id));
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-slate-950">
          Customer Enquiries
        </h1>
        <p className="text-sm text-slate-600">
          Track material quotes, fleet bookings, and Spyderzlink travel requests.
        </p>
      </div>

      {notice && (
        <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm text-emerald-800 inline-flex items-center gap-2">
          <Check className="w-4 h-4" /> {notice}
        </div>
      )}

      <div className="flex flex-wrap gap-2">
        {["ALL", ...STATUS_OPTIONS].map((s) => (
          <button
            key={s}
            onClick={() => setStatusFilter(s)}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors border ${
              statusFilter === s
                ? "bg-slate-900 text-white border-slate-900"
                : "bg-white border-slate-200 text-slate-600 hover:text-slate-950"
            }`}
          >
            {s} (
            {s === "ALL"
              ? enquiries.length
              : enquiries.filter((e) => e.status === s).length}
            )
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {visible.length === 0 ? (
          <div className="rounded-xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
            No enquiries matching this filter.
          </div>
        ) : (
          visible.map((enq) => {
            const div = DIVISIONS[enq.division as DivisionKey];
            return (
              <div
                key={enq.id}
                className="rounded-xl border border-slate-200 bg-white p-5 space-y-3 shadow-sm"
              >
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-base font-bold text-slate-950">
                        {enq.name}
                      </h3>
                      {enq.company && (
                        <span className="text-xs text-slate-500">
                          • {enq.company}
                        </span>
                      )}
                      <span
                        className={`text-[11px] font-medium px-2.5 py-0.5 rounded border ${
                          STATUS_STYLE[enq.status] ||
                          "border-slate-200 text-slate-700"
                        }`}
                      >
                        {enq.status}
                      </span>
                      <span className="text-[11px] font-medium px-2.5 py-0.5 rounded border border-slate-200 text-slate-700 bg-slate-50">
                        {div?.shortLabel || enq.division}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-4 text-xs text-slate-600 mt-1.5">
                      <span className="inline-flex items-center gap-1">
                        <Phone className="w-3.5 h-3.5 text-amber-700" />
                        {enq.phone}
                      </span>
                      {enq.email && (
                        <span className="inline-flex items-center gap-1">
                          <Mail className="w-3.5 h-3.5 text-amber-700" />
                          {enq.email}
                        </span>
                      )}
                      {enq.location && (
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-amber-700" />
                          {enq.location}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <Link
                      href={`/admin/quotes?enquiry=${enq.id}`}
                      className="rounded-lg bg-slate-900 text-white px-3 py-1.5 text-xs font-semibold"
                    >
                      Create quote
                    </Link>
                    <select
                      value={enq.status}
                      onChange={(e) =>
                        updateStatus(enq.id, e.target.value as EnquiryStatus)
                      }
                      className="rounded-lg bg-white border border-slate-300 px-3 py-1.5 text-xs text-slate-800 focus:outline-none focus:border-slate-900"
                    >
                      {STATUS_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    <button
                      onClick={() => removeEnquiry(enq.id)}
                      className="p-2 rounded-lg border border-slate-200 hover:border-rose-300 text-slate-500 hover:text-rose-600 cursor-pointer"
                      title="Delete enquiry"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {(enq.itemName || enq.quantity || enq.estimatedTotal) && (
                  <div className="flex flex-wrap gap-3 text-xs bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5">
                    {enq.itemName && (
                      <span>
                        <strong className="text-slate-600">Item:</strong>{" "}
                        <span className="text-slate-950">{enq.itemName}</span>
                      </span>
                    )}
                    {enq.quantity && (
                      <span>
                        <strong className="text-slate-600">Qty:</strong>{" "}
                        <span className="text-slate-950">{enq.quantity}</span>
                      </span>
                    )}
                    {enq.estimatedTotal && (
                      <span>
                        <strong className="text-slate-600">Est. Total:</strong>{" "}
                        <span className="text-slate-950 font-bold tabular-nums">
                          {formatINR(enq.estimatedTotal)}
                        </span>
                      </span>
                    )}
                  </div>
                )}

                <p className="text-sm text-slate-700 leading-relaxed">
                  {enq.message}
                </p>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
