import type { MetadataRoute } from "next";

import { getSitemap } from "@/lib/api";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static"; // written at build time (static export)

const PAGES = [
  "",
  "/shoes",
  "/pre-order",
  "/about",
  "/contact",
  "/size-guide",
  "/exchange-returns",
  "/track",
  "/privacy",
  "/terms",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const fixed: MetadataRoute.Sitemap = PAGES.map((p) => ({
    url: `${SITE_URL}${p}`,
    changeFrequency: p ? "weekly" : "daily",
    priority: p ? 0.5 : 1,
  }));
  try {
    const data = await getSitemap();
    return [
      ...fixed,
      ...data.categories.map((c) => ({
        url: `${SITE_URL}/shoes?category=${c.slug}`,
        changeFrequency: "daily" as const,
        priority: 0.7,
      })),
      ...data.brands.map((b) => ({
        url: `${SITE_URL}/shoes?brand=${b.slug}`,
        changeFrequency: "daily" as const,
        priority: 0.6,
      })),
      ...data.articles.map((a) => ({
        url: `${SITE_URL}/shoes/${a.slug}`,
        lastModified: a.updated_at,
        changeFrequency: "daily" as const,
        priority: 0.8,
      })),
    ];
  } catch {
    return fixed; // API down: still serve the fixed pages
  }
}
