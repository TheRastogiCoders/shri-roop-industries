import type { Metadata, Viewport } from "next";
import {
  IBM_Plex_Sans,
  Noto_Sans_Devanagari,
  Plus_Jakarta_Sans,
} from "next/font/google";
import { CookieBanner } from "@/components/CookieBanner";
import { FloatingActions } from "@/components/FloatingActions";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { WelcomePopup } from "@/components/WelcomePopup";
import { ogImage, seoDescription, websiteJsonLd } from "@/lib/schema";
import { absoluteUrl, siteUrl } from "@/lib/seo";
import { company, jsonLd } from "@/lib/site";
import "./globals.css";

const display = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  weight: ["500", "600", "700"],
  variable: "--font-display",
});

const sans = IBM_Plex_Sans({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
});

const hindi = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-hindi",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${company.shortName} | Copper & Aluminium Scrap`,
    template: `%s | ${company.shortName}`,
  },
  description: seoDescription,
  applicationName: company.shortName,
  authors: [{ name: company.legalName, url: siteUrl }],
  creator: company.legalName,
  publisher: company.legalName,
  category: "business",
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
  },
  manifest: "/manifest.webmanifest",
  alternates: {
    canonical: "/",
    types: {
      "text/markdown": absoluteUrl("/index.md"),
      "text/plain": [
        { url: absoluteUrl("/llms.txt"), title: "llms.txt" },
        { url: absoluteUrl("/llms-full.txt"), title: "llms-full.txt" },
      ],
    },
    languages: {
      "en-IN": absoluteUrl("/"),
    },
  },
  openGraph: {
    title: `${company.shortName} | Copper & Aluminium Scrap`,
    description: seoDescription,
    url: siteUrl,
    locale: "en_IN",
    type: "website",
    siteName: company.shortName,
    images: [
      {
        url: ogImage.url,
        width: ogImage.width,
        height: ogImage.height,
        alt: ogImage.alt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${company.shortName} | Copper & Aluminium Scrap`,
    description: seoDescription,
    images: [ogImage.url],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  other: {
    "geo.region": "IN-HR",
    "geo.placename": "Samalkha, Panipat, Haryana",
    "geo.position": "29.2333;76.9333",
    ICBM: "29.2333, 76.9333",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0f2414",
  colorScheme: "light",
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-IN"
      data-scroll-behavior="smooth"
      className={`${display.variable} ${sans.variable} ${hindi.variable}`}
    >
      <head>
        <link rel="describedby" href="/llms.txt" title="llms.txt" />
        <link rel="author" type="text/plain" href="/humans.txt" />
        <link rel="sitemap" type="application/xml" href="/sitemap.xml" />
      </head>
      <body>
        <a className="skip" href="#content">
          Skip to content
        </a>
        <Header />
        <div className="site-header-spacer" aria-hidden="true" />
        <main id="content">{children}</main>
        <Footer />
        <FloatingActions />
        <CookieBanner />
        <WelcomePopup />
        <JsonLd data={jsonLd} />
        <JsonLd data={websiteJsonLd()} />
      </body>
    </html>
  );
}
