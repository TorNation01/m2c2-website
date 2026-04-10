"use client";

import { motion } from "framer-motion";

const features = [
  "Recognises your face and switches to your profile",
  "Greets you by name and shows your day",
  'Responds to "Hey Piper" voice commands',
  "Controls your smart home with a touch or your voice",
  "Keeps the whole family organised and connected",
  "Turns off and becomes a photo frame when you leave",
] as const;

export function HomeSolution() {
  return (
    <section className="border-y border-[var(--color-border)] bg-[var(--color-bg-secondary)] py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:gap-20 lg:px-8">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--color-accent)]">Meet M2C2</p>
          <h2 className="mt-4 font-display text-3xl font-bold leading-[1.1] tracking-tight text-[var(--color-text)] sm:text-4xl md:text-5xl lg:text-[3.25rem]">
            The smart mirror that actually knows you
          </h2>
        </div>

        <ul className="space-y-4">
          {features.map((line, i) => (
            <motion.li
              key={line}
              initial={{ opacity: 0, x: 16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="flex gap-3 text-base text-[var(--color-text-secondary)] sm:text-lg"
            >
              <span className="mt-0.5 shrink-0 text-[var(--color-success)]" aria-hidden>
                ✓
              </span>
              <span>{line}</span>
            </motion.li>
          ))}
        </ul>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.55 }}
        className="mx-auto mt-16 max-w-5xl px-4 sm:px-6 lg:px-8"
      >
        <div className="relative overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-border-glow)] bg-gradient-to-br from-[#0a1020] to-[#05050f] p-8 shadow-[var(--shadow-glow)] sm:p-12">
          <p className="text-center text-xs font-medium uppercase tracking-wider text-[var(--color-text-muted)]">
            Family recognition — illustrated
          </p>
          <div className="mx-auto mt-8 flex max-w-lg items-end justify-center gap-4 sm:gap-8">
            {[
              { label: "Dad", c: "from-blue-500/40 to-blue-600/20" },
              { label: "Mum", c: "from-fuchsia-500/35 to-purple-600/20", tall: true },
              { label: "Kids", c: "from-cyan-500/35 to-teal-600/20" },
            ].map((person) => (
              <div key={person.label} className="flex flex-col items-center gap-2">
                <div
                  className={`flex w-16 flex-col items-center justify-end rounded-2xl border border-white/10 bg-gradient-to-b ${person.c} sm:w-20 ${person.tall ? "h-36 sm:h-44" : "h-28 sm:h-36"}`}
                >
                  <div className="mb-3 h-10 w-10 rounded-full bg-white/20 ring-2 ring-[var(--color-primary)]/50 sm:h-12 sm:w-12" />
                </div>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
                  {person.label}
                </span>
              </div>
            ))}
          </div>
          <div className="mx-auto mt-6 flex max-w-md items-center justify-center gap-2 rounded-full border border-[var(--color-border-glow)]/50 bg-black/30 px-4 py-2 text-xs text-[var(--color-text-secondary)] backdrop-blur-sm">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[var(--color-success)]" aria-hidden />
            Profiles switch automatically when M2C2 sees you
          </div>
        </div>
      </motion.div>
    </section>
  );
}
