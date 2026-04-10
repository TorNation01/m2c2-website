import type { Metadata } from "next";
import { SITE } from "@/lib/site";

const base = SITE.url.replace(/\/$/, "");

export type BuildMetadataInput = {
  title: string;
  description: string;
  /** Path starting with / */
  path: string;
  /** Absolute canonical + Open Graph URL (e.g. external docs site) */
  canonicalUrl?: string;
  /** Use full title string; root layout title.template is not applied */
  titleAbsolute?: boolean;
  openGraphTitle?: string;
  openGraphType?: "website" | "article";
  twitterTitle?: string;
  /** Absolute or path under SITE.url */
  ogImagePath?: string;
  noIndex?: boolean;
};

/**
 * Consistent SEO metadata: canonical, Open Graph, Twitter Card.
 * Root layout uses title.template `%s | ${SITE.name}` — pass short titles for inner pages.
 */
export function buildMetadata({
  title,
  description,
  path,
  canonicalUrl,
  titleAbsolute = false,
  openGraphTitle,
  openGraphType = "website",
  twitterTitle,
  ogImagePath = "/opengraph-image",
  noIndex = false,
}: BuildMetadataInput): Metadata {
  const canonical =
    canonicalUrl ?? `${base}${path === "" ? "/" : path}`;
  const ogUrl = canonical;
  const imageUrl = ogImagePath.startsWith("http") ? ogImagePath : `${base}${ogImagePath.startsWith("/") ? "" : "/"}${ogImagePath}`;

  return {
    title: titleAbsolute ? { absolute: title } : title,
    description,
    alternates: { canonical },
    robots: noIndex ? { index: false, follow: false } : { index: true, follow: true },
    openGraph: {
      type: openGraphType,
      url: ogUrl,
      siteName: SITE.company,
      locale: "en_AU",
      title: openGraphTitle ?? title,
      description,
      images: [{ url: imageUrl, width: 1200, height: 630, alt: `${SITE.name} — ${SITE.company}` }],
    },
    twitter: {
      card: "summary_large_image",
      title: twitterTitle ?? openGraphTitle ?? title,
      description,
      images: [imageUrl],
    },
  };
}

export function absoluteUrl(path: string): string {
  const p = path.startsWith("/") ? path : `/${path}`;
  return `${base}${p === "//" ? "/" : p}`;
}
