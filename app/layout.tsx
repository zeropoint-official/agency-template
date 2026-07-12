import type { Metadata } from "next";
import { Instrument_Serif, JetBrains_Mono } from "next/font/google";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import CustomCursor from "@/components/CustomCursor";

// Elms Sans (OFL) — the display face: headings, wordmarks, watermark numerals.
const elmsSans = localFont({
  src: [
    { path: "./fonts/ElmsSans-Variable.ttf", weight: "100 900", style: "normal" },
    { path: "./fonts/ElmsSans-Italic-Variable.ttf", weight: "100 900", style: "italic" },
  ],
  variable: "--font-elms",
  display: "swap",
});

// Inter (OFL) — the body face.
const inter = localFont({
  src: [
    { path: "./fonts/Inter-Variable.ttf", weight: "100 900", style: "normal" },
    { path: "./fonts/Inter-Italic-Variable.ttf", weight: "100 900", style: "italic" },
  ],
  variable: "--font-inter",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
});

// JetBrains Mono (OFL) — all mono labels (nav, eyebrows, tags, counters).
const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jbmono",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.viviaagency.com"),
  title: "VIVIA — Design. Build. Automate.",
  description:
    "Most agencies hand you a website and disappear. VIVIA builds your brand world — design, social media, and automation engineered to grow your business. South Florida's premier AI agency.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${elmsSans.variable} ${inter.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-ink text-foreground">
        <SmoothScroll />
        <CustomCursor />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
