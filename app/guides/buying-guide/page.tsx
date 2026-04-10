import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Smart Mirror Buying Guide",
  description:
    "Free guide: choose a display, Raspberry Pi specs, touch vs non-touch, budget checklist, and what to buy before you build M2C2.",
  path: "/guides/buying-guide",
});

export default function BuyingGuidePage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-primary)]">Free guide</p>
      <h1 className="mt-2 font-display text-3xl font-bold text-[var(--color-text)] sm:text-4xl">
        The Complete Smart Mirror Buying Guide
      </h1>
      <p className="mt-4 text-[var(--color-text-secondary)]">
        Save or print this page (browser Print → Save as PDF). Prefer email? Subscribe in the site footer — we&apos;ll
        send the link again.
      </p>

      <section className="mt-10 space-y-4 text-sm leading-relaxed text-[var(--color-text-secondary)]">
        <h2 className="font-display text-xl font-semibold text-[var(--color-text)]">1. Pick your display</h2>
        <p>
          Most builders use a 24–32&quot; HDMI monitor or TV behind one-way acrylic. Brighter panels read better through
          mirror film. Plan for 1080p minimum; 4K is optional for larger mirrors.
        </p>
        <h2 className="font-display text-xl font-semibold text-[var(--color-text)]">2. Raspberry Pi</h2>
        <p>
          M2C2 targets Raspberry Pi 4 with 4GB+ RAM. More RAM helps if you run camera, Piper, and heavy dashboards
          together. Use an endurance-rated microSD or SSD USB boot for 24/7 use.
        </p>
        <h2 className="font-display text-xl font-semibold text-[var(--color-text)]">3. Touch vs voice-first</h2>
        <p>
          Touch overlays add cost but make control obvious for guests. Voice-first setups stay cleaner visually — {SITE.name}{" "}
          supports both paths.
        </p>
        <h2 className="font-display text-xl font-semibold text-[var(--color-text)]">4. Budget checklist</h2>
        <ul className="list-inside list-disc space-y-2">
          <li>Pi + power + SD (or kit)</li>
          <li>Display + mount</li>
          <li>Mirror glass or film kit</li>
          <li>Optional: USB mic, Pi Camera, PIR, touch frame</li>
          <li>M2C2 Pro licence (one-time) when you&apos;re ready to unlock everything</li>
        </ul>
        <h2 className="font-display text-xl font-semibold text-[var(--color-text)]">5. When to buy an Anakatech kit</h2>
        <p>
          If you want validated thermals, a flashed SD, and Perth-based support, our store kits ship with tested parts.
          DIY is great if you enjoy the puzzle — {SITE.name} runs on both.
        </p>
      </section>

      <div className="mt-12 flex flex-wrap gap-3">
        <Link
          href="/store"
          className="rounded-[var(--radius-button)] bg-[var(--color-primary)] px-5 py-2.5 text-sm font-semibold text-white shadow-[var(--shadow-glow)]"
        >
          Browse kits
        </Link>
        <Link
          href="/license/purchase"
          className="rounded-[var(--radius-button)] border border-[var(--color-border)] px-5 py-2.5 text-sm font-semibold text-[var(--color-text)] hover:border-[var(--color-border-glow)]"
        >
          Buy Pro licence
        </Link>
      </div>
    </article>
  );
}
