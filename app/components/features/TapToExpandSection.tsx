"use client";

import { motion } from "framer-motion";

const rows = [
  { gesture: "Single tap", action: "Open widget detail, launch app, or confirm" },
  { gesture: "Long press", action: "Quick settings, reorder, or extra actions" },
  { gesture: "Double tap", action: "Shortcuts (e.g. mute, refresh, home)" },
] as const;

export function TapToExpandSection() {
  return (
    <section id="tap-expand" className="scroll-mt-24 border-b border-[var(--color-border)] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-primary)]">Touch</p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[var(--color-text)] sm:text-4xl md:text-[2.75rem]">
              Tap anything to go deeper
            </h2>
            <p className="mt-4 text-lg text-[var(--color-text-secondary)]">
              Widgets expand with smooth motion — weather opens the full forecast, calendar shows your week, and smart
              home tiles expose scenes. <span className="font-medium text-[var(--color-text)]">Everything responds to your touch.</span>
            </p>
            <p className="mt-6 text-sm text-[var(--color-text-muted)]">
              Animations are tuned for glass and glossy surfaces so feedback always feels intentional, not jittery.
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)]"
          >
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-[var(--color-border)] bg-[var(--color-bg-secondary)]">
                  <th className="px-4 py-3 font-display font-semibold text-[var(--color-text)]">Gesture</th>
                  <th className="px-4 py-3 font-display font-semibold text-[var(--color-text)]">What happens</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.gesture} className="border-b border-[var(--color-border)]/80">
                    <td className="px-4 py-4 font-medium text-[var(--color-primary)]">{r.gesture}</td>
                    <td className="px-4 py-4 text-[var(--color-text-secondary)]">{r.action}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
