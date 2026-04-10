"use client";

import Link from "next/link";
import { PaymentElement, useElements, useStripe } from "@stripe/react-stripe-js";
import { useCallback, useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import { Button } from "@/app/components/ui/Button";
import { Card } from "@/app/components/ui/Card";
import { StripeElementsWrapper } from "@/app/components/store/StripeElementsWrapper";
import {
  applyPromoCode,
  cartSubtotalCents,
  formatAud,
  getAddon,
  getKit,
  shippingCentsFor,
  type ShippingMethodId,
} from "@/lib/catalog";
import { getReferralCodeFromCookie } from "@/lib/client-referral";
import { useCartStore } from "@/stores/cart-store";
import { usePlausible } from "next-plausible";

function CheckoutFormInner({
  orderNumber,
  email,
  setEmail,
  amountTotal,
}: {
  orderNumber: string;
  email: string;
  setEmail: (v: string) => void;
  amountTotal: number;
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
          receipt_email: email || undefined,
          payment_method_data: {
            billing_details: { email: email || undefined },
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
      <div>
        <label htmlFor="co-email" className="text-sm font-medium text-[var(--color-text)]">
          Email for receipt &amp; license
        </label>
        <input
          id="co-email"
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="mt-1.5 w-full rounded-[var(--radius-button)] border border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-2.5 text-sm text-[var(--color-text)]"
        />
      </div>
      <PaymentElement />
      <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-4 text-sm text-[var(--color-text-secondary)]">
        <p className="font-medium text-[var(--color-text)]">Order {orderNumber}</p>
        <p className="mt-1">Total due: {formatAud(amountTotal)}</p>
      </div>
      <Button type="submit" variant="primary" className="w-full py-3.5 text-base" disabled={!stripe || paying}>
        {paying ? "Processing…" : "Place order"}
      </Button>
    </form>
  );
}

export function CheckoutClient() {
  const plausible = usePlausible();
  const lines = useCartStore((s) => s.lines);
  const promoCode = useCartStore((s) => s.promoCode);
  const [shippingMethod, setShippingMethod] = useState<ShippingMethodId>("standard");
  const [email, setEmail] = useState("");
  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [orderNumber, setOrderNumber] = useState<string>("");
  const [amountTotal, setAmountTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const checkoutTracked = useRef(false);

  const refreshIntent = useCallback(async () => {
    if (lines.length === 0) {
      setClientSecret(null);
      return;
    }
    setLoading(true);
    try {
      const referralCode = getReferralCodeFromCookie();
      const res = await fetch("/api/stripe/create-payment-intent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: lines,
          shippingMethod,
          promoCode: promoCode.trim() || undefined,
          email: email.trim() || undefined,
          referralCode: referralCode || undefined,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        toast.error(data.error || "Could not start checkout");
        setClientSecret(null);
        return;
      }
      setClientSecret(data.clientSecret);
      setOrderNumber(data.orderNumber);
      setAmountTotal(data.amountTotal);
    } catch {
      toast.error("Network error");
      setClientSecret(null);
    } finally {
      setLoading(false);
    }
  }, [lines, shippingMethod, promoCode, email]);

  useEffect(() => {
    const t = setTimeout(() => {
      void refreshIntent();
    }, 400);
    return () => clearTimeout(t);
  }, [refreshIntent]);

  useEffect(() => {
    if (!clientSecret || lines.length === 0 || checkoutTracked.current) return;
    checkoutTracked.current = true;
    plausible("Checkout Started", { props: { lines: lines.length } });
    const ref = getReferralCodeFromCookie();
    if (ref) {
      void fetch("/api/referral/track", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: ref, type: "checkout_started" }),
      });
    }
  }, [clientSecret, lines.length, plausible]);

  const { subtotal } = cartSubtotalCents(lines);
  const { discountCents } = applyPromoCode(promoCode, subtotal);
  const afterDisc = Math.max(0, subtotal - discountCents);
  const ship = shippingCentsFor(shippingMethod, afterDisc);

  if (lines.length === 0) {
    return (
      <div className="mx-auto max-w-lg px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <h1 className="font-display text-3xl font-bold text-[var(--color-text)]">Checkout</h1>
        <p className="mt-2 text-[var(--color-text-secondary)]">Your cart is empty.</p>
        <Link href="/store" className="mt-6 inline-block text-[var(--color-primary)] hover:underline">
          Browse the store →
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <h1 className="font-display text-3xl font-bold text-[var(--color-text)]">Checkout</h1>
      <p className="mt-2 text-sm text-[var(--color-text-muted)]">
        Secure payment with Stripe. Prices validated server-side.
      </p>

      <div className="mt-10 grid gap-10 lg:grid-cols-5">
        <div className="lg:col-span-2 space-y-6">
          <Card className="p-6">
            <h2 className="font-display text-lg font-bold text-[var(--color-text)]">Order summary</h2>
            <ul className="mt-4 space-y-3 text-sm">
              {lines.map((line, i) => {
                const name =
                  line.kind === "kit" ? getKit(line.id)?.name : getAddon(line.id)?.name;
                const unit =
                  line.kind === "kit"
                    ? getKit(line.id)?.priceAudCents
                    : getAddon(line.id)?.priceAudCents;
                return (
                  <li key={i} className="flex justify-between gap-2 text-[var(--color-text-secondary)]">
                    <span>
                      {name} × {line.quantity}
                    </span>
                    <span>{formatAud((unit ?? 0) * line.quantity)}</span>
                  </li>
                );
              })}
            </ul>
            <div className="mt-4 space-y-1 border-t border-[var(--color-border)] pt-4 text-sm">
              <div className="flex justify-between text-[var(--color-text-secondary)]">
                <span>Subtotal</span>
                <span>{formatAud(subtotal)}</span>
              </div>
              {discountCents > 0 ? (
                <div className="flex justify-between text-[var(--color-success)]">
                  <span>Discount</span>
                  <span>−{formatAud(discountCents)}</span>
                </div>
              ) : null}
              <div className="flex justify-between text-[var(--color-text-secondary)]">
                <span>Shipping</span>
                <span>{afterDisc >= 50000 ? "FREE" : formatAud(ship)}</span>
              </div>
              <div className="flex justify-between font-semibold text-[var(--color-text)]">
                <span>Total</span>
                <span>{formatAud(afterDisc + ship)}</span>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <h2 className="font-display text-lg font-bold text-[var(--color-text)]">Shipping method</h2>
            <div className="mt-4 space-y-2 text-sm">
              {(
                [
                  ["standard", "Standard (5–7 days)", 1295],
                  ["express", "Express (2–3 days)", 1995],
                  ["wa_standard", "WA Standard", 895],
                  ["wa_express", "WA Express", 1495],
                ] as const
              ).map(([id, label, cents]) => (
                <label
                  key={id}
                  className={`flex cursor-pointer items-center justify-between rounded-lg border px-3 py-2 ${
                    shippingMethod === id
                      ? "border-[var(--color-primary)] bg-[var(--color-primary)]/10"
                      : "border-[var(--color-border)]"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="ship"
                      checked={shippingMethod === id}
                      onChange={() => setShippingMethod(id)}
                    />
                    {label}
                  </span>
                  <span className="text-[var(--color-text-muted)]">
                    {afterDisc >= 50000 ? "FREE" : formatAud(cents)}
                  </span>
                </label>
              ))}
            </div>
            <p className="mt-3 text-xs text-[var(--color-text-muted)]">
              Free shipping on orders over $500. Select WA rates only for Western Australia delivery.
            </p>
          </Card>
        </div>

        <Card className="p-6 lg:col-span-3">
          <h2 className="font-display text-lg font-bold text-[var(--color-text)]">Payment</h2>
          {loading || !clientSecret ? (
            <p className="mt-6 text-sm text-[var(--color-text-muted)]">Preparing secure checkout…</p>
          ) : (
            <div className="mt-6">
              <StripeElementsWrapper clientSecret={clientSecret}>
                <CheckoutFormInner
                  orderNumber={orderNumber}
                  email={email}
                  setEmail={setEmail}
                  amountTotal={amountTotal}
                />
              </StripeElementsWrapper>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
