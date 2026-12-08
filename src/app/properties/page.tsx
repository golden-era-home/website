import type { Metadata } from "next";
import Link from "next/link";

import { CatalogueFilter } from "@/components/sections/catalogue-filter";
import { FeatureGrid, type Feature } from "@/components/sections/feature-grid";
import { HomeCard } from "@/components/sections/home-card";
import { Checklist } from "@/components/ui/checklist";
import { Icon } from "@/components/ui/icon";
import { InspectionCta } from "@/components/ui/inspection-cta";
import { PageHero } from "@/components/ui/page-hero";
import { Roofline } from "@/components/ui/roofline";
import { SectionHead } from "@/components/ui/section-head";
import { homes, plots } from "@/content/properties";

export const metadata: Metadata = {
  title: "Properties: Smart duplexes & serviced plots",
  description:
    "Smart detached, semi-detached and terrace duplexes and title-verified serviced plots across Abuja, Lagos and Sagamu, with flexible milestone payments.",
  alternates: { canonical: "/properties" },
};

const range = [
  {
    title: "5-Bedroom Smart Detached Duplexes + BQ",
    text: "Flagship luxury residences with home automation, biometric access, solar power integration, spacious en-suite bedrooms and private parking.",
    where: ["Flagship"],
  },
  {
    title: "4-Bedroom Semi-Detached & Terrace Duplexes",
    text: "Elegant family homes in gated estates, optimised for spatial efficiency, natural light and modern community living.",
    where: ["Abuja", "Lagos"],
  },
  {
    title: "3-Bedroom Contemporary Smart Homes",
    text: "Affordable luxury with reliable power infrastructure for young executives, industrial managers and growing families.",
    where: ["Abuja", "Lagos", "Sagamu"],
  },
  {
    title: "Serviced Residential & Mixed-Use Plots",
    text: "Title-verified, perimeter-fenced plots of 250–600 sqm with paved roads, storm drainage, street lighting and ready-to-build prototypes.",
    where: ["Abuja", "Lagos", "Sagamu"],
  },
  {
    title: "Real Estate Consultancy & Joint Ventures",
    text: "Multi-state land documentation (FCDA/AGIS, Lagos and Ogun titles), feasibility advisory and structured landowner–developer partnerships.",
    where: ["Multi-state"],
  },
];

const estateFeatures: Feature[] = [
  { icon: "sun", title: "Solar street lighting", text: "Across estate roads and common areas." },
  { icon: "zap", title: "Dedicated power", text: "Transformers and backup plants." },
  { icon: "cctv", title: "24/7 security", text: "CCTV surveillance and gated access." },
  { icon: "route", title: "Paved roads", text: "Interlocking road networks." },
  { icon: "droplets", title: "Covered drainage", text: "Covered concrete storm drainage." },
  { icon: "wifi", title: "Fibre-ready", text: "Fibre-optic internet readiness." },
];

