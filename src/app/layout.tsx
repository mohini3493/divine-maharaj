import type { Metadata } from "next";
import { Eczar, Poppins, Tiro_Devanagari_Hindi } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

const eczar = Eczar({
  variable: "--font-display",
  subsets: ["latin", "devanagari"],
  weight: ["500", "600", "700", "800"],
});

const tiro = Tiro_Devanagari_Hindi({
  variable: "--font-sanskrit",
  subsets: ["devanagari", "latin"],
  weight: ["400"],
  style: ["normal", "italic"],
});

const poppins = Poppins({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Shri Hari Dham Sanatan Trust | श्री हरि धाम सनातन ट्रस्ट",
  description:
    "Shri Hari Dham Sanatan Trust — serving Sanatan Dharma with devotion, spirituality & humanity. A sacred sanctuary for satsang, seva and inner awakening under the guidance of Mahamandaleshwar Vinayanand Giri Ji.",
  keywords: [
    "Shri Hari Dham",
    "Sanatan Trust",
    "Vinayanand Giri Ji",
    "Satsang",
    "Pravachan",
    "Sanatan Dharma",
    "Hindu Trust Prayagraj",
  ],
  openGraph: {
    title: "Shri Hari Dham Sanatan Trust",
    description:
      "Serving Sanatan Dharma with Devotion, Spirituality & Humanity — a sacred sanctuary for satsang, seva, and inner awakening.",
    images: ["/images/logo.png"],
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${eczar.variable} ${tiro.variable} ${poppins.variable} scroll-smooth`}
    >
      <body className="min-h-screen bg-cream text-ink font-body antialiased overflow-x-hidden">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
