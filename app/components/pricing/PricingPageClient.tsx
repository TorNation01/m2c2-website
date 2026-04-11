"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { TrackOnMount } from "@/app/components/analytics/TrackOnMount";
import { CtaLink } from "@/app/components/ui/Button";
import { formatAud, PRODUCTS } from "@/lib/products";
import { PRICING_FAQ_ITEMS } from "@/lib/pricing-faq";
import { SITE } from "@/lib/site";

type Mode = "software" | "hardware";

const hardwarePreview = [
  {
    id: "diy",
    name: "DIY Builder",
    priceLabel: "BYO hardware",
    blurb: "Download M2C2, flash an SD card, and pair your own Raspberry Pi 4 + display. Perfect if you already have kit.",
    href: SITE.docsUrl,
    highlights: ["Full setup docs", "Works with Pro trial", "Community templates"],
  },
  ...PRODUCTS.map((p) => ({
    id: p.slug,
    name: p.name,
    priceLabel: formatAud(p.priceAudCents),
    blurb: p.shortDescription,
    href: `/store/${p.slug}`,
    highlights: p.includes.slice(0, 3),
  })),
];

function FeatureLine({ ok, children }: { ok: boolean; children: React.ReactNode }) {
  return (
    <li className={`flex gap-2 text-sm ${ok ? "text-[var(--color-text-secondary)]" : "text-[var(--color-text-muted)]"}`}>
      <span className="mt-0.5 shrink-0 font-semibold" aria-hidden>
        {ok ? <span className="text-[var(--color-success)]">✓</span> : <span className="text-red-400/70">✗</span>}
      </span>
      <span>{children}</span>
    </li>
  );
}

export function PricingPageClient({ layoutVariant = "classic" }: { layoutVariant?: "classic" | "compact" }) {
  const [mode, setMode] = useState<Mode>("software");

  return (
    <div className="pb-24">
      <TrackOnMount event="Pricing Layout" props={{ variant: layoutVariant }} />
      {/* Hero */}
      <section className="border-b border-[var(--color-border)] px-4 pb-16 pt-12 sm:px-6 sm:pb-20 sm:pt-16 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display text-4xl font-bold tracking-tight text-[var(--color-text)] sm:text-5xl md:text-6xl"
          >
            Simple pricing. No surprises.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.06 }}
            className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-[var(--color-text-secondary)] sm:text-xl"
          >
            Pay once. Use forever.
            <span className="mt-1 block text-base sm:text-lg">
              No monthly fees. No subscriptions. Ever.
            </span>
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12 }}
            className="mx-auto mt-10 inline-flex rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] p-1 backdrop-blur-md"
            role="tablist"
            aria-label="Pricing type"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === "software"}
              onClick={() => setMode("software")}
              className={`rounded-full px-6 py-2.5 text-sm font-semibold transition-all ${
                mode === "software"
                  ? "bg-[var(--color-primary)] text-white shadow-[var(--shadow-glow)]"
                  : "text-[var(--color-text-secondary)] hover:text-[var(--color-text)]"
              }`}
            >
              Software Only
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === "hardware"}
              onClick={() => setMode("hardware")}
              className={`rounded-full px-6 py-2.5 text-sm font-semibold transition-all ${
                mode === "hardware"
                  ? "bg-[var(--color-primary)] text-white shadow-[var(--shadow-glow)]"
                  : "text-[var(--color-text-secondary)] hover:text-[var(--color-text)]"
              }`}
            >
              Hardware Kits
            </button>
          </motion.div>
          <p className="mt-4 text-sm text-[var(--color-text-muted)]">
            Start your 14-day Pro trial — no credit card required.
            <span className="mt-1 block text-xs opacity-90">
              Home licenses (Free, Pro, Family) are one-time purchases. Developer is billed annually for addon authors.
            </span>
          </p>
        </div>
      </section>

      <AnimatePresence mode="wait">
        {mode === "software" ? (
          <motion.div
            key="software"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8"
          >
            <SoftwareTiers layoutVariant={layoutVariant} />
          </motion.div>
        ) : (
          <motion.div
            key="hardware"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8"
          >
            <HardwareKitsSection />
          </motion.div>
        )}
      </AnimatePresence>

      <section className="mx-auto mt-16 max-w-5xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-center font-display text-2xl font-bold text-[var(--color-text)] sm:text-3xl">
          Still deciding?
        </h2>
        <p className="mx-auto mt-2 max-w-2xl text-center text-sm text-[var(--color-text-secondary)]">
          Start free and upgrade when you&apos;re ready — or jump straight to Pro for every feature.
        </p>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <div className="rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-silver)]">Free</p>
            <h3 className="mt-2 font-display text-xl font-bold text-[var(--color-text)]">Try the mirror OS</h3>
            <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
              Core widgets, Piper, calendar, and community support. No card required.
            </p>
            <Link
              href={SITE.docsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex w-full items-center justify-center rounded-[var(--radius-button)] border border-[var(--color-border)] py-3 text-sm font-semibold text-[var(--color-text)] hover:border-[var(--color-border-glow)]"
            >
              Download Free
            </Link>
          </div>
          <div className="relative rounded-[var(--radius-card)] border-2 border-[var(--color-primary)] bg-[var(--color-bg-secondary)] p-6 shadow-[0_0_40px_rgba(59,130,246,0.2)]">
            <span className="absolute -top-3 left-4 rounded-full bg-[var(--color-primary)] px-3 py-0.5 text-[10px] font-bold uppercase text-white">
              Most people choose Pro
            </span>
            <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-[var(--color-primary)]">Pro</p>
            <h3 className="mt-2 font-display text-xl font-bold text-[var(--color-text)]">Full home experience</h3>
            <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
              Addons, Kids Mode, smart home hub, OTA updates, face profiles — $49 AUD once per mirror.
            </p>
            <CtaLink href="/license/purchase" className="mt-5 flex w-full justify-center py-3">
              Get Pro — $49 →
            </CtaLink>
          </div>
        </div>
      </section>

      <section className="mx-auto mt-20 max-w-3xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-center font-display text-2xl font-bold text-[var(--color-text)] sm:text-3xl">
          Frequently asked questions
        </h2>
        <PricingFaq />
      </section>

      <MoneyBackSection />

      <TrustBadgesRow />
    </div>
  );
}

