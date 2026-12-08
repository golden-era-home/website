import Link from "next/link";
import type { ReactNode } from "react";

import { Roofline } from "./roofline";

type PageHeroProps = {
  /** Breadcrumb label for the current page. */
  crumb: string;
  eyebrow: string;
  title: ReactNode;
  lead: ReactNode;
  /** Optional right-hand column. When given, the lead moves under the headline. */
  aside?: ReactNode;
};

/** Navy hero at the top of every inner page. */
export function PageHero({ crumb, eyebrow, title, lead, aside }: PageHeroProps) {
  return (
    <section className="page-hero" aria-labelledby="page-title">
      <Roofline className="page-hero__roof" />
      <div className="page-width">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{crumb}</span>
        </nav>
        <div className="page-hero__grid">
          <div>
            <p className="eyebrow">{eyebrow}</p>
            <h1 className="h1" id="page-title">
              {title}
            </h1>
            {aside ? <p className="lead">{lead}</p> : null}
          </div>
          {aside ?? <p className="lead">{lead}</p>}
        </div>
      </div>
    </section>
  );
}
