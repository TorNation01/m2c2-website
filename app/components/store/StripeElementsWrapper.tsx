"use client";

import { Elements } from "@stripe/react-stripe-js";
import { loadStripe, type StripeElementsOptions } from "@stripe/stripe-js";
import { useMemo } from "react";

const pk = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY ?? "";

export function StripeElementsWrapper({
  clientSecret,
  children,
}: {
  clientSecret: string;
  children: React.ReactNode;
}) {
  const stripePromise = useMemo(() => (pk ? loadStripe(pk) : null), []);

  const options: StripeElementsOptions = useMemo(
    () => ({
      clientSecret,
      appearance: {
        theme: "night",
        variables: {
          colorPrimary: "#3b82f6",
          colorBackground: "#05050f",
          colorText: "#f8fafc",
          colorDanger: "#ef4444",
          fontFamily: "Plus Jakarta Sans, system-ui, sans-serif",
          borderRadius: "10px",
        },
      },
    }),
    [clientSecret]
  );

  if (!pk || !stripePromise) {
    return (
      <p className="rounded-lg border border-amber-500/30 bg-amber-500/10 p-4 text-sm text-amber-200">
        Set <code className="rounded bg-black/30 px-1">NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY</code> to enable card
        payments.
      </p>
    );
  }

  return (
    <Elements stripe={stripePromise} options={options}>
      {children}
    </Elements>
  );
}
