"use client";

import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { CountUp } from "@/app/components/ui/CountUp";
import { SITE } from "@/lib/site";

const addons = [
  { name: "Crypto Tracker", tag: "Finance" },
  { name: "Home Assistant", tag: "Deep link" },
  { name: "Daily Affirmation", tag: "Wellness" },
  { name: "Family Chores", tag: "Kids" },
] as const;

function InstallDemoCard({ name, tag, delay }: { name: string; tag: string; delay: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay }}
      className="rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] p-5 backdrop-blur-sm"
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="font-display font-bold text-[var(--color-text)]">{name}</p>
          <p className="text-xs text-[var(--color-text-muted)]">{tag}</p>
        </div>
        <span className="rounded-full bg-[var(--color-primary)]/15 px-2 py-0.5 text-[10px] font-semibold text-[var(--color-primary)]">
          Tap install
        </span>
      </div>
      <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/10">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-accent)]"
          initial={{ width: "0%" }}
          animate={{ width: inView ? "100%" : "0%" }}
          transition={{ duration: 1.4, ease: "easeOut", delay: delay + 0.2 }}
        />
      </div>
      <p className="mt-2 text-[10px] text-[var(--color-text-muted)]">One-tap install preview</p>
    </motion.div>
  );
}

export function AddonsMarketplaceSection() {
  return (
    <section id="addons" className="scroll-mt-24 border-b border-[var(--color-border)] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center font-display text-3xl font-bold tracking-tight text-[var(--color-text)] sm:text-4xl md:text-5xl"
        >
          Built to grow with you
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.05 }}
          className="mx-auto mt-4 max-w-2xl text-center text-lg text-[var(--color-text-secondary)]"
        >
          Install addons from the M2C2 community marketplace with a single tap. New experiences ship every week — no
          waiting on app store reviews.
        </motion.p>

        <div className="mx-auto mt-10 flex max-w-2xl flex-wrap items-center justify-center gap-8 text-center sm:gap-14">
          <div>
            <p className="font-display text-3xl font-bold text-[var(--color-text)] sm:text-4xl">
              <CountUp end={48} suffix="+" duration={2} />
            </p>
            <p className="text-sm text-[var(--color-text-muted)]">addons</p>
          </div>
          <div className="hidden h-10 w-px bg-[var(--color-border)] sm:block" aria-hidden />
          <div>
            <p className="font-display text-3xl font-bold text-[var(--color-text)] sm:text-4xl">
              <CountUp end={200} suffix="+" duration={2.2} />
            </p>
            <p className="text-sm text-[var(--color-text-muted)]">developers</p>
          </div>
          <div className="hidden h-10 w-px bg-[var(--color-border)] sm:block" aria-hidden />
          <div>
            <p className="font-display text-3xl font-bold text-[var(--color-text)] sm:text-4xl">
              <CountUp end={42} suffix="k+" duration={2.4} />
            </p>
            <p className="text-sm text-[var(--color-text-muted)]">installs</p>
          </div>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {addons.map((a, i) => (
            <InstallDemoCard key={a.name} name={a.name} tag={a.tag} delay={i * 0.08} />
          ))}
        </div>

        <p className="mt-10 text-center">
          <Link
            href="/addons"
            className="text-sm font-semibold text-[var(--color-primary)] hover:underline"
          >
            Browse the marketplace →
          </Link>
          <span className="mx-3 text-[var(--color-border)]">|</span>
          <Link
            href={SITE.docsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-semibold text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] hover:underline"
          >
            Build your own →
          </Link>
        </p>
      </div>
    </section>
  );
}
