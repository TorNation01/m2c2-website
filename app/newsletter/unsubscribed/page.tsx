import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Unsubscribed",
  description: "You have been removed from the M2C2 newsletter.",
  path: "/newsletter/unsubscribed",
  noIndex: true,
});

type Props = { searchParams: Promise<{ e?: string }> };

export default async function UnsubscribedPage({ searchParams }: Props) {
  const { e } = await searchParams;
  const ok = e === "ok";
  const invalid = e === "invalid";

  return (
    <div className="mx-auto max-w-lg px-4 py-24 text-center">
      <h1 className="font-display text-2xl font-bold text-[var(--color-text)]">Newsletter</h1>
      {ok ? (
        <p className="mt-4 text-[var(--color-text-secondary)]">You&apos;re unsubscribed. You can rejoin anytime from the footer.</p>
      ) : invalid ? (
        <p className="mt-4 text-[var(--color-text-secondary)]">That link was invalid. Contact us if you need help.</p>
      ) : (
        <p className="mt-4 text-[var(--color-text-secondary)]">
          To unsubscribe, use the link in any newsletter email, or contact support.
        </p>
      )}
      <Link href="/" className="mt-8 inline-block text-[var(--color-primary)] hover:underline">
        ← Back home
      </Link>
    </div>
  );
}
