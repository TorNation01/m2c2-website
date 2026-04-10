import { Resend } from "resend";
import {
  day14EmailText,
  day3EmailText,
  day7EmailText,
} from "@/lib/newsletter-email-templates";
import { SITE } from "@/lib/site";

export async function sendDripEmail(
  to: string,
  step: "day3" | "day7" | "day14"
): Promise<{ ok: boolean; error?: string }> {
  const key = process.env.RESEND_API_KEY;
  if (!key) return { ok: false, error: "no_resend" };
  const resend = new Resend(key);
  const from = process.env.RESEND_FROM || `${SITE.name} <onboarding@resend.dev>`;
  const unsubUrl = `${SITE.url}/newsletter/unsubscribed`;
  const footer = `\n\n—\nUnsubscribe: ${unsubUrl}?email=${encodeURIComponent(to)}`;

  const map = {
    day3: { subject: `${SITE.name}: set up in 15 minutes`, body: day3EmailText() },
    day7: { subject: `${SITE.name}: Hey Piper spotlight`, body: day7EmailText() },
    day14: { subject: `${SITE.name}: about your trial`, body: day14EmailText() },
  } as const;

  const { subject, body } = map[step];
  const { error } = await resend.emails.send({
    from,
    to,
    subject,
    text: body + footer,
  });
  if (error) return { ok: false, error: String(error) };
  return { ok: true };
}
