import { NextResponse } from "next/server";
import { z } from "zod";
import { setUnsubscribed } from "@/lib/newsletter-store";

const querySchema = z.object({
  email: z.string().email(),
});

export async function GET(request: Request) {
  const url = new URL(request.url);
  const email = url.searchParams.get("email");
  const parsed = querySchema.safeParse({ email });
  if (!parsed.success) {
    return NextResponse.redirect(new URL("/newsletter/unsubscribed?e=invalid", request.url));
  }
  await setUnsubscribed(parsed.data.email);
  return NextResponse.redirect(new URL("/newsletter/unsubscribed?e=ok", request.url));
}

export async function POST(request: Request) {
  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }
  const parsed = z.object({ email: z.string().email() }).safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid email" }, { status: 400 });
  }
  const ok = await setUnsubscribed(parsed.data.email.trim().toLowerCase());
  return NextResponse.json({ ok });
}
