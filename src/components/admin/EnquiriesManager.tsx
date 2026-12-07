"use client";

import { useState } from "react";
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
  NEW: "bg-cyan-500/15 text-cyan-300 border-cyan-500/30",
  CONTACTED: "bg-amber-500/15 text-amber-300 border-amber-500/30",
  QUOTED: "bg-purple-500/15 text-purple-300 border-purple-500/30",
  CLOSED: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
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
        <h1 className="text-2xl font-bold text-white">Customer Enquiries</h1>
        <p className="text-sm text-zinc-400">
          Track material quotes, fleet bookings, and Spyderzlink travel requests.
        </p>
      </div>

      {notice && (
        <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-2.5 text-sm text-emerald-300 inline-flex items-center gap-2">
          <Check className="w-4 h-4" /> {notice}
        </div>
      )}

      <div className="flex flex-wrap gap-2">
        {["ALL", ...STATUS_OPTIONS].map((s) => (
          <button
            key={s}
            onClick={() => setStatusFilter(s)}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-colors ${
              statusFilter === s
                ? "bg-amber-500 text-zinc-950 font-semibold"
                : "bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white"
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
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-10 text-center text-sm text-zinc-500">
            No enquiries matching this filter.
          </div>
        ) : (
          visible.map((enq) => {
            const div = DIVISIONS[enq.division as DivisionKey];
            return (
              <div
                key={enq.id}
                className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5 space-y-3"
              >
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-base font-bold text-white">
                        {enq.name}
                      </h3>
                      {enq.company && (
                        <span className="text-xs text-zinc-400">
                          • {enq.company}
                        </span>
                      )}
                      <span
                        className={`text-[11px] px-2.5 py-0.5 rounded-full border ${
                          STATUS_STYLE[enq.status] ||
                          "border-zinc-700 text-zinc-300"
                        }`}
                      >
                        {enq.status}
                      </span>
                      <span className="text-[11px] px-2.5 py-0.5 rounded-full border border-zinc-700 text-zinc-300">
                        {div?.shortLabel || enq.division}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-4 text-xs text-zinc-400 mt-1.5">
                      <span className="inline-flex items-center gap-1">
                        <Phone className="w-3.5 h-3.5 text-amber-400" />
                        {enq.phone}
                      </span>
                      {enq.email && (
                        <span className="inline-flex items-center gap-1">
                          <Mail className="w-3.5 h-3.5 text-amber-400" />
                          {enq.email}
                        </span>
                      )}
                      {enq.location && (
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-amber-400" />
                          {enq.location}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <select
                      value={enq.status}
                      onChange={(e) =>
                        updateStatus(enq.id, e.target.value as EnquiryStatus)
                      }
                      className="rounded-lg bg-zinc-950 border border-zinc-800 px-3 py-1.5 text-xs text-white focus:outline-none focus:border-amber-500"
                    >
                      {STATUS_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    <button
                      onClick={() => removeEnquiry(enq.id)}
                      className="p-2 rounded-lg border border-zinc-800 hover:border-rose-500/50 text-zinc-400 hover:text-rose-400 cursor-pointer"
                      title="Delete enquiry"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {(enq.itemName || enq.quantity || enq.estimatedTotal) && (
                  <div className="flex flex-wrap gap-3 text-xs bg-zinc-950/70 border border-zinc-800/80 rounded-xl px-3.5 py-2.5">
                    {enq.itemName && (
                      <span>
                        <strong className="text-zinc-400">Item:</strong>{" "}
                        <span className="text-white">{enq.itemName}</span>
                      </span>
                    )}
                    {enq.quantity && (
                      <span>
                        <strong className="text-zinc-400">Qty:</strong>{" "}
                        <span className="text-white">{enq.quantity}</span>
                      </span>
                    )}
                    {enq.estimatedTotal && (
                      <span>
                        <strong className="text-zinc-400">Est. Total:</strong>{" "}
                        <span className="text-amber-400 font-semibold">
                          {formatINR(enq.estimatedTotal)}
                        </span>
                      </span>
                    )}
                  </div>
                )}

                <p className="text-sm text-zinc-300 leading-relaxed">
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
