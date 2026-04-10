import { NextResponse } from "next/server";
import { z } from "zod";
import { appendReferralEvent } from "@/lib/referral-store";

const bodySchema = z.object({
  code: z.string().min(1).max(32).regex(/^[a-zA-Z0-9_-]+$/),
  type: z.enum(["landing", "checkout_started", "purchase"]),
  orderNumber: z.string().optional(),
  paymentIntentId: z.string().optional(),
  amountCents: z.number().int().optional(),
  currency: z.string().optional(),
});

export async function POST(request: Request) {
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
  await appendReferralEvent({
    at: new Date().toISOString(),
    code: parsed.data.code,
    type: parsed.data.type,
    orderNumber: parsed.data.orderNumber,
    paymentIntentId: parsed.data.paymentIntentId,
    amountCents: parsed.data.amountCents,
    currency: parsed.data.currency,
  });
  return NextResponse.json({ ok: true });
}
