import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import { SITE_CONFIG } from "@/config/site";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/footer/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default: "VahanRide — Apne Shehar Ki Apni Ride.",
    template: "%s | VahanRide",
  },
  description:
    "VahanRide is an Indian mobility and local transportation platform offering E-Rickshaw, Auto, Car, and Load Vehicle options through the VahanRide Customer App.",
  keywords: [
    "VahanRide",
    "VahanRide App",
    "Local Ride Booking",
    "Auto Booking",
    "E-Rickshaw Booking",
    "Car Booking",
    "Local Transportation",
    "Load Vehicle Booking",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_CONFIG.siteUrl,
    siteName: "VahanRide",
    title: "VahanRide — Apne Shehar Ki Apni Ride.",
    description:
      "Discover a simpler way to move around your city with multiple transportation options on one platform.",
  },
  twitter: {
    card: "summary_large_image",
    title: "VahanRide — Apne Shehar Ki Apni Ride.",
    description:
      "Discover a simpler way to move around your city with multiple transportation options on one platform.",
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${manrope.variable}`}>
      <body className="min-h-screen flex flex-col bg-white text-[#111827]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-lg focus:bg-[#142B45] focus:px-4 focus:py-2 focus:text-white focus:shadow-lg"
        >
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
