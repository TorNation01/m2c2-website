"use client";

import { motion } from "framer-motion";

const guarantees = [
  { icon: "🔒", text: "All processing runs on your Pi at home" },
  { icon: "🚫", text: "Zero data sent to the cloud" },
  { icon: "👤", text: "Face recognition never leaves your network" },
  { icon: "🎙️", text: "Voice processed locally with Whisper AI" },
  { icon: "🔑", text: "Your API keys stay on your device" },
  { icon: "🛡️", text: "Military-grade local network security" },
] as const;

function HouseShieldVisual() {
  return (
    <div className="relative mx-auto flex h-72 w-full max-w-sm items-center justify-center sm:h-80">
      <motion.div
        className="absolute inset-0 rounded-full bg-[var(--color-primary)]/10 blur-3xl"
        animate={{ scale: [1, 1.08, 1], opacity: [0.4, 0.65, 0.4] }}
        transition={{ duration: 6, repeat: Infinity }}
      />
      <svg viewBox="0 0 200 200" className="relative z-[1] h-full w-full max-w-[220px] text-[var(--color-text)]" aria-hidden>
        <defs>
          <linearGradient id="feat-shield" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.6" />
          </linearGradient>
        </defs>
        <path
          d="M100 28 L158 52 V102 C158 138 130 168 100 178 C70 168 42 138 42 102 V52 Z"
          fill="none"
          stroke="url(#feat-shield)"
          strokeWidth="2.5"
          className="opacity-90"
        />
        <path
          d="M72 88 L92 108 L132 72"
          fill="none"
          stroke="url(#feat-shield)"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="58" y="118" width="84" height="44" rx="6" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.12)" />
        <rect x="70" y="130" width="20" height="20" rx="2" fill="rgba(59,130,246,0.35)" />
        <rect x="98" y="130" width="32" height="8" rx="2" fill="rgba(255,255,255,0.15)" />
        <rect x="98" y="144" width="24" height="6" rx="2" fill="rgba(255,255,255,0.08)" />
      </svg>
    </div>
  );
}

export function PrivacySection() {
  return (
    <section
      id="privacy"
      className="scroll-mt-24 border-b border-[var(--color-border)] bg-[var(--color-bg-secondary)] py-20 sm:py-28"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:px-8">
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="flex justify-center lg:justify-start"
        >
          <HouseShieldVisual />
        </motion.div>
        <div>
          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-3xl font-bold leading-tight tracking-tight text-[var(--color-text)] sm:text-4xl md:text-[2.75rem]"
          >
            Your home. Your data. Full stop.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.05 }}
            className="mt-4 text-lg text-[var(--color-text-secondary)]"
          >
            M2C2 is designed for households who want magic without surveillance capitalism. The cloud never sees your
            face, your voice, or your routines.
          </motion.p>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2">
            {guarantees.map((g, i) => (
              <motion.li
                key={g.text}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04 }}
                className="flex gap-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 text-sm text-[var(--color-text-secondary)]"
              >
                <span className="text-lg" aria-hidden>
                  {g.icon}
                </span>
                <span>{g.text}</span>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
