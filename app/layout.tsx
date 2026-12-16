import "./globals.css";
import { DM_Sans, Instrument_Serif } from "next/font/google";
import Navbar from "@/components/Navbar";
import type { Metadata } from "next";

const sans = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans" });
const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
});

export const metadata: Metadata = {
  title: "Ameen | App & Web Developer",
  description: "Portfolio of Mohammed Ameen",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body className="bg-[#fafafa] font-sans text-[#12172e]">
        <Navbar />
        {children}
      </body>
    </html>
  );
}