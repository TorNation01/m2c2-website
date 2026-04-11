"use client";

import { motion } from "framer-motion";

const items = [
  {
    quote:
      "I replaced my Echo Show and DAKboard with M2C2 and I am never going back. The face recognition is genuinely mind-blowing.",
    name: "James T.",
    place: "Brisbane",
    initials: "JT",
    color: "bg-blue-600 ring-blue-400/40",
  },
  {
    quote:
      "Set it up for my family on the weekend. My kids absolutely love Kids Mode. Worth every cent.",
    name: "Sarah M.",
    place: "Melbourne",
    initials: "SM",
    color: "bg-purple-600 ring-purple-400/40",
  },
  {
    quote: "Finally a smart mirror that actually works. Hey Piper has replaced half my Alexa usage.",
    name: "David K.",
    place: "Sydney",
    initials: "DK",
    color: "bg-emerald-600 ring-emerald-400/40",
  },
  {
    quote:
      "The gesture keyboard is a game changer. My whole family uses it without any issues.",
    name: "Lisa R.",
    place: "Perth",
    initials: "LR",
    color: "bg-rose-600 ring-rose-400/40",
  },
  {
    quote:
      "Set it up for both our living room and bedroom. The multi-mirror sync is seamless.",
    name: "Michael C.",
    place: "Adelaide",
    initials: "MC",
    color: "bg-amber-600 ring-amber-400/40",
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

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {items.map((t, i) => (
            <motion.blockquote
              key={t.initials}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: i * 0.05 }}
              className="flex flex-col rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--gradient-card)] p-6 backdrop-blur-xl"
              style={{ backgroundColor: "rgba(255,255,255,0.04)" }}
            >
              <div className="flex items-center gap-3">
                <span
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white ring-2 ${t.color}`}
                  aria-hidden
                >
                  {t.initials}
                </span>
                <div>
                  <p className="text-sm font-semibold text-[var(--color-text)]">{t.name}</p>
                  <p className="text-xs text-[var(--color-text-muted)]">{t.place}</p>
                </div>
              </div>
              <p className="mt-4 text-amber-400/90" aria-hidden>
                ★★★★★
              </p>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-[var(--color-text-secondary)] sm:text-[15px]">
                &ldquo;{t.quote}&rdquo;
              </p>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
