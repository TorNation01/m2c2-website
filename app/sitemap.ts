import type { MetadataRoute } from "next";
import { KITS } from "@/lib/catalog";
import { SITE } from "@/lib/site";

const staticPaths = [
  "/",
  "/features",
  "/pricing",
  "/compare",
  "/hardware",
  "/store",
  "/addons",
  "/about",
  "/contact",
  "/blog",
  "/docs",
  "/checkout",
  "/license/purchase",
  "/license/activate",
  "/privacy",
  "/terms",
  "/guides/buying-guide",
  "/newsletter/unsubscribed",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE.url.replace(/\/$/, "");
  const last = new Date();

  const entries: MetadataRoute.Sitemap = staticPaths.map((path) => ({
    url: `${base}${path}`,
    lastModified: last,
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : path === "/pricing" || path === "/store" ? 0.9 : 0.7,
  }));

  for (const kit of KITS) {
    entries.push({
      url: `${base}/store/${kit.slug}`,
      lastModified: last,
      changeFrequency: "weekly",
      priority: 0.85,
    });
  }

  return entries;
}
