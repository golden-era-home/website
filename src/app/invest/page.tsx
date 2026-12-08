import type { Metadata } from "next";
import Link from "next/link";

import { AudienceGrid, type Feature } from "@/components/sections/feature-grid";
import { HubGrid } from "@/components/sections/hub-grid";
import { Icon, type IconName } from "@/components/ui/icon";
import { InspectionCta } from "@/components/ui/inspection-cta";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHead } from "@/components/ui/section-head";
import { hubs } from "@/content/hubs";

export const metadata: Metadata = {
  title: "Invest & Diaspora",
  description:
    "Invest in title-verified Nigerian real estate across Abuja, Lagos and Sagamu. Virtual inspections, statutory due diligence and milestone payments for diaspora buyers and investors.",
  alternates: { canonical: "/invest" },
};

const audiences: Feature[] = [
  {
    icon: "users",
    title: "Professionals & families",
    text: "Civil servants, corporate executives, diplomats, industrial managers and entrepreneurs seeking secure, modern primary residences.",
  },
  {
    icon: "globe",
    title: "Nigerians in the diaspora",
    text: "A transparent, verifiable, stress-free path to a luxury home or high-yield rental asset in Abuja, Lagos or Ogun State.",
  },
  {
    icon: "trending",
    title: "Institutional & private investors",
    text: "Capital-growth and rental-yield investors using off-plan entry pricing and infrastructure-led appreciation.",
  },
  {
    icon: "building",
    title: "Corporates & cooperatives",
    text: "Companies, industrial enterprises and staff cooperatives buying bulk units or serviced plots for employee housing.",
  },
];

const advantages = [
  {
    title: "Multi-city operational reach",
    text: "A head office in Utako, Abuja, and active operations in Lagos and Sagamu give you diversified options across Nigeria's fastest-appreciating markets.",
  },
  {
    title: "Verified title security",
    text: "100% statutory due diligence with FCDA/AGIS, the Lagos State Lands Bureau and the Ogun State Bureau of Lands & Survey before public launch, so buyers avoid land-dispute risk.",
  },
  {
    title: "Green & smart readiness",
    text: "Solar energy and smart security lower residents' long-term utility costs and future-proof property values.",
  },
  {
    title: "Flexible milestone financing",
    text: "Instalment structures aligned with verified construction milestones, so you pay as your home is built.",
  },
];

const diasporaSteps = [
  { numeral: "I", title: "Virtual inspection", text: "A dedicated, live virtual walkthrough of the site and the house type you're considering." },
  {
    numeral: "II",
    title: "Title verification",
    text: "Statutory due diligence completed before launch, with Deeds of Assignment prepared by our Legal & Compliance division.",
  },
  {
    numeral: "III",
    title: "Milestone payments",
    text: "Instalments tied to verified construction progress. Clear fees and zero hidden charges.",
  },
  {
    numeral: "IV",
    title: "Handover & management",
    text: "Keys and statutory title on schedule, then post-handover estate management to protect your asset's value.",
  },
];

const roadmap: { chip: string; soon?: boolean; icon: IconName; title: string; text: string }[] = [
  {
    chip: "Expansion",
    icon: "pin",
    title: "Consolidating Abuja, Lagos & Sagamu",
    text: "Scaling estates across Katampe Ext., Wuye, Jahi, Guzape, Apo and Airport Road/Lugbe, plus flagship projects in Lagos and Sagamu.",
  },
  {
    chip: "Sustainability",
    icon: "leaf",
    title: "Eco-smart estate communities",
    text: "Moving flagship estates to hybrid solar micro-grids, EV-charging readiness and rainwater harvesting.",
  },
  {
    chip: "Coming soon",
    soon: true,
    icon: "dashboard",
    title: "Digital investor portal",
    text: "Track live construction milestones, drone site updates and title documentation remotely, from anywhere.",
  },
  {
    chip: "Partnerships",
    icon: "landmark",
    title: "Mortgage & institutional partners",
    text: "Working with primary mortgage banks and housing funds to widen mortgage access for first-time owners.",
  },
];

