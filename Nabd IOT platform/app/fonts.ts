import { Archivo, IBM_Plex_Mono, IBM_Plex_Sans, IBM_Plex_Sans_Arabic } from "next/font/google";

/*
 * Self-hosted via next/font: the files are downloaded at build time, served from
 * our own origin with immutable caching, and given metric-matched fallbacks, so
 * there is no render-blocking request to fonts.googleapis.com and less layout shift.
 * Each font exposes a CSS variable that globals.css maps onto the design tokens.
 */
export const archivo = Archivo({
  subsets: ["latin"],
  weight: "variable",
  axes: ["wdth"],
  variable: "--nf-archivo",
  display: "swap",
});

export const plexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--nf-plex-sans",
  display: "swap",
});

export const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--nf-plex-mono",
  display: "swap",
  preload: false,
});

// Only /ar and one landing-page word use Arabic: declare it everywhere but never
// preload it, so browsers fetch it only when Arabic glyphs are actually rendered.
export const plexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  variable: "--nf-plex-arabic",
  display: "swap",
  preload: false,
});

export const fontVariables = [archivo, plexSans, plexMono, plexArabic].map((f) => f.variable).join(" ");
