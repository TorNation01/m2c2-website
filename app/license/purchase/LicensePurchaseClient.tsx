"use client";

import { PaymentElement, useElements, useStripe } from "@stripe/react-stripe-js";
import { usePlausible } from "next-plausible";
import { useCallback, useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import Link from "next/link";
import { Button } from "@/app/components/ui/Button";
import { Card } from "@/app/components/ui/Card";
import { StripeElementsWrapper } from "@/app/components/store/StripeElementsWrapper";
import { getReferralCodeFromCookie } from "@/lib/client-referral";
import { formatTierPriceLabel, SOFTWARE_TIERS, type SoftwareTierId } from "@/lib/software-licenses";
import { SITE } from "@/lib/site";

function isValidEmail(v: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());
}

function PaymentSection({
  email,
  tierName,
  orderNumber,
  amountLabel,
}: {
  email: string;
  tierName: string;
  orderNumber: string;
  amountLabel: string;
}) {
  const stripe = useStripe();
  const elements = useElements();
  const [paying, setPaying] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!stripe || !elements) return;
    setPaying(true);
    try {
      const { error } = await stripe.confirmPayment({
        elements,
        confirmParams: {
          return_url: `${window.location.origin}/order-success`,
          receipt_email: email.trim(),
          payment_method_data: {
            billing_details: { email: email.trim() },
          },
        },
      });
      if (error) {
        toast.error(error.message ?? "Payment failed");
      }
    } finally {
      setPaying(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <PaymentElement />
      <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-4 text-sm text-[var(--color-text-secondary)]">
        <p className="font-medium text-[var(--color-text)]">Order {orderNumber}</p>
        <p className="mt-1">
          Software license — {tierName}. Total: {amountLabel}
        </p>
        <p className="mt-2 text-xs text-[var(--color-text-muted)]">
          After payment succeeds, your license key is emailed instantly to {email.trim()}.
        </p>
      </div>
      <Button type="submit" variant="primary" className="w-full py-3.5 text-base" disabled={!stripe || paying}>
        {paying ? "Processing…" : "Pay now"}
      </Button>
    </form>
  );
}