function SoftwareTiers({ layoutVariant }: { layoutVariant: "classic" | "compact" }) {
  const gridClass =
    layoutVariant === "compact"
      ? "grid max-w-3xl grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-2 xl:items-stretch"
      : "grid gap-6 md:grid-cols-2 xl:grid-cols-4 xl:items-stretch";

  return (
    <div className={gridClass}>
      {/* FREE */}
      <motion.article
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="flex flex-col rounded-[var(--radius-card)] border border-[var(--color-border)] bg-gradient-to-b from-[var(--color-silver)]/10 to-[var(--color-bg-secondary)] p-6 shadow-[var(--shadow-card)]"
      >
        <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-silver)]">Get started</p>
        <h3 className="mt-2 font-display text-xl font-bold text-[var(--color-text)]">Free</h3>
        <p className="mt-4 font-display text-4xl font-bold text-[var(--color-text)]">$0</p>
        <p className="mt-2 text-sm text-[var(--color-text-muted)]">Perfect for trying M2C2</p>
        <ul className="mt-6 flex flex-1 flex-col gap-2.5">
          <FeatureLine ok>2 family profiles</FeatureLine>
          <FeatureLine ok>Clock, weather and calendar</FeatureLine>
          <FeatureLine ok>AI assistant (Hey Piper)</FeatureLine>
          <FeatureLine ok>News ticker</FeatureLine>
          <FeatureLine ok>Basic themes</FeatureLine>
          <FeatureLine ok>Community support</FeatureLine>
          <FeatureLine ok={false}>Addon marketplace</FeatureLine>
          <FeatureLine ok={false}>Kids Mode</FeatureLine>
          <FeatureLine ok={false}>Smart Home Hub</FeatureLine>
          <FeatureLine ok={false}>Health &amp; Wellness</FeatureLine>
          <FeatureLine ok={false}>Sports Tracker</FeatureLine>
          <FeatureLine ok={false}>OTA updates</FeatureLine>
          <FeatureLine ok={false}>Multi-mirror</FeatureLine>
        </ul>
        <Link
          href={SITE.docsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 flex w-full items-center justify-center rounded-[var(--radius-button)] border border-[var(--color-border)] bg-[var(--color-surface)] py-3 text-sm font-semibold text-[var(--color-text)] transition-colors hover:border-[var(--color-border-glow)]"
        >
          Download Free
        </Link>
      </motion.article>

      {/* PRO */}
      <motion.article
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.05 }}
        className="relative flex flex-col rounded-[var(--radius-card)] border-2 border-[var(--color-primary)] bg-[var(--color-bg-secondary)] p-6 shadow-[0_0_48px_rgba(59,130,246,0.35),0_0_1px_rgba(59,130,246,0.5)] ring-2 ring-[var(--color-primary)]/25 xl:z-10 xl:-my-3 xl:scale-[1.045]"
      >
        <div className="absolute -top-3 left-1/2 flex -translate-x-1/2 flex-wrap items-center justify-center gap-2">
          <span className="rounded-full bg-[var(--color-primary)] px-3 py-1 text-xs font-bold text-white shadow-[var(--shadow-glow)]">
            Most Popular
          </span>
          <span className="rounded-full border border-amber-400/50 bg-amber-500/15 px-3 py-1 text-xs font-bold text-amber-200">
            🔥 Best Value
          </span>
        </div>
        <p className="mt-6 text-xs font-semibold uppercase tracking-wider text-[var(--color-primary)]">Pro</p>
        <h3 className="mt-1 font-display text-xl font-bold text-[var(--color-text)]">Full home OS</h3>
        <div className="mt-4 flex flex-wrap items-baseline gap-2">
          <span className="font-display text-4xl font-bold text-[var(--color-text)]">$49 AUD</span>
          <span className="text-lg text-[var(--color-text-muted)] line-through decoration-red-400/80">$79</span>
          <span className="text-xs font-semibold uppercase tracking-wide text-[var(--color-accent)]">Launch price</span>
        </div>
        <p className="mt-1 text-sm text-[var(--color-text-secondary)]">Per device, one-time payment</p>
        <p className="mt-3 text-xs font-medium text-[var(--color-success)]">Includes 14-day free trial</p>
        <ul className="mt-5 flex flex-1 flex-col gap-2.5 border-t border-[var(--color-border)] pt-5">
          <FeatureLine ok>Unlimited family profiles</FeatureLine>
          <FeatureLine ok>ALL widgets and features</FeatureLine>
          <FeatureLine ok>Gesture swipe keyboard built-in</FeatureLine>
          <FeatureLine ok>Multi-dashboard pages (swipe between views)</FeatureLine>
          <FeatureLine ok>Widget show/hide customisation</FeatureLine>
          <FeatureLine ok>10 default beautiful photos included</FeatureLine>
          <FeatureLine ok>Tap-to-expand widgets</FeatureLine>
          <FeatureLine ok>24h or 12h time format per user</FeatureLine>
          <FeatureLine ok>Small screen mode (4&quot;–15&quot; displays)</FeatureLine>
          <FeatureLine ok>Addon marketplace (all addons)</FeatureLine>
          <FeatureLine ok>Kids Mode</FeatureLine>
          <FeatureLine ok>Smart Home Hub</FeatureLine>
          <FeatureLine ok>Health &amp; Wellness</FeatureLine>
          <FeatureLine ok>Sports Tracker</FeatureLine>
          <FeatureLine ok>OTA updates</FeatureLine>
          <FeatureLine ok>Camera &amp; face recognition</FeatureLine>
          <FeatureLine ok>Voice assistant (Hey Piper)</FeatureLine>
          <FeatureLine ok>Screensaver &amp; photo frame</FeatureLine>
          <FeatureLine ok>Email support</FeatureLine>
          <FeatureLine ok={false}>Multi-mirror (add Family tier)</FeatureLine>
        </ul>
        <CtaLink href="/license/purchase" className="mt-8 w-full py-3.5 text-base shadow-[0_0_32px_rgba(59,130,246,0.45)]">
          Get Pro Now →
        </CtaLink>
      </motion.article>

      {/* FAMILY */}
      <motion.article
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="flex flex-col rounded-[var(--radius-card)] border border-indigo-500/35 bg-gradient-to-b from-indigo-500/10 to-[var(--color-bg-secondary)] p-6 shadow-[var(--shadow-card)]"
      >
        <p className="text-xs font-semibold uppercase tracking-wider text-indigo-300">For the whole home</p>
        <h3 className="mt-2 font-display text-xl font-bold text-[var(--color-text)]">Family</h3>
        <p className="mt-4 font-display text-4xl font-bold text-[var(--color-text)]">$89 AUD</p>
        <p className="mt-2 text-sm text-[var(--color-text-secondary)]">Per household, one-time payment</p>
        <p className="mt-3 text-xs text-[var(--color-text-muted)]">Best for multi-room setups</p>
        <ul className="mt-6 flex flex-1 flex-col gap-2.5 border-t border-[var(--color-border)] pt-5">
          <FeatureLine ok>Everything in Pro</FeatureLine>
          <FeatureLine ok>Up to 5 mirrors in one home</FeatureLine>
          <FeatureLine ok>Multiple screen sizes supported</FeatureLine>
          <FeatureLine ok>Bedside, kitchen &amp; desk presets included</FeatureLine>
          <FeatureLine ok>Multi-mirror sync</FeatureLine>
          <FeatureLine ok>Cross-mirror announcements</FeatureLine>
          <FeatureLine ok>Priority email support</FeatureLine>
          <FeatureLine ok>Early access to new features</FeatureLine>
        </ul>
        <Link
          href="/license/purchase"
          className="mt-8 flex w-full items-center justify-center rounded-[var(--radius-button)] border border-indigo-400/40 bg-indigo-500/15 py-3 text-sm font-semibold text-indigo-100 transition-colors hover:bg-indigo-500/25"
        >
          Get Family
        </Link>
      </motion.article>

      {/* DEVELOPER */}
      <motion.article
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.15 }}
        className="flex flex-col rounded-[var(--radius-card)] border border-amber-500/35 bg-gradient-to-b from-amber-500/[0.12] to-[var(--color-bg-secondary)] p-6 shadow-[var(--shadow-card)]"
      >
        <p className="text-xs font-semibold uppercase tracking-wider text-amber-200/90">Build on M2C2</p>
        <h3 className="mt-2 font-display text-xl font-bold text-[var(--color-text)]">Developer</h3>
        <p className="mt-4 font-display text-4xl font-bold text-[var(--color-text)]">
          $149 <span className="text-lg font-semibold text-[var(--color-text-muted)]">AUD/year</span>
        </p>
        <p className="mt-2 text-sm text-[var(--color-text-secondary)]">Annual subscription for builders</p>
        <ul className="mt-6 flex flex-1 flex-col gap-2.5 border-t border-[var(--color-border)] pt-5">
          <FeatureLine ok>Everything in Family</FeatureLine>
          <FeatureLine ok>Unlimited mirrors</FeatureLine>
          <FeatureLine ok>Addon SDK and dev tools</FeatureLine>
          <FeatureLine ok>Marketplace publishing rights</FeatureLine>
          <FeatureLine ok>API access</FeatureLine>
          <FeatureLine ok>Dedicated support channel</FeatureLine>
          <FeatureLine ok>Revenue share on paid addons</FeatureLine>
        </ul>
        <Link
          href="/contact"
          className="mt-8 flex w-full items-center justify-center rounded-[var(--radius-button)] border border-amber-400/45 bg-amber-500/15 py-3 text-sm font-semibold text-amber-100 transition-colors hover:bg-amber-500/25"
        >
          Start Developer
        </Link>
      </motion.article>
    </div>
  );
}

