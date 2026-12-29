import Link from "next/link";
import { MapPin } from "lucide-react";

const SERVICE_HUBS = [
  "Udumalpet",
  "Pollachi",
  "Coimbatore",
  "Tiruppur",
  "Dharapuram",
  "Palani",
  "Kinathukadavu",
  "Salem",
  "Chennai",
];

export function ServingCorridor() {
  return (
    <section className="border-b border-slate-200 bg-slate-50 py-10">
      <div className="container-enterprise flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div className="space-y-1">
          <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-amber-700 font-semibold flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5" /> Regional Dispatch &amp; Transit Corridor
          </p>
          <p className="text-sm text-slate-600">
            Active aggregate supply, fleet deployment &amp; Spyderzlink intercity operations across Tamil Nadu:
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {SERVICE_HUBS.map((city) => (
            <Link
              key={city}
              href={`/contact?location=${encodeURIComponent(city)}`}
              className="px-3.5 py-1.5 rounded-full border border-slate-300 bg-white hover:border-slate-900 text-xs font-medium text-slate-700 hover:text-slate-950 transition-colors"
            >
              {city}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
