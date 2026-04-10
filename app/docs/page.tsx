import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { SITE } from "@/lib/site";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Documentation",
  description: `Official ${SITE.name} documentation — setup, licensing, and integrations.`,
  path: "/docs",
  canonicalUrl: SITE.docsUrl,
});

export default function DocsPage() {
  redirect(SITE.docsUrl);
}
