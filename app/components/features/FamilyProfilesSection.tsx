"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

const profiles = [
  { name: "Alex", theme: "from-blue-500/30 to-indigo-600/20", widgets: "Calendar · Commute" },
  { name: "Sam", theme: "from-fuchsia-500/25 to-purple-600/15", widgets: "Fitness · Music" },
  { name: "Kids", theme: "from-amber-400/30 to-orange-500/20", widgets: "Kids Mode · Chores" },
] as const;

const bullets = [
  "Recognises up to 8 family members",
  "Switches profile automatically on approach",
  "Personalised calendar, widgets and theme per person",
  "24-hour or 12-hour AM/PM clock per user — switches instantly when the profile changes",
  "Guest mode for visitors",
  "Kids profiles with separate Kids Mode",
  "All processing 100% local — no cloud face data",
] as const;

export function FamilyProfilesSection() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % profiles.length), 3200);
    return () => clearInterval(t);
  }, []);

  return (
    <section id="family" className="scroll-mt-24 border-b border-[var(--color-border)] py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:px-8">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          className="relative mx-auto w-full max-w-md lg:mx-0"
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-border-glow)] bg-gradient-to-br from-[#0c1220] to-[#05050f] p-6 shadow-[var(--shadow-glow)]">
            <div className="mb-4 flex justify-between text-xs text-[var(--color-text-muted)]">
              <span>Profile</span>
              <span className="rounded-full bg-[var(--color-success)]/20 px-2 py-0.5 text-[var(--color-success)]">
                Recognised
              </span>
            </div>
            <AnimatePresence mode="wait">
              <motion.div
                key={profiles[i]!.name}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35 }}
                className={`flex h-[calc(100%-2rem)] flex-col rounded-xl border border-white/10 bg-gradient-to-b p-5 ${profiles[i]!.theme}`}
              >
                <div className="h-14 w-14 rounded-full bg-white/25 ring-2 ring-white/40" />
                <p className="mt-4 font-display text-2xl font-bold text-white">Hi, {profiles[i]!.name}</p>
                <p className="mt-2 text-sm text-white/70">{profiles[i]!.widgets}</p>
                <div className="mt-auto space-y-2">
                  <div className="h-2 rounded-full bg-white/20" />
                  <div className="h-2 w-[80%] rounded-full bg-white/10" />
                </div>
              </motion.div>
            </AnimatePresence>
            <div className="pointer-events-none absolute -right-4 -top-4 h-24 w-24 rounded-full bg-[var(--color-primary)]/20 blur-2xl" />
          </div>
        </motion.div>

        <div>
          <motion.h2
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-3xl font-bold leading-tight tracking-tight text-[var(--color-text)] sm:text-4xl md:text-[2.75rem]"
          >
            M2C2 knows who you are before you say a word
          </motion.h2>
          <ul className="mt-8 space-y-4">
            {bullets.map((line, idx) => (
              <motion.li
                key={line}
                initial={{ opacity: 0, x: 12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.06 }}
                className="flex gap-3 text-base text-[var(--color-text-secondary)]"
              >
                <span className="mt-0.5 text-[var(--color-success)]">✓</span>
                {line}
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
