"use client";

import { motion } from "framer-motion";

const cases = [
  {
    icon: "📱",
    title: "Bedside table (4\"–9\")",
    body: "Perfect alarm clock, weather and calendar for your nightstand. Swipe between dashboard pages.",
    rec: "Small tablet or repurposed phone screen",
  },
  {
    icon: "🖥️",
    title: "Kitchen display (9\"–15\")",
    body: "Shopping list, recipes, weather and family calendar for your kitchen bench.",
    rec: "Small monitor or iPad-sized screen",
  },
  {
    icon: "🖥️",
    title: "Desktop companion (15\"–24\")",
    body: "Full dashboard for your home office or study.",
    rec: "Standard monitor",
  },
  {
    icon: "📺",
    title: "Smart mirror (24\"–43\")",
    body: "The full M2C2 experience. Mount behind a two-way mirror for the ultimate smart mirror.",
    rec: '32" TV (our kits)',
  },
] as const;

export function HardwareScreenSizes() {
  return (
    <section className="mt-20 rounded-[var(--radius-card)] border border-[var(--color-border-glow)] bg-gradient-to-br from-[var(--color-primary)]/8 to-transparent p-8 sm:p-10">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-primary)]">Any display</p>
        <h2 className="mt-3 font-display text-2xl font-bold text-[var(--color-text)] sm:text-3xl md:text-4xl">
          M2C2 works on any screen
        </h2>
        <p className="mt-3 text-[var(--color-text-secondary)]">
          Bedside smart display to full mirror — same OS, adaptive layouts.{" "}
          <span className="text-[var(--color-text-muted)]">
            Touchscreen home dashboard · Raspberry Pi smart display · kitchen smart screen
          </span>
        </p>
      </div>
      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {cases.map((c, i) => (
          <motion.div
            key={c.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5"
          >
            <p className="text-2xl" aria-hidden>
              {c.icon}
            </p>
            <h3 className="mt-3 font-display text-lg font-bold text-[var(--color-text)]">{c.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-secondary)]">{c.body}</p>
            <p className="mt-4 text-xs font-medium text-[var(--color-primary)]">
              Recommended: {c.rec}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
