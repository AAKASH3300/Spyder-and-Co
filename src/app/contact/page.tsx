import { Suspense } from "react";
import { Phone, Mail, MapPin, Bus, Mountain } from "lucide-react";
import { getSiteSettings } from "@/lib/data";
import { PublicShell } from "@/components/PublicShell";
import { EnquiryForm } from "@/components/EnquiryForm";

async function ContactContent({
  searchParams,
}: {
  searchParams: Promise<{
    division?: string;
    item?: string;
    qty?: string;
    estimate?: string;
  }>;
}) {
  const [params, settings] = await Promise.all([
    searchParams,
    getSiteSettings(),
  ]);

  const estimateNum = params.estimate ? Number(params.estimate) : undefined;

  return (
    <PublicShell settings={settings}>
      <section className="py-14 border-b border-zinc-900 bg-grid-industrial">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-mono uppercase tracking-widest text-amber-400">
            24/7 Dispatch &amp; Travel Desk
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold text-white mt-2">
            Contact &amp; Quote Enquiry
          </h1>
          <p className="text-sm sm:text-base text-zinc-400 mt-3 max-w-2xl">
            Request bulk crusher materials, solid blocks, tipper/excavator deployment, or Spyderzlink Udumalpet ↔ Chennai bookings.
          </p>
        </div>
      </section>

      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 space-y-5">
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 space-y-4">
            <h2 className="font-display text-lg font-bold text-white">
              Head Office &amp; Operations
            </h2>
            <div className="space-y-3 text-sm text-zinc-300">
              <p className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-amber-400 shrink-0 mt-1" />
                <span>{settings.phone || "+91 98765 43210"}</span>
              </p>
              <p className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-amber-400 shrink-0 mt-1" />
                <span>{settings.email || "info@spyderco.in"}</span>
              </p>
              <p className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-1" />
                <span>
                  {settings.headOfficeAddress ||
                    "Pollachi Main Road, Udumalpet, Tamil Nadu"}
                </span>
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 space-y-3">
            <h3 className="font-display text-base font-bold text-white flex items-center gap-2">
              <Mountain className="w-4 h-4 text-amber-400" />
              Own Stone Crusher &amp; Block Yard
            </h3>
            <p className="text-sm text-zinc-400">
              {settings.crusherAddress ||
                "Spyder Blue Metals & Crusher Unit, Udumalpet Industrial Belt, Tamil Nadu"}
            </p>
          </div>

          <div className="rounded-2xl border border-cyan-500/25 bg-cyan-950/20 p-6 space-y-3">
            <h3 className="font-display text-base font-bold text-white flex items-center gap-2">
              <Bus className="w-4 h-4 text-cyan-400" />
              Spyderzlink Daily Departures
            </h3>
            <p className="text-xs text-zinc-300">
              <strong className="text-cyan-300">Udumalpet → Chennai:</strong>{" "}
              {settings.busDepartureUdumalpet || "08:30 PM Daily"}
            </p>
            <p className="text-xs text-zinc-300">
              <strong className="text-cyan-300">Chennai → Udumalpet:</strong>{" "}
              {settings.busDepartureChennai || "09:00 PM Daily"}
            </p>
          </div>
        </div>

        <div className="lg:col-span-7">
          <EnquiryForm
            initialDivision={params.division}
            initialItem={params.item}
            initialQty={params.qty}
            initialEstimate={
              estimateNum && Number.isFinite(estimateNum)
                ? estimateNum
                : undefined
            }
            whatsappNumber={settings.whatsapp}
            phone={settings.phone}
          />
        </div>
      </section>
    </PublicShell>
  );
}

export default function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{
    division?: string;
    item?: string;
    qty?: string;
    estimate?: string;
  }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-zinc-950 text-zinc-400 flex items-center justify-center">
          Loading Contact Desk...
        </div>
      }
    >
      <ContactContent searchParams={searchParams} />
    </Suspense>
  );
}
