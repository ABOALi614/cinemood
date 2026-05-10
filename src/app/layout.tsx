import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";
import { FilmGrain } from "@/components/fx/film-grain";
import { FloatingLights } from "@/components/fx/floating-lights";
import { AmbientDrone } from "@/components/fx/ambient-drone";
import { MoodThemeRoot } from "@/components/providers/mood-theme-root";
import { NightSessionSync } from "@/components/providers/night-session-sync";
import { CinematicIntro } from "@/components/intro/cinematic-intro";

const sans = DM_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const display = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "CineMood — Cinema for your state of mind",
  description:
    "Emotion-first movie discovery. Mood, psychology, pacing, and endings that match how you actually feel.",
  openGraph: {
    title: "CineMood",
    description: "The internet understands your emotions — curated film nights with reasoning, not noise.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable} h-full antialiased`}>
      <body className="min-h-dvh">
        <MoodThemeRoot />
        <NightSessionSync />
        <AmbientDrone />
        <FloatingLights />
        <FilmGrain />
        <CinematicIntro />
        {children}
      </body>
    </html>
  );
}
