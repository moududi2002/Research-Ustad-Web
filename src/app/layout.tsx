import NavProgress from "@/components/layout/NavProgress";
import SiteFrame from "@/components/layout/SiteFrame";
import SiteFooter from "@/components/layout/SiteFooter";
import SiteHeader from "@/components/layout/SiteHeader";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import { fontVariables } from "@/fonts";
import { SITE_URL } from "@/lib/config";
import { homeDescription as description, homeTitle as title } from "@/lib/pages";
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: title,
    template: "%s | Research Ustad",
  },
  description,
  openGraph: {
    siteName: "Research Ustad",
    locale: "en_US",
    type: "website",
    title,
    description,
  },
  twitter: { card: "summary_large_image" },
  applicationName: "Research Ustad",
  // Shows a full text extract and large pictures in search results
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
  // Phone numbers on the site are links already
  formatDetection: { telephone: false },
  // Optional, from Google Search Console and Bing Webmaster Tools
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
    other: process.env.BING_SITE_VERIFICATION ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION } : undefined,
  },
};

export const viewport: Viewport = { themeColor: "#0b2f63" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={fontVariables} data-scroll-behavior="smooth">
      <body>
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:bg-white focus:px-5 focus:py-3 focus:text-ru-navy"
        >
          Skip to content
        </a>
        <NavProgress />
        <SiteFrame
          header={<SiteHeader />}
          footer={
            <>
              <SiteFooter />
              <WhatsAppButton />
            </>
          }
        >
          {children}
        </SiteFrame>
      </body>
    </html>
  );
}
