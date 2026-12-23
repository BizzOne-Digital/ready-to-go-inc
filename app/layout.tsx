import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import type { ReactNode } from "react";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { JsonLd } from "@/components/shared/json-ld";
import { MotionProvider } from "@/components/shared/motion-provider";
import { business } from "@/data/business";
import { services } from "@/data/services";
import { siteUrl } from "@/lib/seo";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: business.name, template: `%s | ${business.name}` },
  description: business.description,
  applicationName: business.name,
  formatDetection: { telephone: false },
};

export const viewport: Viewport = { themeColor: "#080808" };

// Refresh static pages daily so the footer year stays current without a redeploy.
export const revalidate = 86400;

const organizationId = `${siteUrl}/#organization`;
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": organizationId,
      name: business.name,
      url: siteUrl,
      logo: `${siteUrl}/logos/rtg-monogram.png`,
      description: business.description,
      email: business.email,
      telephone: business.phoneE164,
    },
    ...services.map((service) => ({
      "@type": "Service",
      name: service.title,
      serviceType: service.title,
      description: service.description,
      provider: { "@id": organizationId },
      areaServed: business.areasServed,
    })),
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${cormorant.variable} ${manrope.variable}`}>
      <body>
        <noscript><style>{"[data-reveal]{opacity:1!important;transform:none!important}"}</style></noscript>
        <a href="#main" className="sr-only z-50 bg-gold px-5 py-3 font-semibold text-black focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
          Skip to content
        </a>
        <MotionProvider>
          <Header />
          <main id="main" tabIndex={-1} className="outline-none">{children}</main>
          <Footer />
        </MotionProvider>
        <JsonLd data={structuredData} />
      </body>
    </html>
  );
}
