"use client";

import { motion } from "framer-motion";

const screens = [
  { title: "Remote control", hint: "Scenes & power" },
  { title: "Photos", hint: "Push to frame" },
  { title: "Notes", hint: "Household board" },
  { title: "Shopping", hint: "Shared lists" },
] as const;

export function MobileCompanionSection() {
  return (
    <section id="mobile" className="scroll-mt-24 border-b border-[var(--color-border)] py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:px-8">
        <motion.div
          initial={{ opacity: 0, x: -14 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="order-2 lg:order-1"
        >
          <h2 className="font-display text-3xl font-bold leading-tight tracking-tight text-[var(--color-text)] sm:text-4xl md:text-[2.75rem]">
            Your mirror in your pocket
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-[var(--color-text-secondary)]">
            The companion app keeps you connected when you&apos;re not at the wall — queue media, upload memories, tweak
            layouts, and approve what the kids see.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="order-1 flex justify-center lg:order-2 lg:justify-end"
        >
          <div className="relative">
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="relative w-[min(100%,280px)] rounded-[2.2rem] border-[10px] border-[#1a1a24] bg-[#1a1a24] shadow-[0_32px_80px_-12px_rgba(59,130,246,0.35)]"
            >
              <div className="overflow-hidden rounded-[1.35rem] bg-[#070b14]">
                <div className="flex items-center justify-between px-4 py-2 text-[10px] text-white/40">
                  <span>9:41</span>
                  <div className="flex gap-1">
                    <span className="h-2 w-4 rounded-sm bg-white/20" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2 p-3 pb-6">
                  {screens.map((s, i) => (
                    <motion.div
                      key={s.title}
                      initial={{ opacity: 0, scale: 0.95 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.08 }}
                      className="aspect-[4/5] rounded-lg border border-white/10 bg-gradient-to-b from-[var(--color-primary)]/15 to-white/[0.03] p-2"
                    >
                      <div className="h-8 w-full rounded bg-white/10" />
                      <p className="mt-2 text-[10px] font-semibold text-white">{s.title}</p>
                      <p className="text-[9px] text-white/45">{s.hint}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
            <div className="pointer-events-none absolute -z-10 left-1/2 top-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--color-primary)]/20 blur-3xl" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
