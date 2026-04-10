import { Resend } from "resend";
import { NextResponse } from "next/server";
import { z } from "zod";
import { welcomeEmailText } from "@/lib/newsletter-email-templates";
import { upsertSubscriber } from "@/lib/newsletter-store";
import { SITE } from "@/lib/site";

const bodySchema = z.object({
  email: z.string().email(),
  source: z.string().max(64).optional(),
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
    return NextResponse.json({ error: "Invalid email" }, { status: 400 });
  }

  const email = parsed.data.email.trim().toLowerCase();
  const source = parsed.data.source ?? "unknown";

  const { created } = await upsertSubscriber({
    email,
    subscribedAt: new Date().toISOString(),
    source,
    drip: {},
  });

  const key = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM || `${SITE.name} <onboarding@resend.dev>`;

  if (key && created) {
    const resend = new Resend(key);
    const unsubUrl = `${SITE.url}/newsletter/unsubscribed`;
    const footer = `\n\n—\nUnsubscribe: ${unsubUrl}?email=${encodeURIComponent(email)}`;

    await resend.emails.send({
      from,
      to: email,
      subject: `Your Smart Mirror Buying Guide + welcome to ${SITE.name}`,
      text: welcomeEmailText() + footer,
    });
  } else if (!key) {
    console.info("[newsletter] RESEND_API_KEY missing — subscribed", email);
  }

  return NextResponse.json({ ok: true, created });
}
