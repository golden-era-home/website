import { cacheLife } from "next/cache";
import Image from "next/image";
import Link from "next/link";

import logo from "@/assets/brand/logo-full-color.png";
import { Icon } from "@/components/ui/icon";
import { address, company, emails, lagosOffice, phones } from "@/content/site";

async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="page-width footer-grid">
        <div className="footer-brand">
          <Image src={logo} alt="Golden Era Home and Properties" sizes="132px" />
          <p>{company.tagline}</p>
        </div>
        <div>
          <h2>Company</h2>
          <ul>
            <li><Link href="/about">About us</Link></li>
            <li><Link href="/about#leadership">Leadership</Link></li>
            <li><Link href="/projects">Projects</Link></li>
            <li><Link href="/invest">Invest &amp; Diaspora</Link></li>
          </ul>
        </div>
        <div>
          <h2>Properties</h2>
          <ul>
            <li><Link href="/properties#catalogue">Smart duplexes</Link></li>
            <li><Link href="/properties#catalogue">Serviced plots</Link></li>
            <li><Link href="/properties#range">Consultancy &amp; JVs</Link></li>
            <li><Link href="/properties#financing">Milestone payments</Link></li>
          </ul>
        </div>
        <div>
          <h2>Our offices</h2>
          <ul className="footer-contact">
            <li>
              <Icon name="pin" />
              <span>Head office: {address.oneLine}</span>
            </li>
            <li>
              <Icon name="pin" />
              <span>Lagos office: {lagosOffice.oneLine}</span>
            </li>
            <li>
              <Icon name="phone" />
              <span>
                <a href={phones[0].href}>{phones[0].display}</a>
                <br />
                <a href={phones[1].href}>{phones[1].display}</a>
              </span>
            </li>
            <li>
              <Icon name="mail" />
              <span>
                <a href={`mailto:${emails.primary}`}>{emails.primary}</a>
                <br />
                <a href={`mailto:${emails.secondary}`}>{emails.secondary}</a>
              </span>
            </li>
            <li>
              <Icon name="clock" />
              <span>
                Mon–Fri 8:30 AM–5:30 PM
                <br />
                Sat 10:00 AM–3:00 PM
              </span>
            </li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="page-width">
          <span>
            © <CopyrightYear /> {company.legalName}. All rights reserved.
          </span>
          <span>
            Registered with the Corporate Affairs Commission, {company.founded} · RC No. {company.rcNumber}
          </span>
        </div>
      </div>
    </footer>
  );
}
