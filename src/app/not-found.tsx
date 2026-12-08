import type { Metadata } from "next";
import Link from "next/link";

import { Icon } from "@/components/ui/icon";
import { Roofline } from "@/components/ui/roofline";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <section className="page-hero" aria-labelledby="page-title">
      <Roofline className="page-hero__roof" />
      <div className="page-width">
        <p className="eyebrow">Error 404</p>
        <h1 className="h1" id="page-title">
          This plot is <em>still empty.</em>
        </h1>
        <p className="lead mt-6">The page you&apos;re looking for has moved or doesn&apos;t exist.</p>
        <div className="btn-row mt-8">
          <Link className="btn btn--gold" href="/">
            Back to home <Icon name="arrow-right" />
          </Link>
          <Link className="btn btn--ghost" href="/properties">
            Browse properties
          </Link>
        </div>
      </div>
    </section>
  );
}
