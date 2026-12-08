import Link from "next/link";
import type { ReactNode } from "react";

import { emails, phones } from "@/content/site";

import { Icon } from "./icon";

type ContactKey = "phone1" | "phone2" | "sales" | "info";

const CONTACTS: Record<ContactKey, { href: string; label: string; icon: "phone" | "mail" }> = {
  phone1: { href: phones[0].href, label: phones[0].display, icon: "phone" },
  phone2: { href: phones[1].href, label: phones[1].display, icon: "phone" },
  sales: { href: `mailto:${emails.sales}`, label: emails.sales, icon: "mail" },
  info: { href: `mailto:${emails.info}`, label: emails.info, icon: "mail" },
};

type InspectionCtaProps = {
  eyebrow: string;
  title: ReactNode;
  lead: ReactNode;
  contacts: ContactKey[];
  /** Background of the surrounding section, matched to the section above. */
  tone: "ivory" | "white";
  /** Drop the top padding when the section above shares the same background. */
  flushTop?: boolean;
  cta?: { href: string; label: string };
};

/** Closing call to action used at the foot of every page. */
export function InspectionCta({
  eyebrow,
  title,
  lead,
  contacts,
  tone,
  flushTop,
  cta = { href: "/contact", label: "Book an inspection" },
}: InspectionCtaProps) {
  return (
    <section className={`section section--${tone}${flushTop ? " pt-0" : ""}`} aria-labelledby="cta-title">
      <div className="page-width">
        <div className="cta-panel on-dark" data-reveal>
          <div>
            <p className="eyebrow">{eyebrow}</p>
            <h2 className="h2" id="cta-title">
              {title}
            </h2>
            <p className="lead">{lead}</p>
          </div>
          <div className="cta-panel__actions">
            <Link className="btn btn--gold" href={cta.href}>
              {cta.label} <Icon name="arrow-right" />
            </Link>
            <div className="cta-contacts">
              {contacts.map((key) => (
                <a key={key} href={CONTACTS[key].href}>
                  <Icon name={CONTACTS[key].icon} />
                  {CONTACTS[key].label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
