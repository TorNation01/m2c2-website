import type { Metadata } from "next";
import { ComparePageClient } from "@/app/components/compare/ComparePageClient";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "M2C2 vs DAKboard vs Echo Show — Full Comparison",
  titleAbsolute: true,
  description:
    "M2C2 Pro vs DAKboard, MagicMirror², Echo Show 15, Skylight Calendar, and generic mirror kits — pricing, features, privacy, and total cost of ownership.",
  path: "/compare",
});

export default function ComparePage() {
  return <ComparePageClient />;
}
