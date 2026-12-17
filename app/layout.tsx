import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { GoogleAnalytics } from "@/components/analytics/GoogleAnalytics";
import { siteDescription, siteTitle, siteUrl } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const title = siteTitle;
const description = siteDescription;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  keywords: [
    "corretora de seguros",
    "corretora de seguros Santos",
    "corretora de seguros São Vicente",
    "corretora de seguros Baixada Santista",
    "seguro auto",
    "seguro auto Santos",
    "seguro de carro",
    "seguro saúde",
    "seguro residencial",
    "seguro residencial Santos",
    "seguro empresarial",
    "seguro empresarial Baixada Santista",
    "consórcio",
    "cotação de seguro online",
    "corretora de seguros perto de mim",
    siteConfig.fullName,
  ],
  authors: [{ name: siteConfig.fullName }],
  creator: siteConfig.fullName,
  publisher: siteConfig.fullName,
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  // Only emitted once the real codes exist (see .env.example) — leaving these
  // env vars unset keeps the tags out entirely instead of shipping empty ones.
  verification: {
    google: process.env.NEXT_PUBLIC_GSC_VERIFICATION || undefined,
    other: process.env.NEXT_PUBLIC_BING_VERIFICATION
      ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_VERIFICATION }
      : undefined,
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: siteUrl,
    siteName: siteConfig.fullName,
    title,
    description,
    images: [{ url: "/images/logo.png", width: 2172, height: 724, alt: siteConfig.fullName }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/images/logo.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#1c74c9",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={jakarta.variable}>
      <body>
        {children}
        <GoogleAnalytics />
      </body>
    </html>
  );
}
