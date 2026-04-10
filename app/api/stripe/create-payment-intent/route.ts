import { NextResponse } from "next/server";
import Stripe from "stripe";
import { z } from "zod";
import {
  applyPromoCode,
  cartSubtotalCents,
  type CartLine,
  shippingCentsFor,
  type ShippingMethodId,
} from "@/lib/catalog";
import { generateOrderNumber } from "@/lib/license";

const lineSchema = z.object({
  kind: z.enum(["kit", "addon"]),
  id: z.string(),
  quantity: z.number().int().min(1).max(99),
});

const bodySchema = z.object({
  items: z.array(lineSchema).min(1),
  shippingMethod: z.enum(["standard", "express", "wa_standard", "wa_express"]),
  promoCode: z.string().optional(),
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

  const { items, shippingMethod, promoCode, email, referralCode } = parsed.data;
  const { subtotal, error } = cartSubtotalCents(items as CartLine[]);
  if (error) {
    return NextResponse.json({ error }, { status: 400 });
  }

  const { discountCents } = applyPromoCode(promoCode, subtotal);
  const discounted = Math.max(0, subtotal - discountCents);
  const shipping = shippingCentsFor(shippingMethod as ShippingMethodId, discounted);
  const total = discounted + shipping;

  if (total < 100) {
    return NextResponse.json({ error: "Order total too small" }, { status: 400 });
  }

  const stripe = new Stripe(secret);
  const orderNumber = generateOrderNumber();

  const paymentIntent = await stripe.paymentIntents.create({
    amount: total,
    currency: "aud",
    automatic_payment_methods: { enabled: true },
    receipt_email: email,
    metadata: {
      order_number: orderNumber,
      customer_email: email?.trim() || "",
      items_json: JSON.stringify(items),
      subtotal_cents: String(subtotal),
      discount_cents: String(discountCents),
      shipping_cents: String(shipping),
      shipping_method: shippingMethod,
      promo_code: promoCode?.trim() || "",
      referral_code: referralCode?.trim() || "",
    },
  });

  return NextResponse.json({
    clientSecret: paymentIntent.client_secret,
    orderNumber,
    amountTotal: total,
    subtotal,
    discount: discountCents,
    shipping,
  });
}
