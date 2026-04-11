import type { Metadata } from "next";
import { ComparePageClient } from "@/app/components/compare/ComparePageClient";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "M2C2 vs DAKboard vs Echo Show — Full Comparison",
  titleAbsolute: true,
  description:
    "Compare M2C2 (gesture keyboard, small-screen dashboards, widgets) vs DAKboard, MagicMirror², Echo Show & more — pricing, privacy, TCO.",
  path: "/compare",
});

export default function ComparePage() {
  return <ComparePageClient />;
}
