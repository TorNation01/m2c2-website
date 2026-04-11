"use client";

import { motion } from "framer-motion";
import { DashboardMockup } from "./DashboardMockup";
import { cn } from "@/lib/cn";

type Size = "small" | "medium" | "large";

const configs: {
  id: Size;
  label: string;
  sub: string;
  aspect: string;
  theme: "paged" | "dark" | "dark";
}[] = [
  {
    id: "small",
    label: '4" bedside',
    sub: "Paged · clock / weather / calendar",
    aspect: "aspect-[9/16] max-w-[120px]",
    theme: "paged",
  },
  {
    id: "medium",
    label: '15" desk',
    sub: "Compact multi-widget",
    aspect: "aspect-[16/10] max-w-[200px]",
    theme: "dark",
  },
  {
    id: "large",
    label: '32" mirror',
    sub: "Full grid layout",
    aspect: "aspect-video max-w-[280px]",
    theme: "dark",
  },
];

export function ScreenSizeMockups({ className }: { className?: string }) {
  return (
    <div className={cn("grid gap-8 md:grid-cols-3 md:gap-6", className)}>
      {configs.map((c, i) => (
        <motion.div
          key={c.id}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ delay: i * 0.08 }}
          className="flex flex-col items-center text-center"
        >
          <div
            className={cn(
              "relative w-full rounded-xl border border-[#38bdf8]/25 bg-black/40 p-2 shadow-[0_0_32px_rgba(56,189,248,0.12)]",
              c.aspect
            )}
          >
            <div className="flex min-h-[168px] w-full flex-col overflow-hidden rounded-lg">
              <DashboardMockup
                theme={c.theme}
                dense
                noGlow
                animateIn={false}
                className="min-h-[160px] flex-1 rounded-lg"
              />
            </div>
            <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 rounded-full border border-white/10 bg-[#0a0f18] px-2 py-0.5 text-[9px] font-medium text-white/70">
              Swipe →
            </span>
          </div>
          <h3 className="mt-6 font-display text-lg font-bold text-[var(--color-text)]">{c.label}</h3>
          <p className="mt-1 max-w-[14rem] text-sm text-[var(--color-text-secondary)]">{c.sub}</p>
        </motion.div>
      ))}
    </div>
  );
}
