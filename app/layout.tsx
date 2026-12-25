import type { Metadata, Viewport } from "next";
import { Inter, Inter_Tight } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const interTight = Inter_Tight({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500"],
  variable: "--font-inter-tight",
  display: "swap",
});

const siteUrl = "https://coatora.saiff.cyou";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Coatora — Ceramic, PPF & Tint Studio",
  description:
    "Studio-grade ceramic coating, paint protection film and window tint, installed by certified technicians in Damietta and backed by real warranties.",
  keywords: [
    "ceramic coating",
    "paint protection film",
    "PPF",
    "window tint",
    "car detailing",
    "Damietta",
  ],
  openGraph: {
    title: "Coatora — Ceramic, PPF & Tint Studio",
    description:
      "Shine, sealed for years. Ceramic coating, paint protection film and window tint, installed in a dust-controlled bay and backed by real warranties.",
    url: siteUrl,
    siteName: "Coatora",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Coatora — Ceramic, PPF & Tint Studio" }],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Coatora — Ceramic, PPF & Tint Studio",
    description: "Shine, sealed for years. Ceramic coating, PPF and window tint in Damietta.",
    images: ["/og.jpg"],
  },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#08080a",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${interTight.variable}`}>
      <head>
        <script
          dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
