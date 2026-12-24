import NavProgress from "@/components/layout/NavProgress";
import SiteFrame from "@/components/layout/SiteFrame";
import SiteFooter from "@/components/layout/SiteFooter";
import SiteHeader from "@/components/layout/SiteHeader";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import { fontVariables } from "@/fonts";
import { SITE_URL } from "@/lib/config";
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

const description =
  "Research Ustad is an interdisciplinary research and academic development organization: publications, mentorship, research training and international collaboration.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Research Ustad: Empowering Minds. Advancing Research.",
    template: "%s | Research Ustad",
  },
  description,
  openGraph: {
    siteName: "Research Ustad",
    type: "website",
    title: "Research Ustad",
    description,
  },
  twitter: { card: "summary_large_image" },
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
