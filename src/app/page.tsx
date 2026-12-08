import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";

import heroImage from "@/assets/hero/mansion-portrait.jpg";
import skyline from "@/assets/stock/skyline-glass-towers.jpg";
import { AudienceGrid, FeatureGrid, type Feature } from "@/components/sections/feature-grid";
import { HomeCard } from "@/components/sections/home-card";
import { HubGrid } from "@/components/sections/hub-grid";
import { PeopleGrid } from "@/components/sections/people-grid";
import { Checklist } from "@/components/ui/checklist";
import { Icon } from "@/components/ui/icon";
import { InspectionCta } from "@/components/ui/inspection-cta";
import { SectionHead } from "@/components/ui/section-head";
import { hubs } from "@/content/hubs";
import { projects } from "@/content/projects";
import { homes } from "@/content/properties";
import { titleAuthorities } from "@/content/site";
import { board } from "@/content/team";

export const metadata: Metadata = {
  title: { absolute: "Golden Era Homes and Properties: Smart, title-verified homes in Abuja, Lagos & Sagamu" },
  alternates: { canonical: "/" },
};

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

const facts = [
  { term: "Founded", value: "2023", label: "Registered with the Corporate Affairs Commission" },
  { term: "Hubs", value: "3", label: "Operating hubs: Abuja, Lagos and Sagamu" },
  { term: "Due diligence", value: "100%", label: "Statutory title due diligence before public launch" },
  { term: "Hidden charges", value: "₦0", label: "Hidden charges. Clear fees, honest valuation" },
];

const pillars = [
  {
    numeral: "I",
    title: "Uncompromising build quality",
    text: "Superior structural integrity, modern smart-home integration and aesthetic excellence on every Abuja, Lagos and Sagamu project.",
  },
  {
    numeral: "II",
    title: "Transparent & fair pricing",
    text: "Honest valuation, flexible milestone payment plans and zero hidden charges. Every transaction is backed by verifiable documentation.",
  },
  {
    numeral: "III",
    title: "Guaranteed timely delivery",
    text: "Disciplined project management, so keys and statutory titles are handed over strictly on schedule.",
  },
];

const estateFeatures: Feature[] = [
  { icon: "sun", title: "Solar street lighting", text: "Solar-powered lighting across estate roads and common areas." },
  { icon: "zap", title: "Dedicated power", text: "Dedicated transformers and backup plants for reliable supply." },
  { icon: "cctv", title: "24/7 security", text: "Round-the-clock CCTV surveillance and gated access." },
  { icon: "route", title: "Paved roads", text: "Interlocking road networks throughout the estate." },
  { icon: "droplets", title: "Covered drainage", text: "Covered concrete storm drainage built in from day one." },
  { icon: "wifi", title: "Fibre-ready", text: "Fibre-optic internet readiness for work and family life." },
];

const journey = [
  { title: "Inspect", text: "Visit a site in Abuja, Lagos or Sagamu, or book a virtual inspection from abroad." },
  {
    title: "Verify the title",
    text: "Statutory due diligence with FCDA/AGIS, Lagos Lands Bureau or Ogun Bureau of Lands & Survey.",
  },
  { title: "Pay in milestones", text: "Instalments aligned with verified construction milestones. Clear fees, no hidden charges." },
  { title: "Receive keys & title", text: "Keys, statutory title and Deed of Assignment handed over on schedule." },
  { title: "Live, managed", text: "Post-handover estate management keeps power, security, roads and waste in order." },
];

const audiences: Feature[] = [
  {
    icon: "users",
    title: "Professionals & families",
    text: "Civil servants, executives, diplomats and entrepreneurs seeking secure, modern homes in well-connected districts.",
  },
  {
    icon: "globe",
    title: "Nigerians in the diaspora",
    text: "A transparent, verifiable and stress-free path to a home or rental asset back home.",
  },
  {
    icon: "trending",
    title: "Investors",
    text: "Capital-growth and rental-yield investors using off-plan entry pricing and infrastructure-led appreciation.",
  },
  { icon: "building", title: "Corporates & cooperatives", text: "Bulk housing units or serviced plots for employee housing schemes." },
];

