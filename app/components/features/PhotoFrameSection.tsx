"use client";

import { motion } from "framer-motion";

const slides = [
  { from: "from-sky-600/50", to: "to-indigo-900/40", label: "Coast" },
  { from: "from-rose-500/40", to: "to-orange-600/30", label: "Sunset" },
  { from: "from-emerald-600/45", to: "to-teal-900/40", label: "Bush" },
  { from: "from-violet-600/40", to: "to-fuchsia-800/30", label: "City" },
] as const;

export function PhotoFrameSection() {
  return (
    <section id="photo-frame" className="scroll-mt-24 border-b border-[var(--color-border)] bg-black py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center font-display text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl"
        >
          Beautiful when you&apos;re not using it
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.05 }}
          className="mx-auto mt-4 max-w-2xl text-center text-lg text-white/65"
        >
          When the house quiets down, M2C2 becomes a cinematic photo frame. Upload albums from the mobile app — Ken
          Burns motion keeps every image feeling alive.
        </motion.p>
      </div>

      <div className="mt-14 w-full overflow-x-auto overflow-y-hidden pb-4 [scrollbar-width:thin]">
        <div className="flex w-max gap-4 px-4 sm:gap-6 sm:px-8 md:px-12 lg:px-[max(2rem,calc((100vw-80rem)/2+1rem))]">
          {slides.map((s, i) => (
            <motion.figure
              key={s.label}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="relative h-[min(52vh,420px)] w-[min(85vw,640px)] shrink-0 overflow-hidden rounded-2xl border border-white/10 shadow-[0_0_60px_rgba(59,130,246,0.15)]"
            >
              <div
                className={`absolute inset-[-8%] bg-gradient-to-br ${s.from} ${s.to} animate-ken-burns`}
                style={{ willChange: "transform" }}
              />
              <figcaption className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4 text-sm font-medium text-white/90">
                {s.label} · illustrative preview
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
