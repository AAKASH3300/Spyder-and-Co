import { Suspense } from "react";
import { Phone, Mail, MapPin, Bus, Mountain } from "lucide-react";
import { getSiteSettings } from "@/lib/data";
import { PublicShell } from "@/components/PublicShell";
import { EnquiryForm } from "@/components/EnquiryForm";
import { LocationMaps } from "@/components/LocationMaps";

async function ContactContent({
  searchParams,
}: {
  searchParams: Promise<{
    division?: string;
    item?: string;
    qty?: string;
    location?: string;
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
      <section className="py-14 border-b border-slate-200 bg-slate-50 bg-light-grid">
        <div className="container-enterprise">
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-amber-700 font-semibold">
            Dispatch &amp; Customer Desk
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-slate-950 mt-2">
            Contact &amp; Quote Enquiry
          </h1>
          <p className="text-sm sm:text-base text-slate-600 mt-3 max-w-2xl">
            Request bulk crusher materials, Spyder solid blocks, tipper/excavator deployment, or Spyderzlink Udumalpet ↔ Chennai reservations.
          </p>
        </div>
      </section>

      <section className="py-12 container-enterprise grid grid-cols-1 lg:grid-cols-12 gap-8 bg-white">
        <div className="lg:col-span-5 space-y-5">
          <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4 shadow-sm">
            <h2 className="font-display text-lg font-bold text-slate-950">
              Head Office &amp; Dispatch
            </h2>
            <div className="space-y-3 text-sm text-slate-600">
              <p className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-amber-700 shrink-0 mt-1" />
                <span className="font-medium text-slate-900">
                  {settings.phone || "+91 98765 43210"}
                </span>
              </p>
              <p className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-amber-700 shrink-0 mt-1" />
                <span>{settings.email || "info@spyderco.in"}</span>
              </p>
              <p className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-amber-700 shrink-0 mt-1" />
                <span>
                  {settings.headOfficeAddress ||
                    "Pollachi Main Road, Udumalpet, Tamil Nadu"}
                </span>
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 space-y-2.5">
            <h3 className="font-display text-base font-bold text-slate-950 flex items-center gap-2">
              <Mountain className="w-4 h-4 text-amber-700" />
              Own Stone Crusher &amp; Block Yard
            </h3>
            <p className="text-sm text-slate-600">
              {settings.crusherAddress ||
                "Spyder Blue Metals & Crusher Unit, Udumalpet Industrial Belt, Tamil Nadu"}
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-900 text-white p-6 space-y-3">
            <h3 className="font-display text-base font-bold flex items-center gap-2">
              <Bus className="w-4 h-4 text-sky-400" />
              Spyderzlink Daily Timings
            </h3>
            <p className="text-xs text-slate-300">
              <strong className="text-white">Udumalpet → Chennai:</strong>{" "}
              {settings.busDepartureUdumalpet || "08:30 PM Daily"}
            </p>
            <p className="text-xs text-slate-300">
              <strong className="text-white">Chennai → Udumalpet:</strong>{" "}
              {settings.busDepartureChennai || "09:00 PM Daily"}
            </p>
          </div>

          <LocationMaps />
        </div>

        <div className="lg:col-span-7">
          <EnquiryForm
            initialDivision={params.division}
            initialItem={params.item}
            initialQty={params.qty}
            initialLocation={params.location}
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
    location?: string;
    estimate?: string;
  }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-white text-slate-500 flex items-center justify-center">
          Loading Contact Desk...
        </div>
      }
    >
      <ContactContent searchParams={searchParams} />
    </Suspense>
  );
}
