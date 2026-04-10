"use client";

import { motion } from "framer-motion";

const grid = [
  "Educational games, spelling, maths challenges",
  "Screen time management",
  "Chore tracker with rewards",
  "Bedtime mode",
  "Age-appropriate Piper",
  "Parent PIN protection",
] as const;

export function KidsModeSection() {
  return (
    <section
      id="kids"
      className="scroll-mt-24 border-b border-[var(--color-border)] bg-gradient-to-br from-amber-500/[0.12] via-fuchsia-500/[0.08] to-cyan-500/[0.1] py-20 sm:py-28"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:px-8">
        <motion.div
          initial={{ opacity: 0, x: -18 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative mx-auto w-full max-w-md"
        >
          <div className="rounded-[var(--radius-card)] border border-white/20 bg-white/10 p-6 shadow-xl backdrop-blur-md">
            <div className="flex items-center gap-3 rounded-xl bg-gradient-to-r from-amber-400/40 to-orange-500/30 p-4">
              <span className="text-3xl" aria-hidden>
                🌈
              </span>
              <div>
                <p className="font-display text-lg font-bold text-white">Kids Mode</p>
                <p className="text-sm text-white/80">Learning · Safe · Fun</p>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2">
              {["Maths", "Spelling", "Stars", "Timer"].map((label) => (
                <div
                  key={label}
                  className="rounded-lg border border-white/15 bg-white/10 py-6 text-center text-sm font-semibold text-white"
                >
                  {label}
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        <div>
          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-3xl font-bold leading-tight text-white drop-shadow-sm sm:text-4xl md:text-[2.75rem]"
          >
            A mirror built for little ones too
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.05 }}
            className="mt-4 text-lg text-white/85"
          >
            Bright palettes, gentle motion, and guardrails parents control — without dumbing down the experience.
          </motion.p>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {grid.map((item, i) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04 }}
                className="rounded-xl border border-white/15 bg-black/20 px-4 py-3 text-sm font-medium text-white/95 backdrop-blur-sm"
              >
                {item}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
