"use client";

import { motion } from "framer-motion";
import { ScreenSizeMockups } from "@/app/components/marketing/ScreenSizeMockups";

const presets = ["Bedside", "Kitchen", "Office", "Full mirror"] as const;

export function MultiDashboardSection() {
  return (
    <section id="multi-dashboard" className="scroll-mt-24 border-b border-[var(--color-border)] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-primary)]">Layouts</p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[var(--color-text)] sm:text-4xl md:text-[2.75rem]">
            Perfect for any screen size
          </h2>
          <p className="mt-4 text-lg text-[var(--color-text-secondary)]">
            Paged dashboards for small panels, compact grids for desks, and full layouts for large mirrors.{" "}
            <span className="font-medium text-[var(--color-text)]">Swipe between dashboard pages like your phone.</span>
          </p>
        </div>

        <div className="mt-6 flex flex-wrap justify-center gap-2">
          {presets.map((p) => (
            <motion.span
              key={p}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-1.5 text-xs font-semibold text-[var(--color-text-secondary)]"
            >
              {p}
            </motion.span>
          ))}
        </div>

        <div className="mt-14">
          <ScreenSizeMockups />
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mx-auto mt-12 max-w-2xl text-center text-sm text-[var(--color-text-muted)]"
        >
          From a{" "}
          <strong className="text-[var(--color-text-secondary)]">4&quot; bedside clock</strong> to a{" "}
          <strong className="text-[var(--color-text-secondary)]">32&quot; TV mirror</strong> — M2C2 scales the UI and
          keeps navigation consistent.
        </motion.p>
      </div>
    </section>
  );
}
