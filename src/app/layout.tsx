import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Playfair_Display } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { GrainOverlay } from "@/components/shared/GrainOverlay";
import { FloatingCTA } from "@/components/shared/FloatingCTA";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://precisionengravingco.com"),
  title: {
    default: "Precision Engraving Co. | Premium Custom Engraving",
    template: "%s | Precision Engraving Co.",
  },
  description:
    "Award-winning custom engraving for golf clubs, putters, wedges, firearms, trophies, awards, and corporate gifts. Precision CNC and laser engraving crafted to last.",
  keywords: [
    "custom engraving",
    "golf club engraving",
    "putter engraving",
    "wedge engraving",
    "firearm engraving",
    "trophy engraving",
    "laser engraving",
    "CNC engraving",
    "corporate gifts",
    "precision engraving",
  ],
  authors: [{ name: "Precision Engraving Co." }],
  creator: "Precision Engraving Co.",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://precisionengravingco.com",
    siteName: "Precision Engraving Co.",
    title: "Precision Engraving Co. | Premium Custom Engraving",
    description:
      "Award-winning custom engraving for golf clubs, putters, wedges, firearms, trophies, and luxury products.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Precision Engraving Co.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Precision Engraving Co. | Premium Custom Engraving",
    description:
      "Award-winning custom engraving for golf clubs, putters, wedges, firearms, trophies, and luxury products.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Precision Engraving Co.",
  description:
    "Premium custom engraving services for golf clubs, firearms, trophies, awards, and corporate gifts.",
  url: "https://precisionengravingco.com",
  telephone: "+1-555-ENGRAVE",
  email: "info@precisionengravingco.com",
  address: {
    "@type": "PostalAddress",
    addressCountry: "US",
  },
  openingHours: ["Mo-Fr 09:00-18:00", "Sa 10:00-16:00"],
  priceRange: "$$",
  hasMap: "https://maps.google.com",
  sameAs: [
    "https://instagram.com/precisionengravingco",
    "https://facebook.com/precisionengravingco",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${playfair.variable} antialiased font-[var(--font-geist-sans)] bg-[#0B0B0B] text-[#F8F8F8] overflow-x-hidden`}
      >
        <GrainOverlay />
        <Navbar />
        <main className="relative">{children}</main>
        <Footer />
        <FloatingCTA />
      </body>
    </html>
  );
}
