import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-display",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400"],
  display: "swap",
  variable: "--font-body",
});

const SITE_URL = "https://elara.example.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "ELARA — Carry the Quiet",
    template: "%s · ELARA",
  },
  description:
    "ELARA. Florence-made luxury handbags in full-grain, vegetable-tanned leather. Crafted by hand. Carry the Quiet.",
  keywords: [
    "ELARA",
    "luxury handbags",
    "Florence leather",
    "vegetable tanned",
    "full-grain leather",
    "handmade bags",
  ],
  authors: [{ name: "ELARA" }],
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "ELARA",
    title: "ELARA — Carry the Quiet",
    description:
      "Florence-made luxury handbags in full-grain, vegetable-tanned leather. Crafted by hand.",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "ELARA — Carry the Quiet",
    description:
      "Florence-made luxury handbags in full-grain, vegetable-tanned leather.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f8f6f2",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${cormorant.variable} ${dmSans.variable}`}>
      <body>
        <a href="#collections" className="skip-link">
          Skip to collection
        </a>
        {children}
      </body>
    </html>
  );
}
