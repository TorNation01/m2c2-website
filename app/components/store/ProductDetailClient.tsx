"use client";

import useEmblaCarousel from "embla-carousel-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { Button } from "@/app/components/ui/Button";
import type { StoreKit } from "@/lib/catalog";
import { ADDONS, formatAud } from "@/lib/catalog";
import { SITE } from "@/lib/site";
import { useCartStore } from "@/stores/cart-store";

const tabs = ["Overview", "What's Included", "Technical Specs", "Setup Guide", "Reviews"] as const;

const sampleReviews = [
  { name: "Chris P.", place: "Perth", text: "Kit arrived in three days. Everything booted first try.", stars: 5 },
  { name: "Emma L.", place: "Adelaide", text: "Worth it for the pre-flashed SD alone.", stars: 5 },
  { name: "Ryan K.", place: "Gold Coast", text: "Support answered my HDMI question same day.", stars: 5 },
];

export function ProductDetailClient({ kit }: { kit: StoreKit }) {
  const router = useRouter();
  const [emblaRef] = useEmblaCarousel({ loop: true });
  const [tab, setTab] = useState<(typeof tabs)[number]>("Overview");
  const addKit = useCartStore((s) => s.addKit);
  const addAddon = useCartStore((s) => s.addAddon);
  const setOpen = useCartStore((s) => s.setOpen);
  const [addonQty, setAddonQty] = useState<Record<string, number>>({});

  const recommended = ADDONS.filter((a) => kit.recommendedAddonIds.includes(a.id));

  function addToCart() {
    addKit(kit.slug, 1);
    recommended.forEach((a) => {
      const q = addonQty[a.id] ?? 0;
      if (q > 0) addAddon(a.id, q);
    });
    setOpen(true);
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <Link
        href="/store"
        className="text-sm font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-primary)]"
      >
        ← Back to store
      </Link>

      <div className="mt-8 grid gap-12 lg:grid-cols-5 lg:gap-16">
        <div className="lg:col-span-3">
          <div className="overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-border-glow)] shadow-[var(--shadow-glow)]" ref={emblaRef}>
            <div className="flex">
              {kit.galleryThemes.map((theme, i) => (
                <div key={i} className="min-w-0 flex-[0_0_100%]">
                  <div className={`aspect-[4/3] bg-gradient-to-br ${theme} flex items-end justify-center p-8`}>
                    <span className="rounded-full bg-black/40 px-3 py-1 text-xs text-white/80">Gallery {i + 1}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <p className="mt-3 text-center text-xs text-[var(--color-text-muted)]">Swipe for more angles · photography placeholder</p>

          <div className="mt-8 rounded-[var(--radius-card)] border border-dashed border-[var(--color-border)] bg-[var(--color-surface)] p-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
              What&apos;s in the box
            </p>
            <div className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-4">
              {kit.includes.slice(0, 8).map((item, i) => (
                <div
                  key={i}
                  className="aspect-square rounded-lg border border-white/10 bg-gradient-to-br from-white/10 to-transparent p-2 text-[10px] leading-tight text-white/70"
                >
                  {item.split(" ").slice(0, 3).join(" ")}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-2">
          {kit.badge ? (
            <span className="inline-block rounded-full border border-[var(--color-border-glow)] bg-[var(--color-primary)]/15 px-3 py-1 text-xs font-bold text-[var(--color-primary)]">
              {kit.badge}
            </span>
          ) : null}
          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-[var(--color-text)] sm:text-4xl">
            {kit.name}
          </h1>
          <p className="mt-2 text-lg text-[var(--color-text-secondary)]">{kit.tagline}</p>

          <div className="mt-4 flex items-center gap-2">
            <div className="flex text-amber-400">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className={`h-4 w-4 ${i < Math.floor(kit.rating) ? "fill-current" : "fill-none"}`} />
              ))}
            </div>
            <span className="text-sm text-[var(--color-text-muted)]">
              {kit.rating} ({kit.reviewCount} reviews)
            </span>
          </div>

          <p className="mt-6 font-display text-4xl font-bold text-[var(--color-text)]">{formatAud(kit.priceAudCents)}</p>

          <div className="mt-4 space-y-2 rounded-[var(--radius-card)] border border-amber-500/35 bg-amber-500/10 p-3 text-xs text-amber-100/90">
            <p>
              <span aria-hidden>🔥</span> Launch pricing on Pro software — <strong>$49</strong>{" "}
              <span className="text-amber-200/70">(normally $79)</span>. Limited-time campaign — honest end date posted
              on the pricing page.
            </p>
            <p className="text-[var(--color-text-secondary)]">
              <span aria-hidden>📦</span> Ships in <strong>2–3 business days</strong> from Perth (kits in stock).
            </p>
          </div>

          <ul className="mt-6 space-y-2 text-sm text-[var(--color-text-secondary)]">
            {kit.includes.map((line) => (
              <li key={line} className="flex gap-2">
                <span className="text-[var(--color-success)]">✓</span>
                {line}
              </li>
            ))}
          </ul>

          {kit.notIncluded.length > 0 ? (
            <div className="mt-6 rounded-xl border border-amber-500/25 bg-amber-500/5 p-4">
              <p className="text-xs font-semibold uppercase text-amber-200/90">Not included</p>
              <ul className="mt-2 list-inside list-disc text-sm text-[var(--color-text-secondary)]">
                {kit.notIncluded.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
          ) : null}

          {kit.alsoNeed.length > 0 ? (
            <div className="mt-4">
              <p className="text-sm font-semibold text-[var(--color-text)]">What you also need</p>
              <ul className="mt-2 space-y-1 text-sm text-[var(--color-text-muted)]">
                {kit.alsoNeed.map((x) => (
                  <li key={x}>· {x}</li>
                ))}
              </ul>
            </div>
          ) : null}

          <Button
            type="button"
            variant="primary"
            onClick={addToCart}
            className="mt-8 w-full py-4 text-base shadow-[0_0_40px_rgba(59,130,246,0.45)]"
          >
            Add to cart
          </Button>
          <button
            type="button"
            onClick={() => router.push("/checkout")}
            className="mt-3 w-full text-center text-sm font-semibold text-[var(--color-primary)] hover:underline"
          >
            Go straight to checkout
          </button>

          {recommended.length > 0 ? (
            <div className="mt-8 border-t border-[var(--color-border)] pt-6">
              <p className="text-sm font-semibold text-[var(--color-text)]">Popular add-ons</p>
              <ul className="mt-3 space-y-3">
                {recommended.map((a) => (
                  <li key={a.id} className="flex flex-wrap items-center justify-between gap-2 text-sm">
                    <span className="text-[var(--color-text-secondary)]">{a.name}</span>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-[var(--color-text)]">{formatAud(a.priceAudCents)}</span>
                      <input
                        type="number"
                        min={0}
                        max={9}
                        value={addonQty[a.id] ?? 0}
                        onChange={(e) =>
                          setAddonQty((s) => ({ ...s, [a.id]: Math.max(0, Math.min(9, Number(e.target.value))) }))
                        }
                        className="w-14 rounded border border-[var(--color-border)] bg-[var(--color-bg)] px-2 py-1 text-center text-xs"
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          <div className="mt-8 flex flex-wrap gap-3 border-t border-[var(--color-border)] pt-6 text-xs text-[var(--color-text-muted)]">
            <span>🇦🇺 Ships from Perth WA</span>
            <span>📦 Usually ships in 2–3 days</span>
            <span>🔄 30-day returns</span>
            <span>🛡️ 12-month warranty</span>
          </div>
          <p className="mt-4 text-sm text-[var(--color-text-secondary)]">
            Questions?{" "}
            <Link href="/contact" className="text-[var(--color-primary)] hover:underline">
              Email {SITE.supportEmail}
            </Link>
          </p>
        </div>
      </div>

      <div className="mt-16 border-t border-[var(--color-border)] pt-10">
        <div className="flex flex-wrap gap-2 border-b border-[var(--color-border)] pb-2">
          {tabs.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTab(t)}
              className={`rounded-t-lg px-4 py-2 text-sm font-semibold transition-colors ${
                tab === t
                  ? "bg-[var(--color-surface)] text-[var(--color-primary)]"
                  : "text-[var(--color-text-muted)] hover:text-[var(--color-text)]"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
        <motion.div
          key={tab}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-6 min-h-[200px] text-sm leading-relaxed text-[var(--color-text-secondary)]"
        >
          {tab === "Overview" ? <p>{kit.overview}</p> : null}
          {tab === "What's Included" ? (
            <ul className="space-y-2">
              {kit.includedDetail.map((x) => (
                <li key={x} className="flex gap-2">
                  <span className="text-[var(--color-success)]">✓</span>
                  {x}
                </li>
              ))}
            </ul>
          ) : null}
          {tab === "Technical Specs" ? (
            <dl className="grid gap-3 sm:grid-cols-2">
              {kit.specs.map((s) => (
                <div key={s.label} className="rounded-lg border border-[var(--color-border)] p-3">
                  <dt className="text-xs text-[var(--color-text-muted)]">{s.label}</dt>
                  <dd className="mt-1 font-medium text-[var(--color-text)]">{s.value}</dd>
                </div>
              ))}
            </dl>
          ) : null}
          {tab === "Setup Guide" ? (
            <div>
              <p>{kit.setupSummary}</p>
              <a
                href={SITE.docsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center justify-center gap-2 rounded-[var(--radius-button)] bg-[var(--color-primary)] px-6 py-2.5 text-sm font-semibold text-white shadow-[var(--shadow-glow)]"
              >
                Open full docs →
              </a>
            </div>
          ) : null}
          {tab === "Reviews" ? (
            <ul className="space-y-4">
              {sampleReviews.map((r) => (
                <li key={r.name} className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4">
                  <div className="flex text-amber-400">
                    {Array.from({ length: r.stars }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <p className="mt-2 text-[var(--color-text)]">&ldquo;{r.text}&rdquo;</p>
                  <p className="mt-2 text-xs text-[var(--color-text-muted)]">
                    — {r.name}, {r.place}
                  </p>
                </li>
              ))}
            </ul>
          ) : null}
        </motion.div>
      </div>
    </div>
  );
}
