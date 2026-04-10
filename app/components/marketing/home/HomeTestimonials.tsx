"use client";

import { motion } from "framer-motion";

const items = [
  {
    quote:
      "I replaced my Echo Show and DAKboard with M2C2 and I am never going back. The face recognition is genuinely mind-blowing.",
    name: "James T.",
    place: "Brisbane",
  },
  {
    quote:
      "Set it up for my family on the weekend. My kids absolutely love Kids Mode. Worth every cent.",
    name: "Sarah M.",
    place: "Melbourne",
  },
  {
    quote: "Finally a smart mirror that actually works. Hey Piper has replaced half my Alexa usage.",
    name: "David K.",
    place: "Sydney",
  },
] as const;

export function HomeTestimonials() {
  return (
    <section className="border-t border-[var(--color-border)] bg-[var(--color-bg-secondary)] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center font-display text-3xl font-bold text-[var(--color-text)] sm:text-4xl md:text-5xl"
        >
          What early users are saying
        </motion.h2>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {items.map((t, i) => (
            <motion.blockquote
              key={t.name}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: i * 0.06 }}
              className="rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--gradient-card)] p-6 backdrop-blur-xl"
              style={{ backgroundColor: "rgba(255,255,255,0.04)" }}
            >
              <p className="text-amber-400/90" aria-hidden>
                ★★★★★
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[var(--color-text-secondary)] sm:text-base">
                &ldquo;{t.quote}&rdquo;
              </p>
              <footer className="mt-6 text-sm font-semibold text-[var(--color-text)]">
                — {t.name}, {t.place}
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
