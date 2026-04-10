import { NextResponse } from "next/server";
import Stripe from "stripe";
import { Resend } from "resend";
import { saveOrder } from "@/lib/orders";
import { appendReferralEvent } from "@/lib/referral-store";
import { generateLicenseKey, generateSoftwareLicenseKey } from "@/lib/license";
import { SITE } from "@/lib/site";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const secret = process.env.STRIPE_SECRET_KEY;
  const whSecret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!secret || !whSecret) {
    return NextResponse.json({ error: "Missing Stripe config" }, { status: 503 });
  }

  const body = await request.text();
  const sig = request.headers.get("stripe-signature");
  if (!sig) {
    return NextResponse.json({ error: "No signature" }, { status: 400 });
  }

  const stripe = new Stripe(secret);
  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(body, sig, whSecret);
  } catch {
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  if (event.type === "payment_intent.succeeded") {
    const pi = event.data.object as Stripe.PaymentIntent;
    const orderNumber = pi.metadata?.order_number ?? "UNKNOWN";
    const tier = pi.metadata?.license_tier;
    const softwareTiers = new Set(["pro", "family", "developer"]);
    const licenseKey =
      tier && softwareTiers.has(tier) ? generateSoftwareLicenseKey(tier) : generateLicenseKey();
    const metaEmail = pi.metadata?.customer_email?.trim();
    const email =
      pi.receipt_email ||
      (metaEmail && metaEmail.length > 0 ? metaEmail : null) ||
      SITE.contactEmail;

    try {
      await stripe.paymentIntents.update(pi.id, {
        metadata: {
          ...pi.metadata,
          license_key: licenseKey,
        },
      });
    } catch (e) {
      console.error("[webhook] PI metadata update failed", e);
    }

    await saveOrder({
      orderNumber,
      paymentIntentId: pi.id,
      email,
      amountReceived: pi.amount_received ?? pi.amount,
      currency: pi.currency,
      licenseKey,
      itemsSummary: pi.metadata?.items_json ?? "[]",
      createdAt: new Date().toISOString(),
    });

    const refCode = pi.metadata?.referral_code?.trim();
    if (refCode) {
      await appendReferralEvent({
        at: new Date().toISOString(),
        code: refCode,
        type: "purchase",
        orderNumber,
        paymentIntentId: pi.id,
        amountCents: pi.amount_received ?? pi.amount,
        currency: pi.currency,
      });
    }

    const resendKey = process.env.RESEND_API_KEY;
    if (resendKey) {
      const resend = new Resend(resendKey);
      const from = process.env.RESEND_FROM || `${SITE.name} Orders <onboarding@resend.dev>`;
      const tierLine =
        tier && softwareTiers.has(tier) ? `License tier: ${String(tier).toUpperCase()}` : null;
      await resend.emails.send({
        from,
        to: email,
        subject: `Order ${orderNumber} confirmed — ${SITE.name}`,
        text: [
          `Thank you for your order.`,
          ``,
          `Order: ${orderNumber}`,
          tierLine,
          `License key: ${licenseKey}`,
          ``,
          `Enter this key in the M2C2 setup wizard: ${SITE.url}/license/activate`,
          ``,
          `Hardware orders: shipping updates follow separately. Software-only: keep this email as your receipt.`,
          ``,
          `— ${SITE.company}`,
        ]
          .filter(Boolean)
          .join("\n"),
      });
    } else {
      console.info("[webhook] RESEND_API_KEY missing — order", orderNumber, licenseKey);
    }
  }

  return NextResponse.json({ received: true });
}
