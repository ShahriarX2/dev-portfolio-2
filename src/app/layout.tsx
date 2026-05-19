import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import AuroraBackground from "@/components/background/AuroraBackground";
import Starfield from "@/components/background/Starfield";
import Footer from "@/components/layout/Footer";
import { AnimatePresence, motion } from "framer-motion";
import { pageTransition } from "@/lib/motion/page";
import Navbar from "@/components/layout/Navbar";
import PageTransition from "@/components/motion/PageTransition";
import { generateMetadata } from "@/lib/seo/generateMetadata";

const instrumentSerifHeading = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-heading",
});

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = generateMetadata(); // Default metadata for the entire site, can be overridden in individual pages.

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn(
        "h-full",
        "antialiased",
        geistSans.variable,
        geistMono.variable,
        "font-sans",
        geist.variable,
        instrumentSerifHeading.variable,
      )}
    >
      <body className="bg-[#050816] text-white antialiased min-h-full flex flex-col overflow-x-hidden">
        <div className="relative min-h-screen overflow-hidden">
          {/* Global Background */}
          <div className="absolute inset-0 bg-grid opacity-20"></div>

          <AuroraBackground />

          <div className="gradient-sphere sphere-1" />
          <div className="gradient-sphere sphere-2" />
          <div className="gradient-sphere sphere-3" />

          <div className="noise-overlay" />

          <Starfield />

          {/* Main Content */}
          <div className="relative z-10">
            <Navbar />
            <PageTransition>{children}</PageTransition>
            <Footer />
          </div>
        </div>
      </body>
    </html>
  );
}
