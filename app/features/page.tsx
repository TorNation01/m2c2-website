import type { Metadata } from "next";
import { FeaturesPageClient } from "@/app/components/features/FeaturesPageClient";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "M2C2 Features — AI Voice, Face Recognition & More",
  titleAbsolute: true,
  description:
    "Gesture swipe keyboard, multi-dashboard pages, widget customisation, tap-to-expand, Hey Piper, face profiles, smart home hub — smart mirror & Raspberry Pi display software by Anakatech.",
  path: "/features",
});

export default function FeaturesPage() {
  return <FeaturesPageClient />;
}
