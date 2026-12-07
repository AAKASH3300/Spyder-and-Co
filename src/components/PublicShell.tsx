import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SpyderPreloader } from "@/components/SpyderPreloader";

export function PublicShell({
  children,
  settings,
  includePreloader = false,
}: {
  children: React.ReactNode;
  settings: Record<string, string>;
  includePreloader?: boolean;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-zinc-950 text-zinc-100">
      {includePreloader && <SpyderPreloader />}
      <Navbar
        phone={settings.phone}
        announcement={settings.announcementText}
      />
      <main className="flex-1">{children}</main>
      <Footer settings={settings} />
    </div>
  );
}
