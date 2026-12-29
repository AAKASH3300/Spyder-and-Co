"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Mail, MessageCircle, Printer, Trash2 } from "lucide-react";
import { formatINR } from "@/lib/constants";
import { quoteMessage, quoteTotals, whatsappDigits, type QuoteDTO } from "@/lib/quote";

const button =
  "inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-semibold cursor-pointer";

export function QuoteDocument({
  quote,
  deskPhone,
  email,
  address,
}: {
  quote: QuoteDTO;
  deskPhone: string;
  email?: string;
  address?: string;
}) {
  const router = useRouter();
  const totals = quoteTotals(quote);
  const message = quoteMessage(quote, deskPhone);
  const date = new Date(quote.createdAt).toLocaleDateString("en-IN", { timeZone: "Asia/Kolkata" });

  async function remove() {
    if (!confirm("Delete this quotation?")) return;
    const res = await fetch(`/api/admin/quotes/${quote.id}`, { method: "DELETE" });
    if (res.ok) router.push("/admin/quotes");
  }

  const rows = [
    ...quote.lines.map((l) => [l.description, `${l.qty} ${l.unit}`, formatINR(l.rate), formatINR(l.qty * l.rate)]),
    ...(totals.transport
      ? [[`Transport${quote.location ? ` to ${quote.location}` : ""}`, "", "", formatINR(totals.transport)]]
      : []),
    ...(totals.gst ? [[`GST ${quote.gstPercent}%`, "", "", formatINR(totals.gst)]] : []),
  ];

  return (
    <div className="min-h-screen bg-slate-100 py-8 px-4 print:bg-white print:p-0">
      <div className="mx-auto max-w-3xl space-y-4">
        <div className="flex flex-wrap gap-2 print:hidden">
          <Link href="/admin/quotes" className={`${button} border-slate-300 bg-white`}>
            <ArrowLeft className="w-4 h-4" /> Back
          </Link>
          <a
            href={`https://wa.me/${whatsappDigits(quote.phone)}?text=${encodeURIComponent(message)}`}
            target="_blank"
            rel="noreferrer"
            className={`${button} border-emerald-300 bg-emerald-50 text-emerald-800`}
          >
            <MessageCircle className="w-4 h-4" /> Send on WhatsApp
          </a>
          {quote.email && (
            <a
              href={`mailto:${quote.email}?subject=${encodeURIComponent(`Quotation ${quote.number} — Spyder & Co`)}&body=${encodeURIComponent(message)}`}
              className={`${button} border-slate-300 bg-white`}
            >
              <Mail className="w-4 h-4" /> Email
            </a>
          )}
          <button onClick={() => window.print()} className={`${button} border-slate-900 bg-slate-900 text-white`}>
            <Printer className="w-4 h-4" /> Print / Save PDF
          </button>
          <button onClick={remove} className={`${button} border-rose-200 bg-white text-rose-700 ml-auto`}>
            <Trash2 className="w-4 h-4" /> Delete
          </button>
        </div>

        <article className="rounded-xl border border-slate-200 bg-white p-8 space-y-6 print:border-0">
          <header className="flex justify-between gap-4 border-b border-slate-200 pb-5">
            <div>
              <h1 className="font-display text-2xl font-extrabold">SPYDER &amp; CO</h1>
              <p className="text-xs text-slate-500 max-w-xs">{address}</p>
              <p className="text-xs text-slate-500">{[deskPhone, email].filter(Boolean).join(" • ")}</p>
            </div>
            <div className="text-right text-xs text-slate-500">
              <p className="font-display text-lg font-bold text-slate-950">Quotation</p>
              <p>{quote.number}</p>
              <p>{date}</p>
              <p>Valid for {quote.validDays} days</p>
            </div>
          </header>

          <div className="text-sm">
            <p className="text-xs uppercase tracking-wider text-slate-500">To</p>
            <p className="font-semibold">{quote.customerName}</p>
            <p className="text-slate-600">{[quote.phone, quote.email, quote.location].filter(Boolean).join(" • ")}</p>
          </div>

          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-300 text-left text-xs uppercase text-slate-500">
                <th className="py-2">Description</th>
                <th className="py-2">Qty</th>
                <th className="py-2 text-right">Rate</th>
                <th className="py-2 text-right">Amount</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(([description, qty, rate, amount], i) => (
                <tr key={i} className="border-b border-slate-100">
                  <td className="py-2.5 pr-3">{description}</td>
                  <td className="py-2.5">{qty}</td>
                  <td className="py-2.5 text-right tabular-nums">{rate}</td>
                  <td className="py-2.5 text-right tabular-nums">{amount}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="text-base font-bold">
                <td colSpan={3} className="py-3">Total</td>
                <td className="py-3 text-right tabular-nums">{formatINR(totals.total)}</td>
              </tr>
            </tfoot>
          </table>

          {quote.notes && <p className="text-sm whitespace-pre-line">{quote.notes}</p>}
          <p className="text-xs text-slate-500">
            Rates may change with market and diesel prices after the validity period.
          </p>
        </article>
      </div>
    </div>
  );
}
