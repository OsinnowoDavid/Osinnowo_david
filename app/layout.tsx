import type { Metadata, Viewport } from "next";
import { Bebas_Neue, Instrument_Sans, Instrument_Serif } from "next/font/google";
import "./globals.css";

const display = Bebas_Neue({ weight: "400", subsets: ["latin"], variable: "--f-display", display: "swap" });
const serif = Instrument_Serif({ weight: "400", style: ["normal", "italic"], subsets: ["latin"], variable: "--f-serif", display: "swap" });
const sans = Instrument_Sans({ subsets: ["latin"], variable: "--f-body", display: "swap" });

export const metadata: Metadata = {
  title: "Osinnowo David Adewale – Software Engineer",
  description:
    "Portfolio of Osinnowo David Adewale, a Lagos-based software engineer building web apps, mobile apps and backend services with the MERN stack and React Native.",
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${serif.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
