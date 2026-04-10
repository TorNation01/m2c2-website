"use client";

import { motion } from "framer-motion";

const widgets = [
  "Weather",
  "Calendar",
  "News",
  "Daily verse",
  "Word of day",
  "Person fact",
  "Animal fact",
  "Joke",
  "Reminders",
  "Sports",
] as const;

export function DailyContentSection() {
  return (
    <section id="daily-content" className="scroll-mt-24 border-b border-[var(--color-border)] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center font-display text-3xl font-bold tracking-tight text-[var(--color-text)] sm:text-4xl md:text-5xl"
        >
          Daily content &amp; information
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.05 }}
          className="mx-auto mt-4 max-w-2xl text-center text-lg text-[var(--color-text-secondary)]"
        >
          Glanceable modules that rotate through your day — news when you want focus, laughs when you need a break, and
          facts that spark dinner-table conversation.
        </motion.p>

        <div className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5 lg:gap-4">
          {widgets.map((w, i) => (
            <motion.div
              key={w}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.03 }}
              whileHover={{ y: -4, borderColor: "rgba(59,130,246,0.35)" }}
              className="flex aspect-square flex-col items-center justify-center rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 text-center backdrop-blur-sm"
            >
              <span className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">Widget</span>
              <span className="mt-2 font-display text-sm font-bold text-[var(--color-text)] sm:text-base">{w}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
