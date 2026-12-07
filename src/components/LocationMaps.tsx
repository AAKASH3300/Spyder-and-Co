"use client";

import { useState } from "react";
import { MapPin, ExternalLink } from "lucide-react";

const LOCATIONS = [
  {
    key: "OFFICE",
    label: "Head Office (Udumalpet)",
    address: "Pollachi Main Road, Udumalpet, Tiruppur District, Tamil Nadu 642126",
    embedUrl:
      "https://maps.google.com/maps?q=Udumalpet%20Tamil%20Nadu&t=&z=13&ie=UTF8&iwloc=&output=embed",
    mapsLink: "https://maps.google.com/?q=Udumalpet+Tamil+Nadu",
  },
  {
    key: "CRUSHER",
    label: "Stone Crusher & Solid Block Yard",
    address: "Spyder Blue Metals & Crusher Unit, Udumalpet Industrial Belt, Tamil Nadu",
    embedUrl:
      "https://maps.google.com/maps?q=Pollachi%20Udumalpet%20Road%20Tamil%20Nadu&t=&z=12&ie=UTF8&iwloc=&output=embed",
    mapsLink: "https://maps.google.com/?q=Pollachi+Udumalpet+Road+Tamil+Nadu",
  },
];

export function LocationMaps() {
  const [active, setActive] = useState(0);
  const loc = LOCATIONS[active];

  return (
    <div className="rounded-xl border border-slate-200 bg-white overflow-hidden shadow-sm">
      <div className="p-4 border-b border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {LOCATIONS.map((item, idx) => (
            <button
              key={item.key}
              type="button"
              onClick={() => setActive(idx)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors border ${
                active === idx
                  ? "bg-slate-900 text-white border-slate-900"
                  : "bg-white text-slate-600 border-slate-200 hover:text-slate-950"
              }`}
            >
              <MapPin className="w-3.5 h-3.5" />
              {item.label}
            </button>
          ))}
        </div>
        <a
          href={loc.mapsLink}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700 hover:text-slate-950"
        >
          Directions <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>

      <iframe
        title={loc.label}
        src={loc.embedUrl}
        className="w-full h-64 border-0"
        loading="lazy"
        referrerPolicy="strict-origin-when-cross-origin"
      />
      <div className="px-4 py-3 border-t border-slate-200 text-xs text-slate-600">
        {loc.address}
      </div>
    </div>
  );
}
