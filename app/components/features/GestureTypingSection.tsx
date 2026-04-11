"use client";

import { motion } from "framer-motion";

const features = [
  "Swipe typing — draw words across keys",
  "Smart word suggestions",
  "Voice input (Hey Piper)",
  "Full emoji keyboard",
  "Auto-correct tuned for mirror distance",
];

export function GestureTypingSection() {
  return (
    <section id="gesture-keyboard" className="scroll-mt-24 border-b border-[var(--color-border)] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            className="relative mx-auto w-full max-w-lg"
          >
            <div className="rounded-2xl border border-[#38bdf8]/30 bg-gradient-to-b from-[#0a1020] to-[#050508] p-4 shadow-[0_0_48px_rgba(56,189,248,0.12)]">
              <p className="text-center text-[10px] font-semibold uppercase tracking-wider text-[#38bdf8]/80">
                On-screen keyboard
              </p>
              <svg viewBox="0 0 320 200" className="mt-3 h-auto w-full" aria-hidden>
                <defs>
                  <linearGradient id="swipeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.2" />
                    <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.95" />
                  </linearGradient>
                </defs>
                {/* keys grid simplified */}
                {Array.from({ length: 30 }).map((_, i) => {
                  const row = Math.floor(i / 10);
                  const col = i % 10;
                  return (
                    <rect
                      key={i}
                      x={8 + col * 30.5}
                      y={12 + row * 44}
                      width={28}
                      height={38}
                      rx={6}
                      fill="rgba(255,255,255,0.06)"
                      stroke="rgba(56,189,248,0.15)"
                      strokeWidth={1}
                    />
                  );
                })}
                <path
                  d="M 24 120 Q 90 40 160 88 T 290 56"
                  fill="none"
                  stroke="url(#swipeGrad)"
                  strokeWidth={3.5}
                  strokeLinecap="round"
                  className="animate-m2c2-swipe-trail"
                />
              </svg>
              <p className="mt-2 text-center text-xs text-white/50">Trace “hello” in one fluid motion</p>
            </div>
          </motion.div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-primary)]">
              Touch &amp; type
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[var(--color-text)] sm:text-4xl md:text-[2.5rem]">
              Type naturally with gesture typing
            </h2>
            <p className="mt-4 text-lg text-[var(--color-text-secondary)]">
              A full swipe keyboard is built into M2C2 — no sideloading third-party IMEs. Works like{" "}
              <span className="font-semibold text-[var(--color-text)]">SwiftKey</span> — built right in for searches,
              passwords, and quick replies at arm&apos;s length.
            </p>
            <ul className="mt-8 space-y-3">
              {features.map((f) => (
                <li key={f} className="flex gap-3 text-[var(--color-text-secondary)]">
                  <span className="mt-0.5 text-[var(--color-success)]">✓</span>
                  <span>{f}</span>
                </li>
              ))}
            </ul>
            <p className="mt-8 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 text-sm font-medium text-[var(--color-text)]">
              Works like SwiftKey — built right in.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
