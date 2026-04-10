import type { Metadata } from "next";
import { FeaturesPageClient } from "@/app/components/features/FeaturesPageClient";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "M2C2 Features — AI Voice, Face Recognition & More",
  titleAbsolute: true,
  description:
    "Hey Piper (Claude), family face profiles, smart home hub, Kids Mode, mobile companion, local privacy, addons, and more — M2C2 by Anakatech.",
  path: "/features",
});

export default function FeaturesPage() {
  return <FeaturesPageClient />;
}
