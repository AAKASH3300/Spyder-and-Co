import type { Metadata } from "next";
import { getSiteSettings } from "@/lib/data";
import { PublicShell } from "@/components/PublicShell";
import { PHOTO_CREDITS } from "@/lib/photo-credits";

export const metadata: Metadata = { title: "Photo Credits | Spyder & Co" };

export default async function CreditsPage() {
  const settings = await getSiteSettings();
  return (
    <PublicShell settings={settings}>
      <section className="py-14 container-enterprise space-y-6">
        <h1 className="font-display text-3xl font-extrabold">Photo credits</h1>
        <p className="text-sm text-slate-600 max-w-2xl">
          These vehicle photos are representative and do not show our own fleet. They are resized
          and may be cropped on screen.
        </p>
        <ul className="space-y-2 text-sm">
          {PHOTO_CREDITS.map((photo) => (
            <li key={photo.slug}>
              <a href={photo.source} target="_blank" rel="noreferrer" className="font-semibold underline">
                {photo.subject}
              </a>{" "}
              — {photo.author}, {photo.license}
            </li>
          ))}
        </ul>
      </section>
    </PublicShell>
  );
}
