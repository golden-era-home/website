/**
 * Deployment settings read from the environment.
 * NEXT_PUBLIC_SITE_URL: canonical origin (the production domain is open question Q3).
 * NEXT_PUBLIC_ALLOW_INDEXING: "true" only on the live production site; previews stay out of search engines.
 */
function resolveSiteUrl() {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL;
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  return "http://localhost:3000";
}

export const siteUrl = resolveSiteUrl().replace(/\/$/, "");

export const allowIndexing = process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true";
