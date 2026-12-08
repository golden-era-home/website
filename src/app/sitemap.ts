import type { MetadataRoute } from "next";

import { siteUrl } from "@/lib/site-config";

const routes = [
  { path: "/", priority: 1 },
  { path: "/properties", priority: 0.9 },
  { path: "/projects", priority: 0.8 },
  { path: "/invest", priority: 0.8 },
  { path: "/about", priority: 0.7 },
  { path: "/contact", priority: 0.7 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map(({ path, priority }) => ({
    url: `${siteUrl}${path === "/" ? "" : path}`,
    changeFrequency: "monthly",
    priority,
  }));
}