function HardwareKitsSection() {
  return (
    <>
      <p className="mb-10 text-center text-[var(--color-text-secondary)]">
        Pre-tested kits ship from Perth. Pair with a{" "}
        <Link href="/license/purchase" className="text-[var(--color-primary)] hover:underline">
          Pro license
        </Link>{" "}
        for the full experience.
      </p>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {hardwarePreview.map((kit, i) => (
          <motion.article
            key={kit.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            className="flex flex-col rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] p-5 backdrop-blur-sm"
          >
            <h3 className="font-display text-lg font-bold text-[var(--color-text)]">{kit.name}</h3>
            <p className="mt-2 text-sm font-semibold text-[var(--color-primary)]">{kit.priceLabel}</p>
            <p className="mt-3 flex-1 text-sm text-[var(--color-text-secondary)]">{kit.blurb}</p>
            <ul className="mt-4 space-y-1 text-xs text-[var(--color-text-muted)]">
              {kit.highlights.map((h) => (
                <li key={h}>· {h}</li>
              ))}
            </ul>
            <Link
              href={kit.href}
              {...(kit.href.startsWith("http")
                ? { target: "_blank" as const, rel: "noopener noreferrer" as const }
                : {})}
              className="mt-6 text-center text-sm font-semibold text-[var(--color-primary)] hover:underline"
            >
              See full details →
            </Link>
          </motion.article>
        ))}
      </div>
    </>
  );
}

function PricingFaq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="mt-8 space-y-2">
      {PRICING_FAQ_ITEMS.map((item, i) => {
        const isOpen = open === i;
        return (
          <div
            key={item.q}
            className="overflow-hidden rounded-[var(--radius-button)] border border-[var(--color-border)] bg-[var(--color-surface)]"
          >
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? null : i)}
              className="flex w-full items-center justify-between gap-4 px-4 py-4 text-left text-sm font-semibold text-[var(--color-text)] transition-colors hover:bg-[var(--color-surface-hover)] sm:text-base"
            >
              {item.q}
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-[var(--color-text-muted)] transition-transform ${isOpen ? "rotate-180" : ""}`}
              />
            </button>
            <AnimatePresence initial={false}>
              {isOpen ? (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.22 }}
                  className="overflow-hidden"
                >
                  <p className="border-t border-[var(--color-border)] px-4 pb-4 pt-3 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                    {item.a}
                  </p>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

function MoneyBackSection() {
  return (
    <section className="mx-auto mt-20 max-w-3xl px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="rounded-[var(--radius-card)] border border-[var(--color-border-glow)] bg-gradient-to-br from-[var(--color-primary)]/10 to-transparent p-8 text-center shadow-[var(--shadow-glow)] sm:p-10"
      >
        <div
          className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-[var(--color-border-glow)] bg-[var(--color-surface)] text-2xl font-bold text-[var(--color-primary)]"
          aria-hidden
        >
          30
        </div>
        <h2 className="mt-6 font-display text-2xl font-bold text-[var(--color-text)]">30-Day Money-Back Guarantee</h2>
        <p className="mx-auto mt-4 max-w-xl text-[var(--color-text-secondary)]">
          If M2C2 Pro doesn&apos;t transform your home in 30 days, we&apos;ll refund you. No questions asked. Email us
          at{" "}
          <a href={`mailto:${SITE.supportEmail}`} className="font-semibold text-[var(--color-primary)] hover:underline">
            {SITE.supportEmail}
          </a>
          .
        </p>
      </motion.div>
    </section>
  );
}

function TrustBadgesRow() {
  const badges = [
    { icon: "🔒", text: "Secure Payment (Stripe)" },
    { icon: "📧", text: "Instant Delivery" },
    { icon: "🇦🇺", text: "Australian Company" },
    { icon: "💬", text: "Real Support" },
    { icon: "🔄", text: "30-Day Returns" },
  ] as const;

  return (
    <section className="mx-auto mt-16 max-w-6xl px-4 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-center gap-6 border-t border-[var(--color-border)] pt-12 sm:gap-10">
        {badges.map((b) => (
          <div
            key={b.text}
            className="flex min-w-[140px] flex-col items-center gap-2 text-center sm:min-w-0 sm:flex-row sm:gap-2"
          >
            <span className="text-xl" aria-hidden>
              {b.icon}
            </span>
            <span className="text-xs font-medium text-[var(--color-text-secondary)] sm:text-sm">{b.text}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