export function LicensePurchaseClient() {
  const plausible = usePlausible();
  const licTracked = useRef(false);
  const [tierId, setTierId] = useState<SoftwareTierId>("pro");
  const [email, setEmail] = useState("");
  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [orderNumber, setOrderNumber] = useState("");
  const [amountTotal, setAmountTotal] = useState(0);
  const [loading, setLoading] = useState(false);

  const tier = SOFTWARE_TIERS.find((t) => t.id === tierId)!;
  const amountLabel = formatTierPriceLabel(tier);

  const refreshIntent = useCallback(async () => {
    if (!isValidEmail(email)) {
      setClientSecret(null);
      return;
    }
    setLoading(true);
    try {
      const referralCode = getReferralCodeFromCookie();
      const res = await fetch("/api/stripe/create-software-payment-intent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tierId, email: email.trim(), referralCode: referralCode || undefined }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        toast.error(data.error || "Could not start checkout");
        setClientSecret(null);
        return;
      }
      setClientSecret(data.clientSecret);
      setOrderNumber(data.orderNumber);
      setAmountTotal(data.amountTotal ?? 0);
    } catch {
      toast.error("Network error");
      setClientSecret(null);
    } finally {
      setLoading(false);
    }
  }, [tierId, email]);

  useEffect(() => {
    const t = setTimeout(() => {
      void refreshIntent();
    }, 400);
    return () => clearTimeout(t);
  }, [refreshIntent]);

  useEffect(() => {
    if (!clientSecret || !isValidEmail(email) || licTracked.current) return;
    licTracked.current = true;
    plausible("Checkout Started", { props: { flow: "software_license", tier: tierId } });
    const ref = getReferralCodeFromCookie();
    if (ref) {
      void fetch("/api/referral/track", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: ref, type: "checkout_started" }),
      });
    }
  }, [clientSecret, email, plausible, tierId]);

  const displayTotal =
    amountTotal > 0
      ? (amountTotal / 100).toLocaleString("en-AU", { style: "currency", currency: "AUD" })
      : amountLabel;

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-primary)]">
        Software only
      </p>
      <h1 className="mt-3 text-center font-display text-3xl font-bold text-[var(--color-text)] sm:text-4xl">
        Buy a license
      </h1>
      <p className="mx-auto mt-4 max-w-2xl rounded-[var(--radius-card)] border border-[var(--color-success)]/30 bg-[var(--color-success)]/10 px-4 py-3 text-center text-sm text-[var(--color-text-secondary)]">
        <strong className="text-[var(--color-success)]">Start free trial</strong> — no credit card needed. Every install
        includes a 14-day Pro trial; buy a license anytime to keep Pro features.
      </p>
      <p className="mx-auto mt-3 max-w-2xl text-center text-[var(--color-text-secondary)]">
        No hardware in this checkout — you&apos;ll get a license key by email as soon as payment completes. Pair with
        your own Pi or grab a{" "}
        <Link href="/store" className="text-[var(--color-primary)] hover:underline">
          kit from the store
        </Link>
        .
      </p>

      <div className="mt-10 grid gap-8 lg:grid-cols-5">
        <div className="space-y-4 lg:col-span-2">
          <h2 className="font-display text-lg font-bold text-[var(--color-text)]">1. Choose tier</h2>
          <div className="space-y-3">
            {SOFTWARE_TIERS.map((t) => {
              const selected = t.id === tierId;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTierId(t.id)}
                  className={`w-full rounded-[var(--radius-card)] border p-4 text-left transition-colors ${
                    selected
                      ? "border-[var(--color-primary)] bg-[rgba(59,130,246,0.1)] ring-1 ring-[var(--color-primary)]/40"
                      : "border-[var(--color-border)] bg-[var(--color-surface)] hover:border-[var(--color-border-glow)]"
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-display font-bold text-[var(--color-text)]">{t.shortLabel}</span>
                    <span className="text-sm font-semibold text-[var(--color-primary)]">{formatTierPriceLabel(t)}</span>
                  </div>
                  <p className="mt-1 text-xs text-[var(--color-text-muted)]">{t.description}</p>
                  <ul className="mt-2 space-y-0.5 text-xs text-[var(--color-text-secondary)]">
                    {t.highlights.map((h) => (
                      <li key={h}>· {h}</li>
                    ))}
                  </ul>
                </button>
              );
            })}
          </div>
          <p className="text-xs text-[var(--color-text-muted)]">
            Developer tier renews annually. You&apos;ll receive renewal instructions before expiry.
          </p>
        </div>

        <Card className="p-6 lg:col-span-3">
          <h2 className="font-display text-lg font-bold text-[var(--color-text)]">2. Email &amp; pay</h2>
          <p className="mt-2 text-sm text-[var(--color-text-muted)]">
            We send your license key to this address immediately after Stripe confirms payment.
          </p>
          <div className="mt-6">
            <label htmlFor="lic-email" className="text-sm font-medium text-[var(--color-text)]">
              Email
            </label>
            <input
              id="lic-email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="mt-1.5 w-full rounded-[var(--radius-button)] border border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-2.5 text-sm text-[var(--color-text)] outline-none focus:border-[var(--color-border-glow)] focus:ring-2 focus:ring-[var(--color-primary)]/30"
            />
          </div>

          <div className="mt-8">
            <h3 className="text-sm font-semibold text-[var(--color-text)]">Payment</h3>
            {loading || !clientSecret ? (
              <p className="mt-4 text-sm text-[var(--color-text-muted)]">
                {!isValidEmail(email)
                  ? "Enter a valid email to load secure checkout."
                  : "Preparing secure checkout…"}
              </p>
            ) : (
              <div className="mt-4">
                <StripeElementsWrapper clientSecret={clientSecret}>
                  <PaymentSection
                    email={email}
                    tierName={tier.name}
                    orderNumber={orderNumber}
                    amountLabel={displayTotal}
                  />
                </StripeElementsWrapper>
              </div>
            )}
          </div>

          <p className="mt-8 border-t border-[var(--color-border)] pt-6 text-xs text-[var(--color-text-muted)]">
            Secured by Stripe. We never see your full card number. See our{" "}
            <Link href="/privacy" className="text-[var(--color-primary)] hover:underline">
              Privacy Policy
            </Link>{" "}
            and{" "}
            <Link href="/terms" className="text-[var(--color-primary)] hover:underline">
              Terms
            </Link>
            . Questions?{" "}
            <a href={`mailto:${SITE.supportEmail}`} className="text-[var(--color-primary)] hover:underline">
              {SITE.supportEmail}
            </a>
          </p>
        </Card>
      </div>

      <p className="mt-12 text-center text-sm text-[var(--color-text-muted)]">
        Already paid?{" "}
        <Link href="/license/activate" className="text-[var(--color-primary)] hover:underline">
          Activate your license
        </Link>{" "}
        ·{" "}
        <Link href="/pricing" className="text-[var(--color-primary)] hover:underline">
          Compare tiers
        </Link>
      </p>
    </div>
  );
}
