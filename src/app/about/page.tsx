import type { Metadata } from "next";
import Image from "next/image";

import coverImage from "@/assets/hero/mansion-cover-crop.jpg";
import { PeopleGrid } from "@/components/sections/people-grid";
import { Icon, type IconName } from "@/components/ui/icon";
import { InspectionCta } from "@/components/ui/inspection-cta";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHead } from "@/components/ui/section-head";
import { board } from "@/content/team";

export const metadata: Metadata = {
  title: "About",
  description:
    "Founded in 2023 in Abuja, Golden Era Homes and Properties Limited is a real estate developer, investor and broker building smart, title-verified homes across Abuja, Lagos and Sagamu.",
  alternates: { canonical: "/about" },
};

const story = [
  {
    when: "2023",
    title: "Incorporated in Abuja",
    text: "Formally registered with the Corporate Affairs Commission (formerly Golden Era Integrated Services Limited), with headquarters at Gouba Plaza, Utako District.",
  },
  {
    when: "Foundations",
    title: "A bench of specialists",
    text: "Strong partnerships with seasoned civil engineers, architects, urban planners and real estate legal practitioners.",
  },
  {
    when: "Expansion",
    title: "Into the South-West",
    text: "From our FCT base into the high-demand corridors of Lagos State and the fast-industrialising Sagamu axis of Ogun State.",
  },
  {
    when: "Today",
    title: "Multi-city smart estates",
    text: "From bespoke advisory and land banking to multi-city smart estate development and facility management.",
  },
];

const values = [
  { title: "Integrity & transparency", text: "Every transaction backed by verifiable documentation, clear fees and zero hidden charges." },
  { title: "Client-centric excellence", text: "Lifelong relationships, with attentive support well beyond key handover." },
  { title: "Innovation & craftsmanship", text: "Solar energy, smart automation and modern architecture in every blueprint." },
  { title: "Accountability & reliability", text: "We honour timelines, specifications and contracts without compromise." },
  { title: "People & growth", text: "Continuous investment in the growth, safety and loyalty of our teams." },
];

const divisions: { icon: IconName; title: string; body: React.ReactNode }[] = [
  {
    icon: "crown",
    title: "Executive Leadership (MD/CEO)",
    body: (
      <p>
        Sets corporate strategy, oversees investor relations, approves land acquisitions across Abuja, Lagos and Ogun State, and
        ensures governance compliance.
      </p>
    ),
  },
  {
    icon: "hard-hat",
    title: "Engineering & Project Development",
    body: (
      <p>
        Led by the Chief Engineer: architectural design, civil construction, site supervision, quality control and contractor
        coordination across all active sites.
      </p>
    ),
  },
  {
    icon: "megaphone",
    title: "Sales, Marketing & Diaspora Desk",
    body: (
      <p>
        Client acquisition, regional property showcases in Abuja, Lagos and Sagamu, digital marketing, and dedicated virtual
        inspections for international and diaspora buyers.
      </p>
    ),
  },
  {
    icon: "scale",
    title: "Legal, Compliance & Title Verification",
    body: (
      <p>
        Statutory land due diligence with FCDA/AGIS (Abuja), the Lagos State Lands Bureau and the Ogun State Bureau of Lands &amp;
        Survey. Prepares Deeds of Assignment and safeguards building approvals.
      </p>
    ),
  },
  {
    icon: "landmark",
    title: "Finance, Administration & Facility Management",
    body: (
      <ul>
        <li>
          <strong>Planning &amp; budgeting:</strong> per-project budgets and cash-flow forecasts across land, construction, marketing
          and operations.
        </li>
        <li>
          <strong>Funding &amp; investment:</strong> sources funds from banks, investors or internally, and advises on which
          projects to back.
        </li>
        <li>
          <strong>Control &amp; reporting:</strong> accounts, contractor and supplier payments, payroll, and monthly P&amp;L and
          balance sheets.
        </li>
        <li>
          <strong>Costing &amp; pricing:</strong> tracks cost against budget, sets sale and rental prices, and monitors ROI per
          project.
        </li>
        <li>
          <strong>Asset &amp; cash management:</strong> valuations, rent collection, and liquidity that keeps every site running.
        </li>
      </ul>
    ),
  },
];

const model = [
  {
    title: "Land acquisition & banking",
    text: "Unencumbered, high-potential parcels across the FCT, Lagos and Sagamu, acquired before peak infrastructure appreciation.",
  },
  {
    title: "Off-plan & turnkey development",
    text: "Funded through equity, milestone-based off-plan subscriptions and institutional joint ventures.",
  },
  {
    title: "Full-service brokerage",
    text: "Advisory, valuation, acquisition and leasing for residential, commercial and industrial-support assets.",
  },
  {
    title: "Facility & estate management",
    text: "Solar micro-grids, security, roads and waste management maintained to preserve long-term value.",
  },
];