export default function HomePage() {
  const [featured, ...otherProjects] = projects;

  return (
    <>
      {/* HomeHero */}
      <section className="hero" aria-labelledby="hero-title">
        <div className="page-width">
          <div className="hero__grid">
            <div className="hero__copy">
              <p className="eyebrow" data-reveal>
                Abuja · Lagos · Sagamu
              </p>
              <h1 className="h1" id="hero-title" data-reveal style={delay(80)}>
                Setting the <em>gold standard</em> for smart, sustainable living.
              </h1>
              <p className="lead" data-reveal style={delay(160)}>
                Title-verified smart homes and serviced plots across Nigeria&apos;s fastest-growing corridors, with payments that
                follow verified construction milestones and keys handed over on schedule.
              </p>
              <div className="btn-row" data-reveal style={delay(240)}>
                <Link className="btn btn--gold" href="/properties">
                  Explore properties <Icon name="arrow-right" />
                </Link>
                <Link className="btn btn--ghost" href="/contact">
                  Book a site inspection
                </Link>
              </div>
            </div>

            <div className="hero__media" data-reveal style={delay(200)}>
              <div className="arch-frame">
                <div className="arch">
                  <Image
                    src={heroImage}
                    alt="Rendering of a white luxury residence at dusk, with lit windows and a grand arched entrance"
                    priority
                    placeholder="blur"
                    sizes="(min-width: 1025px) 480px, 90vw"
                  />
                </div>
              </div>
              <div className="seal" role="note">
                <span className="seal__badge">
                  <Icon name="check" />
                </span>
                <span>
                  <strong>Title verified before launch</strong>
                  <small>{titleAuthorities}</small>
                </span>
              </div>
            </div>
          </div>

          <dl className="facts" data-reveal-group>
            {facts.map((fact) => (
              <div className="fact" key={fact.term}>
                <dt className="sr-only">{fact.term}</dt>
                <dd className="fact__num">{fact.value}</dd>
                <dd className="fact__label">{fact.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* PledgeSection */}
      <section className="section section--ivory" aria-labelledby="pledge-title">
        <div className="page-width split split--5-7">
          <div className="pledge-head" data-reveal>
            <p className="eyebrow">The Golden Era Construction Pledge</p>
            <h2 className="h2" id="pledge-title">
              Three pillars behind <em>every</em> home we deliver.
            </h2>
            <p className="lead mt-6">
              We started in 2023 to fix what buyers dread most: doubtful titles, delayed timelines and opaque pricing.
            </p>
          </div>
          <div data-reveal-group>
            {pillars.map((pillar) => (
              <article className="pillar" key={pillar.numeral}>
                <span className="numeral">{pillar.numeral}</span>
                <div>
                  <h3 className="h3">{pillar.title}</h3>
                  <p>{pillar.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FeaturedHomes */}
      <section className="section section--white" aria-labelledby="homes-title">
        <div className="page-width">
          <SectionHead
            id="homes-title"
            eyebrow="Now selling · Verizon Court, Abuja"
            title={
              <>
                Homes designed for <em>modern</em> family life.
              </>
            }
            action={{ href: "/properties", label: "All properties" }}
          />
          <div className="grid grid-4" data-reveal-group>
            {homes.map((home) => (
              <HomeCard
                key={home.slug}
                image={home.image}
                alt={home.alt}
                chip="Verizon Court · FCT"
                title={home.title}
                meta={[
                  { icon: "bed", label: `${home.bedrooms} bedrooms` },
                  { icon: "ruler", label: home.size },
                ]}
                price={home.price}
                href={`/contact?unit=${home.slug}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* LocationsSection */}
      <section className="section section--navy on-dark" aria-labelledby="hubs-title">
        <div className="page-width">
          <SectionHead
            id="hubs-title"
            eyebrow="Regional coverage"
            title={
              <>
                Three hubs. <em>One standard.</em>
              </>
            }
            lead="A multi-hub footprint connecting Nigeria's administrative capital with the South-West's commercial and industrial belt."
            action={{ href: "/invest#markets", label: "Market insight" }}
          />
          <HubGrid hubs={hubs} variant="overview" />
        </div>
      </section>

      {/* ProjectsShowcase */}
      <section className="section section--ivory" aria-labelledby="projects-title">
        <div className="page-width">
          <SectionHead
            id="projects-title"
            eyebrow="Ongoing & executed projects"
            title={
              <>
                On the ground in <em>Abuja and Sagamu.</em>
              </>
            }
            action={{ href: "/projects", label: "All projects" }}
          />
          <div className="projects-grid" data-reveal-group>
            <Link className="project-tile project-tile--feature" href={`/projects#${featured.id}`}>
              <Image src={featured.tile.image} alt="" placeholder="blur" sizes="(min-width: 1025px) 720px, 100vw" />
              <div className="project-tile__body">
                <div className="project-tile__chips">
                  <span className="chip chip--glass chip--status">{featured.tile.status}</span>
                  <span className="chip chip--glass">{featured.tile.detail}</span>
                </div>
                <div className="project-tile__row">
                  <div>
                    <h3>{featured.tile.title}</h3>
                    <p className="project-tile__loc">
                      <Icon name="pin" />
                      {featured.tile.location}
                    </p>
                  </div>
                  <span className="link-arrow">
                    View <Icon name="arrow-right" />
                  </span>
                </div>
              </div>
            </Link>
            {otherProjects.map((project) => (
              <Link className="project-tile" href={`/projects#${project.id}`} key={project.id}>
                <Image src={project.tile.image} alt="" placeholder="blur" sizes="(min-width: 1025px) 480px, 100vw" />
                <div className="project-tile__body">
                  <div className="project-tile__chips">
                    <span className="chip chip--glass chip--status">{project.tile.status}</span>
                    <span className="chip chip--glass">{project.tile.detail}</span>
                  </div>
                  <h3>{project.tile.title}</h3>
                  <p className="project-tile__loc">
                    <Icon name="pin" />
                    {project.tile.location}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* EstateStandards */}
      <section className="section section--white" aria-labelledby="standards-title">
        <div className="page-width split split--5-7">
          <div data-reveal>
            <p className="eyebrow">Standard in every estate</p>
            <h2 className="h2" id="standards-title">
              Infrastructure that <em>protects</em> your investment.
            </h2>
            <p className="lead mt-6">
              Solar energy and smart security lower long-term utility costs for residents and future-proof property values.
            </p>
            <div className="smart-strip smart-strip--stack">
              <strong>In our smart homes</strong>
              <span>
                <Icon name="cpu" />
                Home automation
              </span>
              <span>
                <Icon name="fingerprint" />
                Biometric access
              </span>
              <span>
                <Icon name="sun" />
                Solar integration
              </span>
            </div>
          </div>
          <div>
            <FeatureGrid features={estateFeatures} />
          </div>
        </div>
      </section>

      {/* BuyingJourney */}
      <section className="section section--ivory" aria-labelledby="journey-title">
        <div className="page-width">
          <SectionHead
            id="journey-title"
            center
            eyebrow="How buying works"
            title={
              <>
                From first visit to <em>keys in hand.</em>
              </>
            }
          />
          <ol className="journey" data-reveal-group>
            {journey.map((step, i) => (
              <li className="step" key={step.title}>
                <span className="step__num">{i + 1}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Audiences */}
      <section className="section section--white" aria-labelledby="aud-title">
        <div className="page-width">
          <SectionHead
            id="aud-title"
            eyebrow="Who we build for"
            title={
              <>
                Homes and assets for <em>every stage</em> of ambition.
              </>
            }
          />
          <AudienceGrid audiences={audiences} />
        </div>
      </section>

      {/* DiasporaBand */}
      <section className="section band on-dark" aria-labelledby="diaspora-title">
        <div className="band__image">
          <Image src={skyline} alt="" placeholder="blur" sizes="52vw" />
        </div>
        <div className="page-width">
          <div className="band__copy" data-reveal>
            <p className="eyebrow">Diaspora Desk</p>
            <h2 className="h2" id="diaspora-title">
              Own a home in Nigeria, <em>from anywhere.</em>
            </h2>
            <Checklist
              items={[
                "Dedicated virtual inspections with our Sales, Marketing & Diaspora Desk.",
                "Statutory title verification completed before a property launches.",
                "Milestone payments matched to verified construction progress.",
                <>
                  Digital investor portal with live milestones, drone updates and title documents.{" "}
                  <span className="chip chip--soon chip--inline">Coming soon</span>
                </>,
              ]}
            />
            <div className="btn-row">
              <Link className="btn btn--gold" href="/contact?unit=virtual">
                Book a virtual inspection <Icon name="arrow-right" />
              </Link>
              <Link className="btn btn--ghost" href="/invest">
                Invest &amp; Diaspora
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* LeadershipTeaser */}
      <section className="section section--ivory" aria-labelledby="lead-title">
        <div className="page-width">
          <SectionHead
            id="lead-title"
            eyebrow="Leadership"
            title={
              <>
                Engineers, financiers and <em>builders</em> of trust.
              </>
            }
            action={{ href: "/about#leadership", label: "Meet the board" }}
          />
          <PeopleGrid people={board} />
        </div>
      </section>

      <InspectionCta
        tone="ivory"
        flushTop
        eyebrow="Site inspections"
        title={
          <>
            See it for <em>yourself.</em>
          </>
        }
        lead="Inspections run Monday to Friday, 8:30 AM–5:30 PM, and Saturdays 10:00 AM–3:00 PM across Abuja, Lagos and Sagamu. Abroad? We'll walk you through virtually."
        contacts={["phone1", "phone2", "sales"]}
      />
    </>
  );
}
