import type { Metadata } from "next";
import { Manrope, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { INTRO_SCRIPT } from "@/lib/intro";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title:
    "Spyder & Co | Heavy Logistics, Earthmoving, Stone Crusher Materials, Solid Blocks & Spyderzlink",
  description:
    "Spyder & Co is an integrated infrastructure, construction materials, heavy fleet, and intercity mobility enterprise: Tata Prima & BharatBenz tippers, Volvo & Hitachi 210 excavators, own stone crusher unit (M-Sand, P-Sand, 20mm & 40mm aggregates), Spyder Construction Solid Blocks, and Spyderzlink Udumalpet ↔ Chennai omni bus services.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${manrope.variable} ${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-slate-900 selection:bg-slate-900 selection:text-white">
        <script dangerouslySetInnerHTML={{ __html: INTRO_SCRIPT }} />
        {children}
      </body>
    </html>
  );
}
