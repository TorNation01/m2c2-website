import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { loadSubscribers } from "@/lib/newsletter-store";
import { aggregateByCode, loadReferralEvents } from "@/lib/referral-store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const jar = await cookies();
  if (jar.get("m2c2_admin")?.value !== "1") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const [events, subscribers] = await Promise.all([loadReferralEvents(), loadSubscribers()]);
  const referrals = aggregateByCode(events);

  return NextResponse.json({
    referrals,
    events: events.slice(-200),
    newsletter: {
      total: subscribers.length,
      active: subscribers.filter((s) => !s.unsubscribed).length,
    },
  });
}
