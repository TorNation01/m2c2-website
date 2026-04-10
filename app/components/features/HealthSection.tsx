"use client";

import { motion } from "framer-motion";

const items = [
  "Step tracking synced from wearables",
  "Water intake nudges you actually see",
  "Sleep summary on the morning glance",
  "Medication reminders with household awareness",
] as const;

export function HealthSection() {
  return (
    <section id="health" className="scroll-mt-24 border-b border-[var(--color-border)] py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:px-8">
        <motion.div
          initial={{ opacity: 0, x: -14 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="order-2 lg:order-1"
        >
          <h2 className="font-display text-3xl font-bold leading-tight tracking-tight text-[var(--color-text)] sm:text-4xl md:text-[2.75rem]">
            Your wellness, on your wall
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-[var(--color-text-secondary)]">
            Wellness data stays as private as the rest of M2C2 — rendered locally, readable at a distance, and tuned so
            the whole family builds better habits without another subscription app.
          </p>
          <ul className="mt-8 space-y-3">
            {items.map((line, i) => (
              <motion.li
                key={line}
                initial={{ opacity: 0, x: -6 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="flex gap-2 text-[var(--color-text-secondary)]"
              >
                <span className="text-[var(--color-accent)]">●</span>
                {line}
              </motion.li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="order-1 grid gap-4 lg:order-2"
        >
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 backdrop-blur-sm">
              <p className="text-xs text-[var(--color-text-muted)]">Steps</p>
              <p className="mt-2 font-display text-3xl font-bold text-[var(--color-text)]">8,432</p>
              <div className="mt-3 h-16 rounded-lg bg-gradient-to-t from-[var(--color-primary)]/30 to-transparent" />
            </div>
            <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 backdrop-blur-sm">
              <p className="text-xs text-[var(--color-text-muted)]">Water</p>
              <p className="mt-2 font-display text-3xl font-bold text-[var(--color-accent)]">6 / 8</p>
              <div className="mt-3 flex gap-1">
                {[1, 2, 3, 4, 5, 6].map((x) => (
                  <div key={x} className="h-8 flex-1 rounded bg-cyan-500/35" />
                ))}
                {[7, 8].map((x) => (
                  <div key={x} className="h-8 flex-1 rounded bg-white/10" />
                ))}
              </div>
            </div>
          </div>
          <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 backdrop-blur-sm">
            <div className="flex items-center justify-between">
              <p className="text-xs font-medium text-[var(--color-text-muted)]">Sleep</p>
              <span className="rounded-full bg-indigo-500/20 px-2 py-0.5 text-[10px] text-indigo-300">Last night</span>
            </div>
            <div className="mt-3 flex h-20 items-end gap-1">
              {[40, 65, 30, 80, 55, 90, 45].map((h, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-t bg-gradient-to-t from-indigo-600/50 to-indigo-400/20"
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
          </div>
          <div className="rounded-2xl border border-[var(--color-warning)]/30 bg-[var(--color-warning)]/5 p-4">
            <p className="text-xs text-[var(--color-text-muted)]">Medications</p>
            <p className="mt-2 text-sm font-medium text-[var(--color-text)]">Vitamin D · 8:00 AM</p>
            <p className="mt-1 text-xs text-[var(--color-text-secondary)]">Tap to confirm on mirror or app</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
