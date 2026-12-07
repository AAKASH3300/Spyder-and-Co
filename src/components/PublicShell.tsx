import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SpyderPreloader } from "@/components/SpyderPreloader";
import { SpyderAdvisor } from "@/components/SpyderAdvisor";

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
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      {includePreloader && <SpyderPreloader />}
      <Navbar phone={settings.phone} email={settings.email} />
      <main className="flex-1">{children}</main>
      <Footer settings={settings} />
      <SpyderAdvisor />
    </div>
  );
}
