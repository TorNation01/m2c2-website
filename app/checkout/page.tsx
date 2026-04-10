import type { Metadata } from "next";
import { Suspense } from "react";
import { CheckoutClient } from "./CheckoutClient";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Checkout",
  description: "Complete your M2C2 hardware purchase with Stripe — secure payment, Perth shipping.",
  path: "/checkout",
  noIndex: true,
});

function Fallback() {
  return (
    <div className="mx-auto max-w-lg px-4 py-24 text-center text-[var(--color-text-muted)]">
      Loading checkout…
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense fallback={<Fallback />}>
      <CheckoutClient />
    </Suspense>
  );
}