const pad = (n: number) => String(n).padStart(2, "0");

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumb="About"
        eyebrow="About Golden Era"
        title={
          <>
            Built on <em>accountability</em> and architectural innovation.
          </>
        }
        lead="A forward-thinking real estate developer, property investor and broker, headquartered in Utako, Abuja, with operations across Lagos State and Sagamu, Ogun State."
      />

      {/* AboutIntro */}
      <section className="section section--white" aria-labelledby="intro-title">
        <div className="page-width split">
          <div data-reveal>
            <p className="eyebrow">Who we are</p>
            <h2 className="h2" id="intro-title">
              Luxury, smart technology and <em>accessible</em> homeownership.
            </h2>
            <p className="lead mt-6">
              We were established to bridge the gap between architectural luxury, smart residential technology and accessible
              homeownership across Nigeria&apos;s administrative, commercial and industrial growth hubs.
            </p>
            <p className="muted">
              From Suite S04, Gouba Plaza in Abuja, and with dedicated regional teams serving the South-West, we combine rigorous
              engineering standards with transparent, client-first transactions. We acquire prime, title-verified land and develop
              modern estates: smart detached duplexes, contemporary terraces and serviced residential and commercial plots.
            </p>
          </div>
          <div className="arch-frame arch-frame--light arch-frame--intro" data-reveal style={{ "--d": "120ms" } as React.CSSProperties}>
            <div className="arch">
              <Image
                src={coverImage}
                alt="Rendering of a white luxury residence with a grand staircase and arched entrance"
                placeholder="blur"
                sizes="(min-width: 1025px) 440px, 90vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* StoryTimeline */}
      <section className="section section--ivory" aria-labelledby="story-title">
        <div className="page-width split split--5-7">
          <div className="pledge-head" data-reveal>
            <p className="eyebrow">Our story</p>
            <h2 className="h2" id="story-title">
              Founded to fix what buyers <em>dread most.</em>
            </h2>
            <p className="lead mt-6">
              Homebuyers and diaspora investors kept running into the same problems: doubtful titles, delayed projects and opaque
              pricing. Our founder, Engr. Seidu Yunusa, set out to build a benchmark institution that answers all three.
            </p>
          </div>
          <ol className="timeline" data-reveal-group>
            {story.map((beat) => (
              <li className="beat" key={beat.when}>
                <span className="beat__when">{beat.when}</span>
                <div className="beat__body">
                  <h3>{beat.title}</h3>
                  <p>{beat.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* VisionMission */}
      <section className="section section--navy on-dark" aria-labelledby="vm-title">
        <div className="page-width">
          <SectionHead
            id="vm-title"
            eyebrow="Purpose"
            title={
              <>
                Where we&apos;re going, and <em>how.</em>
              </>
            }
          />
          <div className="vm" data-reveal-group>
            <article className="vm__card">
              <p className="eyebrow">Our vision</p>
              <p>
                To be recognised as Nigeria&apos;s premier real estate development and property advisory brand, setting the gold
                standard for smart, sustainable living and reliable wealth creation across Abuja, Lagos, Ogun State and beyond.
              </p>
            </article>
            <article className="vm__card">
              <p className="eyebrow">Our mission</p>
              <p>
                To deliver superior, full-service real estate development and brokerage anchored on deep market intelligence,
                ethical practice, innovative engineering and seamless end-to-end client satisfaction.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section section--white" aria-labelledby="values-title">
        <div className="page-width">
          <SectionHead
            id="values-title"
            eyebrow="Core values"
            title={
              <>
                Five commitments we <em>hold ourselves</em> to.
              </>
            }
          />
          <div className="values" data-reveal-group>
            {values.map((value, i) => (
              <article className="value" key={value.title}>
                <p className="numeral">{pad(i + 1)}</p>
                <h3>{value.title}</h3>
                <p>{value.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="section section--ivory" id="leadership" aria-labelledby="leaders-title">
        <div className="page-width">
          <SectionHead
            id="leaders-title"
            eyebrow="Ownership structure & board of directors"
            title={
              <>
                The people <em>accountable</em> for every handover.
              </>
            }
            lead="A privately held, indigenous Nigerian enterprise registered under CAMA. Equity sits with founding directors and strategic investors with expertise in construction finance, urban land administration and commercial enterprise. The result is agile decisions, fast capital deployment and strict governance across every phase."
          />
          <PeopleGrid people={board} large />
        </div>
      </section>

      {/* OrgStructure */}
      <section className="section section--white" aria-labelledby="org-title">
        <div className="page-width split split--5-7">
          <div className="pledge-head" data-reveal>
            <p className="eyebrow">Organisational structure</p>
            <h2 className="h2" id="org-title">
              Five divisions, <em>one</em> line of accountability.
            </h2>
            <p className="lead mt-6">
              Every division reports to the Managing Director / CEO, keeping our Abuja headquarters and our Lagos and Sagamu
              projects running as one company.
            </p>
          </div>
          <div className="accordion" data-reveal>
            {divisions.map((division, i) => (
              <details key={division.title} open={i === 0}>
                <summary>
                  <span className="feature__icon">
                    <Icon name={division.icon} />
                  </span>
                  <h3>{division.title}</h3>
                  <Icon name="chevron-down" className="chev" />
                </summary>
                <div className="accordion__body">{division.body}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* BusinessModel */}
      <section className="section section--navy on-dark" aria-labelledby="model-title">
        <div className="page-width">
          <SectionHead
            id="model-title"
            eyebrow="Business model"
            title={
              <>
                An integrated, <em>end-to-end</em> value chain.
              </>
            }
            lead="Designed to generate sustainable revenue while maximising capital appreciation for our clients."
          />
          <div className="model" data-reveal-group>
            {model.map((item, i) => (
              <article className="model__item" key={item.title}>
                <p className="numeral">{pad(i + 1)}</p>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <InspectionCta
        tone="ivory"
        eyebrow="Visit us"
        title={
          <>
            Meet the team at <em>Gouba Plaza.</em>
          </>
        }
        lead="Suite S04, Gouba Plaza, Utako District, Abuja. Open Monday to Friday 8:30 AM–5:30 PM, and Saturday 10:00 AM–3:00 PM."
        contacts={["phone1", "email"]}
      />
    </>
  );
}
