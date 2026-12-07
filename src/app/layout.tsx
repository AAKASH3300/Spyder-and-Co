import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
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
  title: "Spyder & Co | Heavy Transport, Excavators, Crusher Materials, Solid Blocks & Spyderzlink",
  description:
    "Spyder & Co — Leading infrastructure & transport enterprise: Tata Prima & BharatBenz tippers, Volvo & Hitachi 210 excavators, own stone crusher M-Sand/P-Sand/20mm/40mm chips, Spyder Construction Solid Blocks, and Spyderzlink Udumalpet ↔ Chennai luxury omni bus service.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-zinc-950 text-zinc-100 selection:bg-amber-500 selection:text-zinc-950">
        {children}
      </body>
    </html>
  );
}
