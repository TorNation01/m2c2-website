import type { Metadata } from "next";
import { headers } from "next/headers";
import { JsonLd } from "@/app/components/seo/JsonLd";
import { PricingPageClient } from "@/app/components/pricing/PricingPageClient";
import { faqPageSchema } from "@/lib/schemas";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "M2C2 Pricing — One-Time Price, No Subscriptions",
  titleAbsolute: true,
  description:
    "M2C2 Pro includes swipe keyboard, multi-dashboard pages, widget customisation & more — Free, Pro ($49), Family ($89), Developer. Hardware from Perth. No subscriptions.",
  path: "/pricing",
});

export default async function PricingPage() {
  const h = await headers();
  const layoutVariant = (h.get("x-m2c2-ab-pricing") as "classic" | "compact") || "classic";

  return (
    <>
      <JsonLd data={faqPageSchema()} />
      <PricingPageClient layoutVariant={layoutVariant} />
    </>
  );
}
