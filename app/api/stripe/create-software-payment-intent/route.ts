import { NextResponse } from "next/server";
import Stripe from "stripe";
import { z } from "zod";
import { generateOrderNumber } from "@/lib/license";
import { getSoftwareTier } from "@/lib/software-licenses";

const bodySchema = z.object({
  tierId: z.enum(["pro", "family", "developer"]),
  email: z.string().email().optional(),
  referralCode: z.string().min(1).max(32).regex(/^[a-zA-Z0-9_-]+$/).optional(),
});

export async function POST(request: Request) {
  const secret = process.env.STRIPE_SECRET_KEY;
  if (!secret) {
    return NextResponse.json({ error: "Stripe not configured", code: "NO_STRIPE" }, { status: 503 });
  }

  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = bodySchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid body" }, { status: 400 });
  }

  const tier = getSoftwareTier(parsed.data.tierId);
  if (!tier) {
    return NextResponse.json({ error: "Unknown tier" }, { status: 400 });
  }

  const amount = tier.priceAudCents;
  if (amount < 50) {
    return NextResponse.json({ error: "Invalid amount" }, { status: 400 });
  }

  const email = parsed.data.email?.trim();
  const referralCode = parsed.data.referralCode?.trim();
  const stripe = new Stripe(secret);
  const orderNumber = generateOrderNumber();

  const paymentIntent = await stripe.paymentIntents.create({
    amount,
    currency: "aud",
    automatic_payment_methods: { enabled: true },
    receipt_email: email || undefined,
    metadata: {
      order_number: orderNumber,
      customer_email: email || "",
      license_tier: tier.id,
      purchase_type: "software",
      items_json: JSON.stringify([{ kind: "license", id: tier.id, quantity: 1 }]),
      referral_code: referralCode || "",
    },
  });

  return NextResponse.json({
    clientSecret: paymentIntent.client_secret,
    orderNumber,
    amountTotal: amount,
    tierId: tier.id,
    tierName: tier.name,
  });
}
