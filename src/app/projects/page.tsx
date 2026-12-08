import type { Metadata } from "next";
import Link from "next/link";

import { Gallery } from "@/components/sections/gallery";
import { Icon } from "@/components/ui/icon";
import { InspectionCta } from "@/components/ui/inspection-cta";
import { PageHero } from "@/components/ui/page-hero";
import { projects } from "@/content/projects";

export const metadata: Metadata = {
  title: "Projects: Verizon Court, Dawaki & Sagamu",
  description:
    "Ongoing and executed projects by Golden Era Homes and Properties: Verizon Court Phases 1–3 (FCT), Dawaki News Engineering (Abuja) and Ayetoro, Sagamu (Lagos–Ibadan Expressway).",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        crumb="Projects"
        eyebrow="Ongoing & executed projects"
        title={
          <>
            Proof on the <em>ground.</em>
          </>
        }
        lead="An active pipeline of residential estates, smart duplex developments and serviced land-banking schemes across Abuja, Lagos and Sagamu."
        aside={
          <nav className="jump" aria-label="Projects on this page">
            {projects.map((project) => (
              <a key={project.id} href={`#${project.id}`}>
                {project.name}
              </a>
            ))}
          </nav>
        }
      />

      <section className="section section--white" aria-label="Projects">
        <div className="page-width">
          {projects.map((project) => (
            <article className="project-block" id={project.id} key={project.id} aria-labelledby={`${project.id}-title`}>
              <header className="project-head" data-reveal>
                <div>
                  <p className="eyebrow">{project.eyebrow}</p>
                  <h2 className="h2" id={`${project.id}-title`}>
                    {project.heading.text}
                    <em>{project.heading.emphasis}</em>
                  </h2>
                  <p className="lead mt-6">{project.lead}</p>
                </div>
                <dl className="facts-list">
                  {project.facts.map((fact) => (
                    <div key={fact.term}>
                      <dt>{fact.term}</dt>
                      <dd>{fact.detail}</dd>
                    </div>
                  ))}
                </dl>
              </header>
              <Gallery items={project.gallery} />
              {project.id === "verizon-court" ? (
                <div className="btn-row mt-8">
                  <Link className="btn btn--navy" href="/properties#catalogue">
                    See prices &amp; availability <Icon name="arrow-right" />
                  </Link>
                </div>
              ) : null}
            </article>
          ))}
        </div>
      </section>

      <InspectionCta
        tone="ivory"
        eyebrow="Site inspections"
        title={
          <>
            Stand on the site <em>yourself.</em>
          </>
        }
        lead="Saturday inspections run 10:00 AM–3:00 PM across Abuja, Lagos and Sagamu. From abroad, book a live virtual walkthrough."
        contacts={["phone2", "sales"]}
      />
    </>
  );
}
