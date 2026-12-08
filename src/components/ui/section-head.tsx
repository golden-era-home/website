import Link from "next/link";
import type { ReactNode } from "react";

import { Icon } from "./icon";

type SectionHeadProps = {
  /** id of the h2, referenced by the section's aria-labelledby. */
  id: string;
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  action?: { href: string; label: string };
  center?: boolean;
};

export function SectionHead({ id, eyebrow, title, lead, action, center }: SectionHeadProps) {
  const text = (
    <>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="h2" id={id}>
        {title}
      </h2>
      {lead ? <p className="lead">{lead}</p> : null}
    </>
  );

  // A centred head stacks its parts as direct flex children, so the column gap spaces them (as in the design).
  if (center) {
    return (
      <div className="section-head section-head--center" data-reveal>
        {text}
      </div>
    );
  }

  return (
    <div className="section-head" data-reveal>
      <div className="section-head__text">{text}</div>
      {action ? (
        <Link className="link-arrow" href={action.href}>
          {action.label} <Icon name="arrow-right" />
        </Link>
      ) : null}
    </div>
  );
}
