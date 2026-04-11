"use client";

import { motion } from "framer-motion";
import { DashboardMockup } from "@/app/components/marketing/DashboardMockup";

export function WidgetCustomisationSection() {
  return (
    <section id="widgets" className="scroll-mt-24 border-b border-[var(--color-border)] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-primary)]">Customise</p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[var(--color-text)] sm:text-4xl md:text-[2.75rem]">
            Your dashboard, your way
          </h2>
          <p className="mt-4 text-lg text-[var(--color-text-secondary)]">
            Toggle every widget on or off — build a calm clock-only nightstand or a data-rich command centre.{" "}
            <span className="font-medium text-[var(--color-text)]">Every widget is optional except the clock.</span>
          </p>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-3"
          >
            <p className="text-center text-xs font-bold uppercase tracking-wider text-[var(--color-silver)]">Full dashboard</p>
            <DashboardMockup theme="dark" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
            className="space-y-3"
          >
            <p className="text-center text-xs font-bold uppercase tracking-wider text-[var(--color-silver)]">
              Minimal — clock focus
            </p>
            <div className="rounded-2xl border border-[#38bdf8]/20 bg-[#050508] p-4 shadow-inner">
              <div className="flex min-h-[200px] flex-col items-center justify-center rounded-xl border border-white/10 bg-gradient-to-b from-[#0c1424] to-[#050508] p-8">
                <p className="text-[10px] font-medium uppercase tracking-wider text-white/40">Clock only</p>
                <p className="mt-4 font-display text-5xl font-bold tabular-nums text-white">9:41</p>
                <p className="mt-2 text-sm text-white/45">Other widgets hidden</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
