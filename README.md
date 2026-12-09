# Golden Era Homes and Properties: website

The production website for Golden Era Homes and Properties Limited, built with Next.js from the approved design prototype in [`ui/`](ui).

## Run it locally

Requires Node.js 20.9 or later.

```bash
npm install
cp .env.example .env.local   # then fill in the values you need
npm run dev                  # http://localhost:3000
```

Other scripts:

| Command | What it does |
| --- | --- |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint |

## Environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | In production | Canonical origin for metadata, the sitemap and structured data. On Vercel it falls back to the production domain. |
| `NEXT_PUBLIC_ALLOW_INDEXING` | No | Set to `true` on the live site only. Otherwise every page is `noindex` and `robots.txt` disallows crawling. |
| `RESEND_API_KEY` | For the booking form | Sends inspection requests by email through [Resend](https://resend.com). |
| `BOOKING_FROM_EMAIL` | With the key | Sender address on a domain verified in Resend. |
| `BOOKING_TO_EMAIL` | No | Where requests go; separate several addresses with commas. Defaults to the two addresses in `src/content/site.ts`. |

Without `RESEND_API_KEY`, the booking form logs requests to the server console in development. In production it tells visitors to call or email instead, so no request is silently lost.

## How it's built

- **Next.js 16 App Router** with Cache Components. Every page is prerendered, except the booking form's `?unit=` preselection, which streams in inside a Suspense boundary.
- **Design system:** [`src/styles/design-system.css`](src/styles/design-system.css) is the approved prototype stylesheet, ported unchanged into Tailwind's `components` layer. Tailwind v4 is loaded without its reset, so its utilities are available without changing the approved look.
- **Content:** shared facts (contact details, prices, cities, board, projects) live in [`src/content`](src/content). Edit them there, and every page that uses them updates.
- **Client JavaScript** only where needed: the header (scroll state, mobile menu), scroll reveals, the property filter, the gallery lightbox and the booking form.
- **Booking form:** validated in the browser and again in a Server Action ([`src/app/contact/actions.ts`](src/app/contact/actions.ts)), which emails the sales team. It includes a honeypot field for spam. Without JavaScript it still submits, shows the server's reply and keeps what the visitor typed; only the `?unit=` preselection needs JavaScript.

```text
src/
  app/          pages, Server Action, sitemap, robots, icons, share image
  components/   layout (header, footer, reveal), ui (shared pieces), sections (cards, grids, gallery, form)
  content/      site facts and listings
  lib/          site config, booking validation, focus trap
  styles/       design system
  assets/       images (imported statically for sizing and blur placeholders)
ui/             the approved static design prototype (reference only, not part of the build)
assets/         images used by the prototype
```

## Content still to confirm

These come from the company profile and are shown honestly on the site until the client confirms them:

- Size of the 4-bedroom fully detached duplex (the flyer says "50 sqm"), shown as "Size TBC".
- Whether listed prices cover the plot or the finished home.
- Production domain, CAC RC number (shown as "pending"), project statuses, the founder's preferred name form, WhatsApp availability and social media handles.
- Original high-resolution photos to replace the crops from the PDF.

## Deploying

Vercel is the simplest host: import the repository (it detects Next.js; leave the Root Directory as the repository root) and add the environment variables above. Set `NEXT_PUBLIC_ALLOW_INDEXING=true` only on the production deployment once the domain is live.

## Design prototype

[`ui/`](ui) holds the static prototype the client approved, with its images in [`assets/`](assets). Open `ui/index.html` in a browser to view it. It is kept as the visual reference for the build and is excluded from linting and from Tailwind's class scanning.
