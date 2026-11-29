import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import type { ReactNode } from "react";
import { brand, getSiteUrl, siteJsonLd } from "@/lib/site";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: brand.title,
    template: "%s · Neta Manch",
  },
  description: brand.description,
  applicationName: brand.name,
  category: "social",
  keywords: [
    "Neta Manch",
    "नेता मंच",
    "social-political app",
    "political social network",
    "public life",
  ],
  authors: [{ name: brand.name, url: siteUrl }],
  creator: brand.name,
  publisher: brand.name,
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "en_IN",
    alternateLocale: ["hi_IN"],
    url: "/",
    siteName: brand.name,
    title: brand.title,
    description: brand.description,
  },
  twitter: {
    card: "summary_large_image",
    title: brand.title,
    description: brand.description,
  },
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
};

export const viewport: Viewport = {
  themeColor: "#6b2d91",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const jsonLd = JSON.stringify(siteJsonLd(siteUrl)).replace(/</g, "\\u003c");

  return (
    <html
      lang="en"
      className={`${jakarta.className} ${jakarta.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
        {children}
      </body>
    </html>
  );
}
