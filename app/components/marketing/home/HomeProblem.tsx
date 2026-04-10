"use client";

import { motion } from "framer-motion";

const problems = [
  {
    emoji: "📱",
    text: "You check your phone 96 times a day for information that could be right in front of you",
  },
  {
    emoji: "🗣️",
    text: "You have a smart speaker but it can't see you, doesn't know your family, and forgets everything",
  },
  {
    emoji: "📺",
    text: "Your TV sits idle 16 hours a day when it could be your family's command centre",
  },
] as const;

export function HomeProblem() {
  return (
    <section className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5 }}
        className="max-w-4xl font-display text-3xl font-bold leading-tight tracking-tight text-[var(--color-text)] sm:text-4xl md:text-5xl"
      >
        Your home is smart. Your mirror isn&apos;t.
      </motion.h2>

      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {problems.map((p, i) => (
          <motion.div
            key={p.emoji}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.45, delay: i * 0.08 }}
            className="rounded-[var(--radius-card)] border border-red-500/25 bg-gradient-to-br from-red-500/[0.08] to-transparent p-6 backdrop-blur-xl shadow-[0_0_0_1px_rgba(239,68,68,0.06)]"
          >
            <span className="text-2xl" aria-hidden>
              {p.emoji}
            </span>
            <p className="mt-4 text-base leading-relaxed text-[var(--color-text-secondary)]">{p.text}</p>
          </motion.div>
        ))}
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
        className="mt-14 text-center font-display text-xl font-semibold text-[var(--color-primary)] sm:text-2xl"
      >
        M2C2 changes all of that.
      </motion.p>
    </section>
  );
}
