import { NextResponse } from "next/server";
import { sendDripEmail } from "@/lib/newsletter-drip-send";
import { loadSubscribers, markDripSent } from "@/lib/newsletter-store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function daysBetween(a: Date, b: Date): number {
  return (b.getTime() - a.getTime()) / (1000 * 60 * 60 * 24);
}

export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  const auth = request.headers.get("authorization");
  if (!secret || auth !== `Bearer ${secret}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const list = await loadSubscribers();
  const now = new Date();
  let sent = 0;

  for (const sub of list) {
    if (sub.unsubscribed) continue;
    const t0 = new Date(sub.subscribedAt);
    const d = daysBetween(t0, now);
    const drip = sub.drip ?? {};

    if (d >= 3 && !drip.day3) {
      const r = await sendDripEmail(sub.email, "day3");
      if (r.ok) {
        await markDripSent(sub.email, "day3");
        sent++;
      }
    }
    if (d >= 7 && !drip.day7) {
      const r = await sendDripEmail(sub.email, "day7");
      if (r.ok) {
        await markDripSent(sub.email, "day7");
        sent++;
      }
    }
    if (d >= 14 && !drip.day14) {
      const r = await sendDripEmail(sub.email, "day14");
      if (r.ok) {
        await markDripSent(sub.email, "day14");
        sent++;
      }
    }
  }

  return NextResponse.json({ ok: true, processed: list.length, sent });
}
