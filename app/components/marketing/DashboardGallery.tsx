"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { DashboardMockup, type DashboardTheme } from "./DashboardMockup";
import { cn } from "@/lib/cn";

const cards: { theme: DashboardTheme; caption: string; note: string }[] = [
  { theme: "dark", caption: "Dark theme", note: "Full grid, all widgets" },
  { theme: "light", caption: "Light theme", note: "Landscape · bright rooms" },
  { theme: "portrait", caption: "Portrait", note: "Tall panels & door installs" },
  { theme: "mountain", caption: "Custom background", note: "Photo wallpaper" },
  { theme: "paged", caption: "Small screen paged", note: "Clock page · swipe for more" },
  { theme: "kids", caption: "Kids Mode", note: "Colourful, family-safe" },
];

export function DashboardGallery() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="dashboard-gallery" className="scroll-mt-24 border-b border-[var(--color-border)] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-primary)]">Gallery</p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[var(--color-text)] sm:text-4xl md:text-[2.75rem]">
            Dashboard gallery
          </h2>
          <p className="mt-4 text-lg text-[var(--color-text-secondary)]">
            Illustrated previews — real device screenshots coming soon. Tap a card for a larger view.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((c, i) => (
            <motion.button
              key={c.caption}
              type="button"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              onClick={() => setOpen(i)}
              className="group text-left"
            >
              <div
                className={cn(
                  "overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-bg-secondary)] p-3 transition-transform duration-300",
                  "hover:scale-[1.02] hover:border-[var(--color-border-glow)] hover:shadow-[0_0_40px_rgba(56,189,248,0.15)]"
                )}
              >
                <DashboardMockup theme={c.theme} dense animateIn={false} />
                <p className="mt-3 text-center font-display text-sm font-bold text-[var(--color-text)]">{c.caption}</p>
                <p className="mt-1 text-center text-xs text-[var(--color-text-muted)]">{c.note}</p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {open !== null ? (
          <motion.div
            className="fixed inset-0 z-[90] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-3xl overflow-auto rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] p-4 shadow-[var(--shadow-glow)]"
            >
              <button
                type="button"
                onClick={() => setOpen(null)}
                className="absolute right-3 top-3 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-1 text-sm font-medium text-[var(--color-text)] hover:border-[var(--color-primary)]"
              >
                Close
              </button>
              <DashboardMockup theme={cards[open]!.theme} animateIn={false} />
              <p className="mt-4 text-center font-display text-lg font-bold text-[var(--color-text)]">
                {cards[open]!.caption}
              </p>
              <p className="mt-1 text-center text-sm text-[var(--color-text-secondary)]">{cards[open]!.note}</p>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
