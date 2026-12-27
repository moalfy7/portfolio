import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;
  const lastModified = new Date("2026-12-22T00:00:00.000Z");
  return [
    { url: `${base}/`, lastModified, changeFrequency: "monthly", priority: 1 },
    { url: `${base}/work/locate`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/resume`, lastModified, changeFrequency: "yearly", priority: 0.6 },
  ];
}
