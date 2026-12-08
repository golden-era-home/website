import type { MetadataRoute } from "next";

import { allowIndexing, siteUrl } from "@/lib/site-config";

/** Search engines are kept out unless NEXT_PUBLIC_ALLOW_INDEXING=true (set on the live production site only). */
export default function robots(): MetadataRoute.Robots {
  if (!allowIndexing) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
