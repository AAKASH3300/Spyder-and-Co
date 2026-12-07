import Link from "next/link";
import { Phone, Mail, MapPin, Bus, Shield } from "lucide-react";

export function Footer({
  settings,
}: {
  settings: Record<string, string>;
}) {
  const phone = settings.phone || "+91 98765 43210";
  const email = settings.email || "info@spyderco.in";
  const headOffice =
    settings.headOfficeAddress ||
    "Pollachi Main Road, Udumalpet, Tiruppur District, Tamil Nadu 642126";
  const crusher =
    settings.crusherAddress ||
    "Spyder Blue Metals & Crusher Unit, Udumalpet Industrial Belt";

  return (
    <footer className="border-t border-zinc-800 bg-zinc-950 text-zinc-400 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        <div className="space-y-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-400 to-orange-600 text-zinc-950 font-display font-bold text-lg flex items-center justify-center">
              S
            </div>
            <div>
              <p className="font-display font-bold text-white text-base leading-none">
                SPYDER &amp; CO
              </p>
              <p className="text-[11px] font-mono text-amber-400 mt-0.5">
                {settings.tagline || "Built to Move. Engineered to Build."}
              </p>
            </div>
          </div>
          <p className="text-sm leading-relaxed text-zinc-400">
            Integrated heavy tipper logistics, excavator earthmoving, own crusher
            construction materials, Spyder solid blocks, and Spyderzlink Udumalpet ↔ Chennai luxury omni buses.
          </p>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-white mb-4">
            Business Divisions
          </h3>
          <ul className="space-y-2.5 text-sm">
            <li>
              <Link href="/services?division=TRANSPORT" className="hover:text-amber-400 transition-colors">
                Tipper Fleet (Tata Prima, Captain, BharatBenz)
              </Link>
            </li>
            <li>
              <Link href="/services?division=EXCAVATOR" className="hover:text-amber-400 transition-colors">
                Excavators (Volvo, Hitachi 210, JS 140, Hyundai)
              </Link>
            </li>
            <li>
              <Link href="/services?division=CRUSHER" className="hover:text-amber-400 transition-colors">
                Crusher Unit (M-Sand, P-Sand, 20mm &amp; 40mm Chips)
              </Link>
            </li>
            <li>
              <Link href="/services?division=BLOCKS" className="hover:text-amber-400 transition-colors">
                Spyder Construction Solid Blocks
              </Link>
            </li>
            <li>
              <Link href="/services?division=BUS" className="hover:text-amber-400 transition-colors inline-flex items-center gap-1.5">
                <Bus className="w-3.5 h-3.5 text-cyan-400" />
                Spyderzlink (Udumalpet ↔ Chennai)
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-white mb-4">
            Quick Links
          </h3>
          <ul className="space-y-2.5 text-sm">
            <li>
              <Link href="/about" className="hover:text-amber-400 transition-colors">
                About Spyder &amp; Co
              </Link>
            </li>
            <li>
              <Link href="/pricing" className="hover:text-amber-400 transition-colors">
                Live Material &amp; Fleet Pricing
              </Link>
            </li>
            <li>
              <Link href="/pricing#estimator" className="hover:text-amber-400 transition-colors">
                Material Cost Estimator
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-amber-400 transition-colors">
                Request Quote / Bus Enquiry
              </Link>
            </li>
            <li>
              <Link href="/admin" className="hover:text-amber-400 transition-colors inline-flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5 text-amber-400" />
                Admin Console
              </Link>
            </li>
          </ul>
        </div>

        <div className="space-y-3 text-sm">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-white mb-4">
            Head Office &amp; Crusher
          </h3>
          <p className="flex items-start gap-2.5">
            <Phone className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <span>{phone}</span>
          </p>
          <p className="flex items-start gap-2.5">
            <Mail className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <span>{email}</span>
          </p>
          <p className="flex items-start gap-2.5">
            <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <span>{headOffice}</span>
          </p>
          <p className="text-xs text-zinc-500 pl-6">{crusher}</p>
        </div>
      </div>

      <div className="border-t border-zinc-900 py-5 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-zinc-500">
        <p>© 2026 Spyder &amp; Co. All rights reserved.</p>
        <p>Udumalpet • Chennai • Tamil Nadu Infrastructure &amp; Mobility</p>
      </div>
    </footer>
  );
}
