"use client";

import { motion } from "framer-motion";

const pills = [
  { id: "gesture-keyboard", label: "Swipe type" },
  { id: "multi-dashboard", label: "Layouts" },
  { id: "widgets", label: "Widgets" },
  { id: "hey-piper", label: "Voice" },
  { id: "family", label: "Family" },
  { id: "smart-home", label: "Smart Home" },
  { id: "dashboard-gallery", label: "Gallery" },
  { id: "privacy", label: "Privacy" },
] as const;

export function FeaturesHero() {
  return (
    <section className="relative overflow-hidden border-b border-[var(--color-border)] px-4 pb-16 pt-10 sm:px-6 sm:pb-20 sm:pt-14 lg:px-8">
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0a0a2e]/40 via-transparent to-transparent"
        aria-hidden
      />
      <div className="relative mx-auto max-w-5xl text-center">
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-xs font-semibold uppercase tracking-[0.25em] text-[var(--color-accent)]"
        >
          M2C2 Features
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="mt-5 font-display text-4xl font-bold leading-[1.08] tracking-tight text-[var(--color-text)] sm:text-5xl md:text-6xl"
        >
          Everything your smart home needs.
          <span className="mt-2 block bg-gradient-to-r from-white via-[var(--color-primary)] to-[var(--color-accent)] bg-clip-text text-transparent">
            In one beautiful mirror.
          </span>
        </motion.h1>

        <motion.nav
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-2"
          aria-label="Jump to feature sections"
        >
          {pills.map((p, i) => (
            <motion.a
              key={p.id}
              href={`#${p.id}`}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.12 + i * 0.03 }}
              whileHover={{ scale: 1.04, y: -1 }}
              whileTap={{ scale: 0.98 }}
              className="rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2 text-sm font-medium text-[var(--color-text-secondary)] backdrop-blur-sm transition-colors hover:border-[var(--color-border-glow)] hover:text-[var(--color-text)]"
            >
              {p.label}
            </motion.a>
          ))}
        </motion.nav>
        <p className="mt-6 text-sm text-[var(--color-text-muted)]">
          Swipe keyboard, layouts, gallery &amp; more — scroll for voice, family, mobile, and wellness.
        </p>
      </div>
    </section>
  );
}
