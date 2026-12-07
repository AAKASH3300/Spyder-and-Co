import Link from "next/link";
import { Phone, Mail, MapPin, Shield } from "lucide-react";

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
    <footer className="border-t border-slate-800 bg-slate-950 text-slate-300 mt-auto">
      <div className="container-enterprise py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-white text-slate-950 font-display font-extrabold text-base flex items-center justify-center">
              S
            </div>
            <div>
              <p className="font-display font-bold text-white text-base leading-none">
                SPYDER &amp; CO
              </p>
              <p className="text-[11px] font-mono text-slate-400 mt-1">
                {settings.tagline || "Built to Move. Engineered to Build."}
              </p>
            </div>
          </div>
          <p className="text-sm leading-relaxed text-slate-400">
            Integrated heavy tipper logistics, excavator earthmoving, own stone crusher aggregates, Spyder solid concrete blocks, and Spyderzlink Udumalpet ↔ Chennai executive omni bus services.
          </p>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-white mb-4">
            Business Divisions
          </h3>
          <ul className="space-y-2.5 text-sm text-slate-400">
            <li>
              <Link href="/services?division=TRANSPORT" className="hover:text-white transition-colors">
                Heavy Tipper Fleet
              </Link>
            </li>
            <li>
              <Link href="/services?division=EXCAVATOR" className="hover:text-white transition-colors">
                Excavators &amp; Earthmoving
              </Link>
            </li>
            <li>
              <Link href="/services?division=CRUSHER" className="hover:text-white transition-colors">
                Crusher Unit &amp; Aggregates
              </Link>
            </li>
            <li>
              <Link href="/services?division=BLOCKS" className="hover:text-white transition-colors">
                Spyder Construction Blocks
              </Link>
            </li>
            <li>
              <Link href="/services?division=BUS" className="hover:text-white transition-colors">
                Spyderzlink (Udumalpet ↔ Chennai)
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-white mb-4">
            Corporate Links
          </h3>
          <ul className="space-y-2.5 text-sm text-slate-400">
            <li>
              <Link href="/about" className="hover:text-white transition-colors">
                About Spyder &amp; Co
              </Link>
            </li>
            <li>
              <Link href="/projects" className="hover:text-white transition-colors">
                Project Case Studies
              </Link>
            </li>
            <li>
              <Link href="/pricing" className="hover:text-white transition-colors">
                Live Rate Card
              </Link>
            </li>
            <li>
              <Link href="/pricing#estimator" className="hover:text-white transition-colors">
                Material Cost Estimator
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-white transition-colors">
                Dispatch &amp; Enquiry Desk
              </Link>
            </li>
            <li>
              <Link href="/admin" className="hover:text-white transition-colors inline-flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5 text-amber-500" />
                Admin Console
              </Link>
            </li>
          </ul>
        </div>

        <div className="space-y-3 text-sm text-slate-400">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-white mb-4">
            Operations &amp; Crusher Desk
          </h3>
          <p className="flex items-start gap-2.5">
            <Phone className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
            <span className="text-slate-200">{phone}</span>
          </p>
          <p className="flex items-start gap-2.5">
            <Mail className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
            <span>{email}</span>
          </p>
          <p className="flex items-start gap-2.5">
            <MapPin className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
            <span>{headOffice}</span>
          </p>
          <p className="text-xs text-slate-500 pl-6">{crusher}</p>
        </div>
      </div>

      <div className="border-t border-slate-900 py-5 container-enterprise flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
        <p>© 2026 Spyder &amp; Co. All rights reserved.</p>
        <p>Udumalpet • Chennai • Tamil Nadu Infrastructure &amp; Mobility</p>
      </div>
    </footer>
  );
}
