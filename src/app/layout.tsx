import type { Metadata } from "next";
import { Orbitron, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Starfield } from "@/components/effects/Starfield";
import { NebulaField } from "@/components/effects/NebulaField";
import { CursorTrail } from "@/components/effects/CursorTrail";

const display = Orbitron({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-display",
});
const body = Space_Grotesk({ subsets: ["latin"], variable: "--font-body" });
const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Streakline — Mission control for your habits",
  description:
    "Check in daily, watch your streak ledger fill in, and track your crew's progress on a live orbital leaderboard.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body>
        <Starfield />
        <NebulaField />
        <CursorTrail />
        {children}
      </body>
    </html>
  );
}
