import { Resend } from "resend";
import { NextResponse } from "next/server";
import { z } from "zod";
import { SITE } from "@/lib/site";

const bodySchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  subject: z.enum(["Support", "Sales", "Wholesale", "Developer", "Other"]),
  message: z.string().min(10),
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
    return NextResponse.json({ error: "Invalid form data" }, { status: 400 });
  }

  const { name, email, subject, message } = parsed.data;
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_INBOX_EMAIL || SITE.supportEmail;

  if (!apiKey) {
    console.info("[contact] RESEND_API_KEY not set — would send:", { name, email, subject, message });
    return NextResponse.json({ ok: true, dev: true });
  }

  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send({
    from: process.env.RESEND_FROM || "M2C2 Website <onboarding@resend.dev>",
    to: [to],
    replyTo: email,
    subject: `M2C2 contact — ${subject}: ${name}`,
    text: [
      `Subject: ${subject}`,
      `Name: ${name}`,
      `Email: ${email}`,
      "",
      message,
      "",
      `— Sent from ${SITE.url} contact form`,
    ].join("\n"),
  });

  if (error) {
    console.error("[contact] Resend error", error);
    return NextResponse.json({ error: "Failed to send email" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
