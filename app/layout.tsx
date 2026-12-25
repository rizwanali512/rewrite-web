// First, so component styles can override the shared classes.
import "./globals.css";
import type { Metadata, Viewport } from "next";
import { Inter, Space_Mono, Urbanist } from "next/font/google";
import Cursor from "@/components/Cursor";
import Footer from "@/components/Footer";
import Mascot from "@/components/Mascot";
import Nav from "@/components/Nav";
import Reveal from "@/components/Reveal";
import SmoothScroll from "@/components/SmoothScroll";
import { SITE_URL } from "@/lib/config";

const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-inter" });
const urbanist = Urbanist({ subsets: ["latin"], display: "swap", variable: "--font-urbanist" });
// Only used by the desktop-only mascot, so phones shouldn't preload it.
const mono = Space_Mono({ subsets: ["latin"], weight: "400", display: "swap", preload: false, adjustFontFallback: false, variable: "--font-mono" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: "Rewrite",
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-48.png", sizes: "48x48", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#FBFAFF" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${urbanist.variable} ${mono.variable}`}>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Nav />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Footer />
        <Cursor />
        <Mascot />
        <SmoothScroll />
        <Reveal />
      </body>
    </html>
  );
}
