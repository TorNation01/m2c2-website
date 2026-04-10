import type { Metadata } from "next";
import { LicensePurchaseClient } from "./LicensePurchaseClient";
import { SITE } from "@/lib/site";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Buy M2C2 software — Pro, Family, Developer",
  description: `Purchase ${SITE.name} Pro, Family, or Developer — one-time or annual. 14-day free trial; instant license key by email via Stripe.`,
  path: "/license/purchase",
});

export default function LicensePurchasePage() {
  return <LicensePurchaseClient />;
}