export default function InvestPage() {
  return (
    <>
      <PageHero
        crumb="Invest & Diaspora"
        eyebrow="Invest & Diaspora"
        title={
          <>
            Ultra-luxury amenities. <em>Accessible</em> price points.
          </>
        }
        lead="We sit in Nigeria's mid-to-upper residential tier, bringing the architectural sophistication and smart amenities of ultra-luxury estates to competitive, accessible prices."
      />

      {/* Audiences */}
      <section className="section section--white" aria-labelledby="aud-title">
        <div className="page-width">
          <SectionHead
            id="aud-title"
            eyebrow="Who we serve"
            title={
              <>
                Four kinds of buyer, <em>one</em> standard of care.
              </>
            }
          />
          <AudienceGrid audiences={audiences} />
        </div>
      </section>

      {/* Advantages */}
      <section className="section section--ivory" aria-labelledby="adv-title">
        <div className="page-width">
          <SectionHead
            id="adv-title"
            eyebrow="Market position & competitive advantage"
            title={
              <>
                Why investors <em>choose</em> Golden Era.
              </>
            }
          />
          <div className="adv" data-reveal-group>
            {advantages.map((advantage, i) => (
              <article className="adv__item" key={advantage.title}>
                <span className="numeral">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{advantage.title}</h3>
                  <p>{advantage.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Markets */}
      <section className="section section--navy on-dark" id="markets" aria-labelledby="hubs-title">
        <div className="page-width">
          <SectionHead
            id="hubs-title"
            eyebrow="Regional markets"
            title={
              <>
                Where your capital <em>works.</em>
              </>
            }
          />
          <HubGrid hubs={hubs} variant="investor" />
        </div>
      </section>

      {/* DiasporaJourney */}
      <section className="section section--white" id="diaspora" aria-labelledby="dj-title">
        <div className="page-width split split--5-7">
          <div className="pledge-head" data-reveal>
            <p className="eyebrow">Buying from abroad</p>
            <h2 className="h2" id="dj-title">
              Your home in Nigeria, <em>handled</em> end to end.
            </h2>
            <p className="lead mt-6">Our Sales, Marketing &amp; Diaspora Desk is set up for buyers who can&apos;t be on site.</p>
            <Link className="btn btn--navy mt-8" href="/contact?unit=virtual">
              Talk to the Diaspora Desk <Icon name="arrow-right" />
            </Link>
          </div>
          <div data-reveal-group>
            {diasporaSteps.map((step) => (
              <article className="pillar" key={step.numeral}>
                <span className="numeral">{step.numeral}</span>
                <div>
                  <h3 className="h3">{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Outlook */}
      <section className="section section--ivory" aria-labelledby="outlook-title">
        <div className="page-width">
          <SectionHead
            id="outlook-title"
            eyebrow="Strategic plans & future outlook"
            title={
              <>
                Our five-year <em>roadmap.</em>
              </>
            }
            lead="Disciplined multi-state expansion, sustainability and digital transformation, building on our 2023 foundation."
          />
          <div className="roadmap" data-reveal-group>
            {roadmap.map((item) => (
              <article className="roadmap__item" key={item.title}>
                <span className={item.soon ? "chip chip--soon" : "chip chip--gold"}>{item.chip}</span>
                <span className="feature__icon">
                  <Icon name={item.icon} />
                </span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <InspectionCta
        tone="ivory"
        flushTop
        eyebrow="Diaspora Desk"
        title={
          <>
            Start with a <em>conversation.</em>
          </>
        }
        lead="Tell us your budget, preferred city and timeline. We'll set up a virtual inspection and walk you through title documentation."
        cta={{ href: "/contact?unit=virtual", label: "Book a virtual inspection" }}
        contacts={["phone1", "sales"]}
      />
    </>
  );
}
