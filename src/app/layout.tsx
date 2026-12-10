import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";

import logo from "@/assets/brand/logo-full-color.png";
import { RevealObserver } from "@/components/layout/reveal-observer";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { address, company, emails, hours, lagosOffice, phones } from "@/content/site";
import { allowIndexing, siteUrl } from "@/lib/site-config";

import "./globals.css";

// latin-ext carries the naira sign (₦).
const cormorant = Cormorant_Garamond({
  subsets: ["latin", "latin-ext"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin", "latin-ext"],
  variable: "--font-manrope",
  display: "swap",
});

const description =
  "Golden Era Homes and Properties Limited develops smart, title-verified homes and serviced plots across Abuja, Lagos and Sagamu, with flexible milestone payments and zero hidden charges.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Golden Era Homes and Properties: Smart, title-verified homes in Abuja, Lagos & Sagamu",
    template: "%s | Golden Era Homes and Properties",
  },
  description,
  applicationName: company.name,
  openGraph: {
    type: "website",
    locale: "en_NG",
    siteName: company.name,
  },
  twitter: { card: "summary_large_image" },
  robots: allowIndexing ? undefined : { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#0a1628",
};

/** Hides reveal targets only once JavaScript runs, and reveals everything if the observer never mounts. */
const revealBootstrap = `document.documentElement.classList.add("js");setTimeout(function(){var d=document.documentElement;if(!d.dataset.revealReady)d.classList.add("reveal-all")},4000);`;

const organisation = {
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  name: company.name,
  legalName: company.legalName,
  url: siteUrl,
  logo: `${siteUrl}${logo.src}`,
  image: `${siteUrl}/opengraph-image.jpg`,
  description,
  foundingDate: String(company.founded),
  telephone: phones.map((phone) => phone.e164),
  email: [emails.primary, emails.secondary],
  address: [
    {
      "@type": "PostalAddress",
      streetAddress: address.suite,
      addressLocality: `${address.district}, ${address.city}`,
      addressRegion: address.region,
      addressCountry: address.country,
    },
    {
      "@type": "PostalAddress",
      streetAddress: lagosOffice.street,
      addressLocality: lagosOffice.locality,
      addressRegion: lagosOffice.region,
      addressCountry: address.country,
    },
  ],
  areaServed: ["Abuja", "Lagos", "Sagamu"],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: hours.weekdays.opens,
      closes: hours.weekdays.closes,
    },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: hours.saturday.opens, closes: hours.saturday.closes },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en-NG"
      className={`${cormorant.variable} ${manrope.variable}`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: revealBootstrap }} />
      </head>
      <body>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <RevealObserver />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organisation).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  );
}
