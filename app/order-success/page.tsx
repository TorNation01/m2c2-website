import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import Stripe from "stripe";
import { CtaLink } from "@/app/components/ui/Button";
import { Card } from "@/app/components/ui/Card";
import { getOrderByPaymentIntent } from "@/lib/orders";
import { SITE } from "@/lib/site";
import { OrderSuccessTracker } from "./OrderSuccessTracker";

export const metadata: Metadata = {
  title: "Order confirmed",
  description: "Thank you for your M2C2 order.",
};

type Props = {
  searchParams: Promise<{ payment_intent?: string; session_id?: string }>;
};

export default async function OrderSuccessPage({ searchParams }: Props) {
  const { payment_intent: paymentIntentId, session_id: sessionId } = await searchParams;
  const secret = process.env.STRIPE_SECRET_KEY;

  let email: string | null = null;
  let licenseKey: string | null = null;
  let orderNumber: string | null = null;

  if (paymentIntentId && secret) {
    try {
      const stripe = new Stripe(secret);
      const pi = await stripe.paymentIntents.retrieve(paymentIntentId);
      if (pi.status === "succeeded") {
        licenseKey = pi.metadata?.license_key ?? null;
        orderNumber = pi.metadata?.order_number ?? null;
        email =
          pi.receipt_email ||
          (pi.metadata?.customer_email?.trim() ? pi.metadata.customer_email.trim() : null);
      }
    } catch {
      /* ignore */
    }
  }

  if (!licenseKey && paymentIntentId) {
    const stored = await getOrderByPaymentIntent(paymentIntentId);
    if (stored) {
      licenseKey = stored.licenseKey;
      orderNumber = stored.orderNumber;
      email = email || stored.email;
    }
  }

  if (sessionId && secret && !email) {
    try {
      const stripe = new Stripe(secret);
      const session = await stripe.checkout.sessions.retrieve(sessionId);
      email = session.customer_details?.email ?? session.customer_email ?? null;
    } catch {
      /* ignore */
    }
  }

  return (
    <div className="mx-auto max-w-lg px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <Suspense fallback={null}>
        <OrderSuccessTracker />
      </Suspense>
      <h1 className="font-display text-3xl font-bold text-[var(--color-text)]">Thank you</h1>
      <p className="mt-2 text-[var(--color-text-secondary)]">
        Your payment was received. Confirmation and license details are sent to your email.
      </p>
      <Card className="mt-8 space-y-4 p-6">
        {orderNumber ? (
          <p className="text-sm text-[var(--color-text-muted)]">
            Order number:{" "}
            <code className="rounded bg-white/5 px-2 py-0.5 font-mono text-[var(--color-text)]">{orderNumber}</code>
          </p>
        ) : null}
        {paymentIntentId ? (
          <p className="text-xs text-[var(--color-text-muted)]">
            Payment ref: <span className="font-mono text-[10px]">{paymentIntentId}</span>
          </p>
        ) : null}
        {licenseKey ? (
          <div className="rounded-lg border border-[var(--color-border-glow)] bg-[var(--color-surface)] p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
              License key
            </p>
            <p className="mt-2 font-mono text-lg font-bold text-[var(--color-primary)]">{licenseKey}</p>
            <p className="mt-2 text-xs text-[var(--color-text-secondary)]">
              Enter this in the M2C2 setup wizard to unlock Pro features.
            </p>
          </div>
        ) : (
          <p className="text-sm text-[var(--color-text-muted)]">
            We&apos;re finalising your license — if you don&apos;t see a key above yet, check your inbox in a few
            minutes or contact {SITE.supportEmail}.
          </p>
        )}
        {email ? (
          <p className="text-sm text-[var(--color-text-secondary)]">
            Sent to <span className="text-[var(--color-text)]">{email}</span>
          </p>
        ) : null}
        <p className="text-sm text-[var(--color-text-muted)]">
          <span className="font-medium text-[var(--color-text)]">Estimated shipping:</span> 2–5 business days from
          Perth (hardware orders). Software-only items are instant by email.
        </p>
        <p className="text-sm text-[var(--color-text-muted)]">
          Need help?{" "}
          <a href={`mailto:${SITE.supportEmail}`} className="text-[var(--color-primary)] hover:underline">
            {SITE.supportEmail}
          </a>
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <CtaLink href="/license/activate" className="flex-1 justify-center">
            Activate license
          </CtaLink>
          <Link
            href="/store"
            className="inline-flex flex-1 items-center justify-center rounded-[var(--radius-button)] border border-[var(--color-border)] px-5 py-2.5 text-sm font-semibold text-[var(--color-text)] hover:border-[var(--color-border-glow)]"
          >
            Back to store
          </Link>
        </div>
      </Card>
    </div>
  );
}