export default function PropertiesPage() {
  // The serviced-plots promo card counts as a plot listing.
  const counts = { all: homes.length + plots.length + 1, home: homes.length, plot: plots.length + 1 };

  return (
    <>
      <PageHero
        crumb="Properties"
        eyebrow="Properties & estate solutions"
        title={
          <>
            Smart homes and serviced plots, <em>title verified.</em>
          </>
        }
        lead="Flagship smart duplexes, family terraces and ready-to-build plots across Abuja, Lagos and Sagamu, with payments that follow verified construction milestones."
      />

      {/* PropertyCatalogue */}
      <section className="section section--white" id="catalogue" aria-labelledby="cat-title">
        <div className="page-width">
          <SectionHead
            id="cat-title"
            eyebrow="Available at Verizon Court, Abuja"
            title={
              <>
                Choose your <em>home</em>, or your plot.
              </>
            }
          />
          <CatalogueFilter counts={counts}>
            {homes.map((home) => (
              <HomeCard
                key={home.slug}
                category="home"
                image={home.image}
                alt={home.alt}
                chip="Home · Verizon Court"
                title={home.title}
                meta={[
                  { icon: "bed", label: `${home.bedrooms} bedrooms` },
                  { icon: "ruler", label: home.size },
                ]}
                price={home.price}
                href={`/contact?unit=${home.slug}`}
              />
            ))}
            {plots.map((plot) => (
              <HomeCard
                key={plot.title}
                category="plot"
                image={plot.image}
                alt={plot.alt}
                chip="Plot · Verizon Court"
                title={plot.title}
                meta={[{ icon: "file-check", label: "Title verified" }]}
                price="On request"
                onRequest
                href="/contact?unit=plot"
              />
            ))}
            <article className="promo-card" data-cat="plot">
              <Roofline strokeWidth={3} />
              <p className="eyebrow">Serviced plots</p>
              <h3>250–600 sqm, ready to build.</h3>
              <p>
                Title-verified, perimeter-fenced residential and mixed-use plots in Abuja, Lagos and Sagamu, with paved roads,
                drainage and street lighting.
              </p>
              <Link className="link-arrow" href="/contact?unit=plot">
                Ask about plots <Icon name="arrow-right" />
              </Link>
            </article>
          </CatalogueFilter>
          <p className="note mt-6">
            Images are architectural renderings. Prices are as published by Golden Era and may change. Confirm availability with
            our sales team.
          </p>
        </div>
      </section>

      {/* ProductRange */}
      <section className="section section--ivory" id="range" aria-labelledby="range-title">
        <div className="page-width">
          <SectionHead
            id="range-title"
            eyebrow="Our product range"
            title={
              <>
                From flagship residences to <em>joint ventures.</em>
              </>
            }
          />
          <div className="range" data-reveal-group>
            {range.map((row, i) => (
              <article className="range__row" key={row.title}>
                <span className="numeral">{String(i + 1).padStart(2, "0")}</span>
                <h3>{row.title}</h3>
                <p>{row.text}</p>
                <div className="range__where">
                  {row.where.map((place) => (
                    <span className="chip" key={place}>
                      {place}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* EstateStandards */}
      <section className="section section--navy on-dark" aria-labelledby="standards-title">
        <div className="page-width split split--5-7">
          <div data-reveal>
            <p className="eyebrow">Standard estate infrastructure</p>
            <h2 className="h2" id="standards-title">
              Every estate, <em>fully</em> serviced.
            </h2>
            <p className="lead mt-6">Green and smart readiness lowers long-term utility costs and future-proofs property values.</p>
          </div>
          <FeatureGrid features={estateFeatures} />
        </div>
      </section>

      {/* Financing */}
      <section className="section section--white" id="financing" aria-labelledby="fin-title">
        <div className="page-width">
          <SectionHead
            id="fin-title"
            eyebrow="Paying for your home"
            title={
              <>
                Pay as it&apos;s <em>built.</em>
              </>
            }
          />
          <div className="grid grid-2" data-reveal-group>
            <article className="finance-card">
              <span className="feature__icon">
                <Icon name="wallet" />
              </span>
              <h3 className="h3-display mt-6">Flexible milestone financing</h3>
              <p className="muted mt-4">
                Tailored instalment structures let you align payments with verified construction milestones, backed by honest
                valuation, clear fee structures and zero hidden charges.
              </p>
              <Checklist
                light
                className="mt-7 mb-0"
                items={["Off-plan entry pricing", "Payments tied to verified progress", "Verifiable documentation for every transaction"]}
              />
            </article>
            <article className="finance-card finance-card--dark on-dark">
              <span className="feature__icon">
                <Icon name="landmark" />
              </span>
              <h3 className="h3-display mt-6">Mortgage &amp; institutional partnerships</h3>
              <p className="muted mt-4">
                We&apos;re working with primary mortgage banks (PMBs) and housing funds to widen long-term mortgage access for
                first-time homeowners.
              </p>
              <p className="mt-6">
                <span className="chip chip--soon">In progress</span>
              </p>
              <Link className="link-arrow mt-6" href="/contact">
                Talk to our finance team <Icon name="arrow-right" />
              </Link>
            </article>
          </div>
        </div>
      </section>

      <InspectionCta
        tone="white"
        flushTop
        eyebrow="Next step"
        title={
          <>
            Walk the site <em>before</em> you commit.
          </>
        }
        lead="Book an in-person inspection in Abuja, Lagos or Sagamu, or a virtual walkthrough from anywhere in the world."
        contacts={["phone1", "sales"]}
      />
    </>
  );
}
