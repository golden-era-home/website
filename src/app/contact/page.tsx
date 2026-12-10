import type { Metadata } from "next";
import { Suspense } from "react";

import { BookingForm } from "@/components/sections/booking-form";
import { Icon } from "@/components/ui/icon";
import { PageHero } from "@/components/ui/page-hero";
import { enquiryValues } from "@/content/properties";
import { address, emails, hours, lagosOffice, phones } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact & site inspections",
  description:
    "Book a site inspection in Abuja, Lagos or Sagamu, or a virtual walkthrough. Visit Suite S04, Gouba Plaza, Utako District, Abuja, or call +234 703 235 1731.",
  alternates: { canonical: "/contact" },
};

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

const faqs = [
  {
    question: "How do you make sure a title is genuine?",
    answer:
      "Before any property launches, our Legal, Compliance & Title Verification division completes statutory due diligence with FCDA/AGIS in Abuja, the Lagos State Lands Bureau or the Ogun State Bureau of Lands & Survey. We also prepare your Deed of Assignment.",
  },
  {
    question: "Can I pay in instalments?",
    answer:
      "Yes. Our flexible milestone financing lets you align payments with verified construction milestones, with clear fees and zero hidden charges.",
  },
  {
    question: "I live abroad. Can I still inspect?",
    answer:
      'Yes. Our Sales, Marketing & Diaspora Desk runs dedicated virtual inspections for international and diaspora buyers. Choose "Virtual inspection" in the form above.',
  },
  {
    question: "Which locations do you cover?",
    answer:
      "Abuja (Utako, Katampe Extension, Wuye, Jahi, Guzape, Apo and the Airport Road/Lugbe axis), Lagos (Lekki–Epe, Ibeju-Lekki, Ikeja, Festac Town and the Mainland) and Sagamu (the Interchange, the Lagos–Ibadan Expressway and the Sagamu–Benin/Ore axis).",
  },
];

/** Reads ?unit= so links like "Enquire" on a property card preselect the right option. */
async function BookingFormForUnit({ searchParams }: { searchParams: SearchParams }) {
  const { unit } = await searchParams;
  const defaultInterest = typeof unit === "string" && enquiryValues.includes(unit) ? unit : undefined;
  return <BookingForm defaultInterest={defaultInterest} />;
}

export default function ContactPage({ searchParams }: { searchParams: SearchParams }) {
  const mapQuery = encodeURIComponent(address.mapsQuery);

  return (
    <>
      <PageHero
        crumb="Contact"
        eyebrow="Contact & site inspections"
        title={
          <>
            Let&apos;s find your <em>place.</em>
          </>
        }
        lead="Book an inspection in Abuja, Lagos or Sagamu, or a virtual walkthrough from abroad. Our team will confirm your slot within working hours."
      />

      {/* ContactSection */}
      <section className="section section--ivory" aria-labelledby="form-title">
        <div className="page-width contact-grid">
          <div data-reveal>
            <Suspense fallback={<BookingForm />}>
              <BookingFormForUnit searchParams={searchParams} />
            </Suspense>
          </div>

          <aside className="info-stack" data-reveal-group aria-label="Contact details">
            <div className="info-card info-card--dark on-dark">
              <span className="feature__icon">
                <Icon name="pin" />
              </span>
              <div>
                <h3>Head office</h3>
                <p>
                  {address.suite}
                  <br />
                  {address.district}, {address.city}, {address.region}
                </p>
              </div>
            </div>
            <div className="info-card">
              <span className="feature__icon">
                <Icon name="pin" />
              </span>
              <div>
                <h3>Lagos office</h3>
                <p>
                  {lagosOffice.street}
                  <br />
                  {lagosOffice.locality}, {lagosOffice.region}
                </p>
              </div>
            </div>
            <div className="info-card">
              <span className="feature__icon">
                <Icon name="phone" />
              </span>
              <div>
                <h3>Call us</h3>
                {phones.map((phone) => (
                  <a key={phone.href} href={phone.href}>
                    {phone.formal}
                  </a>
                ))}
              </div>
            </div>
            <div className="info-card">
              <span className="feature__icon">
                <Icon name="mail" />
              </span>
              <div>
                <h3>Email</h3>
                <a href={`mailto:${emails.primary}`}>{emails.primary}</a>
                <a href={`mailto:${emails.secondary}`}>{emails.secondary}</a>
              </div>
            </div>
            <div className="info-card">
              <span className="feature__icon">
                <Icon name="clock" />
              </span>
              <div className="w-full">
                <h3>Business hours</h3>
                <div className="hours">
                  <div>
                    <span>{hours.weekdays.short}</span>
                    <span>{hours.weekdays.display}</span>
                  </div>
                  <div>
                    <span>{hours.saturday.label}</span>
                    <span>{hours.saturday.display}</span>
                  </div>
                  <div>
                    <span>{hours.sunday.label}</span>
                    <span>{hours.sunday.display}</span>
                  </div>
                </div>
                <p className="note mt-4">Saturday hours include site inspections across Abuja, Lagos &amp; Sagamu.</p>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* OfficeMap */}
      <section className="section section--white" aria-labelledby="map-title">
        <div className="page-width">
          <div className="map" data-reveal>
            <iframe
              title="Map showing Gouba Plaza, Utako District, Abuja"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src={`https://maps.google.com/maps?q=${mapQuery}&z=16&output=embed`}
            />
            <div className="map__card on-dark">
              <strong id="map-title">Gouba Plaza, Utako</strong>
              <p>Suite S04. Our corporate headquarters in the heart of Abuja&apos;s Utako District.</p>
              <a className="link-arrow" href={`https://maps.google.com/?q=${mapQuery}`} target="_blank" rel="noopener">
                Get directions <Icon name="arrow-up-right" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section section--white pt-0" aria-labelledby="faq-title">
        <div className="page-width split split--5-7">
          <div data-reveal>
            <p className="eyebrow">Before you visit</p>
            <h2 className="h2" id="faq-title">
              Questions buyers <em>ask us.</em>
            </h2>
          </div>
          <div className="faq" data-reveal>
            {faqs.map((faq, i) => (
              <details key={faq.question} open={i === 0}>
                <summary>
                  {faq.question}
                  <Icon name="plus" />
                </summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
