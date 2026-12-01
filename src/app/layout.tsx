import type { Metadata, Viewport } from "next";
import { Unbounded, Instrument_Serif, Instrument_Sans } from "next/font/google";
import "./globals.css";

const display = Unbounded({ variable: "--font-unbounded", subsets: ["latin"] });
const serif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});
const sans = Instrument_Sans({ variable: "--font-instrument-sans", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Iron Addicts — Unisex Gym in Uttarpara | Powerlifting, Bodybuilding & Fat Loss",
  description:
    "Iron Addicts Unisex Gym, Kotrung, Uttarpara (4.8★ on Google): powerlifting, strength training, natural & enhanced bodybuilding coaching, fat loss and lifestyle disorder programs for diabetes, cholesterol, PCOD & PCOS.",
  icons: { icon: "/images/logo.webp" },
};

export const viewport: Viewport = { themeColor: "#eeebe5" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${serif.variable} ${sans.variable} antialiased`}>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
