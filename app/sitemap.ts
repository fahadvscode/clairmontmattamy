import type { MetadataRoute } from "next";
import { LAST_VERIFIED } from "@/lib/project-data";
import { absoluteUrl } from "@/lib/seo";

// Home is 1.0; every other indexable page is 0.8, per the site tech spec.
const ROUTES: Array<{ path: string; priority: number; changeFrequency: "weekly" | "monthly" | "yearly" }> = [
  { path: "/", priority: 1, changeFrequency: "weekly" },
  { path: "/pricing", priority: 0.8, changeFrequency: "weekly" },
  { path: "/floor-plans", priority: 0.8, changeFrequency: "weekly" },
  { path: "/home-types", priority: 0.8, changeFrequency: "monthly" },
  { path: "/location", priority: 0.8, changeFrequency: "monthly" },
  { path: "/faq", priority: 0.8, changeFrequency: "monthly" },
  { path: "/privacy", priority: 0.8, changeFrequency: "yearly" },
  { path: "/terms", priority: 0.8, changeFrequency: "yearly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(`${LAST_VERIFIED}T00:00:00.000Z`);
  return ROUTES.map((route) => ({
    url: absoluteUrl(route.path),
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
