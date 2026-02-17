import type { Metadata } from "next";
import { Inter, Orbitron } from "next/font/google";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const orbitron = Orbitron({
  variable: "--font-orbitron",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Next Level Contractors Hawaii | Luxury General Contractor Oahu",
  description: "Transform your home with Oahu's trusted general contractor. Specializing in kitchen remodels, bathroom renovations, and custom outdoor structures.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} ${orbitron.variable} antialiased bg-deep-black text-white selection:bg-electric-cyan selection:text-deep-black`}
      >
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
