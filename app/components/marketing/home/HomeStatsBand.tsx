"use client";

import { motion } from "framer-motion";
import { CountUp } from "@/app/components/ui/CountUp";

const stats = [
  { label: "Voice commands", end: 25, suffix: "+" },
  { label: "Smart home platforms", end: 8, suffix: "" },
  { label: "Dashboard widgets", end: 14, suffix: "" },
  { label: "Local & private", end: 100, suffix: "%" },
] as const;

export function HomeStatsBand() {
  return (
    <section className="border-y border-[var(--color-border)] bg-[var(--color-bg)] py-16 lg:py-20">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            className="text-center"
          >
            <p className="font-display text-4xl font-bold tabular-nums text-[var(--color-text)] sm:text-5xl md:text-6xl">
              <CountUp end={s.end} suffix={s.suffix} duration={2.4} />
            </p>
            <p className="mt-2 text-sm font-medium text-[var(--color-text-muted)] sm:text-base">{s.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
