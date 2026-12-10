/**
 * Company facts used across the site. Source: docs/company-profile.md.
 * Only the two company mailboxes are public; directors' personal addresses never appear on the site.
 */

export const company = {
  legalName: "Golden Era Homes and Properties Limited",
  name: "Golden Era Homes and Properties",
  founded: 2023,
  /** CAC registration number. */
  rcNumber: "7004949",
  tagline:
    "Smart, title-verified homes and serviced plots across Abuja, Lagos and Sagamu, built to the Golden Era Construction Pledge.",
} as const;

export const address = {
  suite: "Suite S04, Gouba Plaza",
  district: "Utako District",
  city: "Abuja",
  region: "FCT",
  country: "NG",
  oneLine: "Suite S04, Gouba Plaza, Utako District, Abuja, FCT",
  mapsQuery: "Gouba Plaza, Utako, Abuja",
} as const;

export const lagosOffice = {
  street: "Plot C56A, Amuwo Odofin Industrial Complex",
  locality: "Amuwo Odofin LGA",
  region: "Lagos",
  oneLine: "Plot C56A, Amuwo Odofin Industrial Complex, Amuwo Odofin LGA, Lagos",
} as const;

export const phones = [
  { display: "+234 703 235 1731", formal: "+234 (0) 703 235 1731", href: "tel:+2347032351731", e164: "+2347032351731" },
  { display: "+234 701 114 4101", formal: "+234 (0) 701 114 4101", href: "tel:+2347011144101", e164: "+2347011144101" },
] as const;

export const emails = {
  primary: "goldenerahomeandpropertiesltd@gmail.com",
  secondary: "Seidu4yunusa@gmail.com",
} as const;

export const hours = {
  weekdays: { label: "Monday – Friday", short: "Mon – Fri", opens: "08:30", closes: "17:30", display: "8:30 AM – 5:30 PM" },
  saturday: { label: "Saturday", short: "Sat", opens: "10:00", closes: "15:00", display: "10:00 AM – 3:00 PM" },
  sunday: { label: "Sunday", display: "Closed" },
} as const;

export const nav = [
  { href: "/about", label: "About" },
  { href: "/properties", label: "Properties" },
  { href: "/projects", label: "Projects" },
  { href: "/invest", label: "Invest" },
  { href: "/contact", label: "Contact" },
] as const;

export const titleAuthorities = "FCDA/AGIS · Lagos State Lands Bureau · Ogun State Bureau of Lands & Survey";
