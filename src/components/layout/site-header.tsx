"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useEffectEvent, useRef, useState, useSyncExternalStore } from "react";

import logo from "@/assets/brand/logo-full-color.png";
import { Icon } from "@/components/ui/icon";
import { emails, nav, phones } from "@/content/site";
import { trapFocus } from "@/lib/focus";

function subscribeToScroll(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}

const isCurrent = (pathname: string, href: string) => pathname === href || pathname.startsWith(`${href}/`);

export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const scrolled = useSyncExternalStore(subscribeToScroll, () => window.scrollY > 24, () => false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const openButton = useRef<HTMLButtonElement>(null);
  const drawer = useRef<HTMLDivElement>(null);

  const closeDrawer = () => {
    setDrawerOpen(false);
    openButton.current?.focus();
  };

  const onKeyDown = useEffectEvent((event: KeyboardEvent) => {
    if (event.key === "Escape") closeDrawer();
    else if (event.key === "Tab") trapFocus(event, drawer.current);
  });

  useEffect(() => {
    if (!drawerOpen) return;
    drawer.current?.querySelector<HTMLButtonElement>("[data-close]")?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handler = (event: KeyboardEvent) => onKeyDown(event);
    document.addEventListener("keydown", handler);
    return () => {
      document.removeEventListener("keydown", handler);
      document.body.style.overflow = previousOverflow;
    };
  }, [drawerOpen]);

  const headerClass = ["site-header", !isHome && "is-solid", scrolled && "is-scrolled"].filter(Boolean).join(" ");

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className={headerClass}>
        <div className="utility-bar">
          <div className="page-width">
            <span>
              <Icon name="calendar" /> Site inspections across Abuja · Lagos · Sagamu, Mon–Fri 8:30–5:30, Sat 10:00–3:00
            </span>
            <div className="utility-bar__group">
              <a href={phones[0].href}>
                <Icon name="phone" /> {phones[0].display}
              </a>
              <a href={`mailto:${emails.primary}`}>
                <Icon name="mail" /> {emails.primary}
              </a>
            </div>
          </div>
        </div>
        <div className="header-main">
          <div className="page-width">
            <Link className="brand" href="/" aria-label="Golden Era Homes and Properties, home">
              <Image src={logo} alt="Golden Era Home and Properties" priority sizes="116px" />
            </Link>
            <nav className="nav" aria-label="Primary">
              {nav.map((item) => (
                <Link key={item.href} href={item.href} aria-current={isCurrent(pathname, item.href) ? "page" : undefined}>
                  {item.label}
                </Link>
              ))}
            </nav>
            <div className="header-actions">
              <a className="header-phone" href={phones[1].href}>
                <Icon name="phone" />
                <span>{phones[1].display}</span>
              </a>
              <Link className="btn btn--gold btn--sm" href="/contact">
                Book an inspection
              </Link>
              <button
                ref={openButton}
                className="nav-toggle"
                type="button"
                aria-label="Open menu"
                aria-expanded={drawerOpen}
                aria-controls="drawer"
                onClick={() => setDrawerOpen(true)}
              >
                <Icon name="menu" size="lg" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <div
        ref={drawer}
        className={drawerOpen ? "drawer is-open" : "drawer"}
        id="drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        inert={!drawerOpen}
      >
        <div className="drawer__top">
          <Image src={logo} alt="Golden Era Home and Properties" sizes="82px" />
          <button className="nav-toggle inline-flex" type="button" aria-label="Close menu" data-close onClick={closeDrawer}>
            <Icon name="x" size="lg" />
          </button>
        </div>
        <nav aria-label="Mobile">
          {[{ href: "/", label: "Home" }, ...nav].map((item) => {
            const current = item.href === "/" ? isHome : isCurrent(pathname, item.href);
            return (
              <Link key={item.href} href={item.href} aria-current={current ? "page" : undefined} onClick={() => setDrawerOpen(false)}>
                {item.label} <Icon name="arrow-right" />
              </Link>
            );
          })}
        </nav>
        <div className="drawer__foot">
          <Link className="btn btn--gold" href="/contact" onClick={() => setDrawerOpen(false)}>
            Book an inspection <Icon name="arrow-right" />
          </Link>
          {phones.map((phone) => (
            <a key={phone.href} href={phone.href}>
              <Icon name="phone" /> {phone.display}
            </a>
          ))}
          <a href={`mailto:${emails.primary}`}>
            <Icon name="mail" /> {emails.primary}
          </a>
        </div>
      </div>
    </>
  );
}
