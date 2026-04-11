"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/cn";

export type DashboardTheme =
  | "dark"
  | "light"
  | "portrait"
  | "mountain"
  | "paged"
  | "kids";

type Props = {
  theme?: DashboardTheme;
  className?: string;
  /** Smaller padding/widgets for gallery cards */
  dense?: boolean;
  /** Hide outer glow wrapper (when nested) */
  noGlow?: boolean;
  /** Animated entrance */
  animateIn?: boolean;
};

const themeShell: Record<DashboardTheme, string> = {
  dark: "from-[#070b14] via-[#0c1424] to-[#050508]",
  light: "from-slate-100 via-slate-50 to-white text-slate-900",
  portrait: "from-[#0a0f1c] via-[#121a2e] to-[#06080f]",
  mountain: "from-slate-900/90 via-slate-800/80 to-slate-900/90",
  paged: "from-[#080c16] via-[#0e1528] to-[#05060c]",
  kids: "from-fuchsia-900/40 via-violet-900/35 to-cyan-900/30",
};

const accent = "text-[#38bdf8]";
const accentBorder = "border-[#38bdf8]/35";
const glow = "shadow-[0_0_40px_rgba(56,189,248,0.15),inset_0_0_60px_rgba(56,189,248,0.04)]";

export function DashboardMockup({
  theme = "dark",
  className,
  dense = false,
  noGlow = false,
  animateIn = true,
}: Props) {
  const isLight = theme === "light";
  const text = isLight ? "text-slate-800" : "text-white/95";
  const muted = isLight ? "text-slate-500" : "text-white/55";
  const cardBg = isLight ? "bg-white/80 border-slate-200/80" : "bg-white/[0.06] border-white/[0.1]";
  const kidsMode = theme === "kids";

  const inner = (
    <div
      className={cn(
        "relative flex h-full min-h-[140px] flex-col overflow-hidden rounded-xl border bg-gradient-to-br p-3 sm:p-4",
        accentBorder,
        themeShell[theme],
        kidsMode && "border-fuchsia-400/40",
        dense && "min-h-[120px] p-2 sm:p-3",
        theme === "mountain" && "bg-[url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 400 200%22%3E%3Cdefs%3E%3ClinearGradient id=%22m%22 x1=%220%22 y1=%220%22 x2=%221%22 y2=%221%22%3E%3Cstop stop-color=%22%23475569%22/%3E%3Cstop offset=%221%22 stop-color=%22%231e293b%22/%3E%3C/linearGradient%3E%3C/defs%3E%3Cpath fill=%22url(%23m)%22 d=%22M0 120 L80 60 L160 100 L240 40 L320 90 L400 50 L400 200 L0 200 Z%22/%3E%3C/svg%3E')] bg-cover bg-bottom",
        className
      )}
    >
      {theme === "mountain" ? (
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
      ) : null}

      <div className={cn("relative z-[1] grid flex-1 grid-cols-12 gap-2 sm:gap-3", theme === "paged" && "grid-cols-6")}>
        {/* Clock */}
        <motion.div
          initial={animateIn ? { opacity: 0, y: 8 } : undefined}
          whileInView={animateIn ? { opacity: 1, y: 0 } : undefined}
          viewport={{ once: true, margin: "-20px" }}
          className={cn(
            "col-span-5 rounded-lg border p-2 sm:col-span-4 sm:p-3",
            cardBg,
            theme === "paged" && "col-span-6",
            kidsMode && "border-amber-300/40 bg-amber-400/10"
          )}
        >
          <p className={cn("text-[9px] font-medium uppercase tracking-wider sm:text-[10px]", muted)}>Clock</p>
          <div className="mt-1 flex items-baseline gap-1">
            <span className={cn("font-display text-xl font-bold tabular-nums sm:text-2xl", text, kidsMode && "text-amber-100")}>
              9:41
            </span>
            <span className={cn("text-xs", muted)}>AM</span>
          </div>
          <div className="relative mx-auto mt-2 h-10 w-10 sm:h-12 sm:w-12">
            <svg viewBox="0 0 100 100" className="h-full w-full text-[#38bdf8]">
              <circle cx="50" cy="50" r="46" fill="none" stroke="currentColor" strokeOpacity="0.25" strokeWidth="2" />
              <g transform="translate(50 50)">
                <g className="animate-m2c2-seconds origin-center">
                  <line x1="0" y1="0" x2="0" y2="-24" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                </g>
              </g>
              <line
                x1="50"
                y1="50"
                x2="68"
                y2="50"
                stroke="currentColor"
                strokeOpacity="0.85"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </motion.div>

        {/* Weather */}
        <motion.div
          initial={animateIn ? { opacity: 0, y: 8 } : undefined}
          whileInView={animateIn ? { opacity: 1, y: 0 } : undefined}
          viewport={{ once: true }}
          transition={{ delay: 0.05 }}
          className={cn("col-span-4 rounded-lg border p-2 sm:col-span-4 sm:p-3", cardBg, theme === "paged" && "hidden")}
        >
          <p className={cn("text-[9px] font-medium uppercase tracking-wider sm:text-[10px]", muted)}>Weather</p>
          <div className="mt-1 flex items-center gap-2">
            <span className="text-2xl" aria-hidden>
              ☀️
            </span>
            <div>
              <p className={cn("font-display text-lg font-bold text-[#38bdf8]", kidsMode && "text-pink-300")}>24°</p>
              <p className={cn("text-[10px]", muted)}>Perth</p>
            </div>
          </div>
        </motion.div>

        {/* Calendar */}
        <motion.div
          initial={animateIn ? { opacity: 0, y: 8 } : undefined}
          whileInView={animateIn ? { opacity: 1, y: 0 } : undefined}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className={cn(
            "col-span-3 rounded-lg border p-2 sm:col-span-4 sm:p-3",
            cardBg,
            theme === "paged" && "col-span-6 row-start-2"
          )}
        >
          <p className={cn("text-[9px] font-medium uppercase tracking-wider sm:text-[10px]", muted)}>Today</p>
          <ul className={cn("mt-1 space-y-1 text-[10px] sm:text-xs", text)}>
            <li className="flex gap-1">
              <span className={accent}>•</span> School pickup 3pm
            </li>
            <li className="flex gap-1">
              <span className={accent}>•</span> Dentist
            </li>
          </ul>
        </motion.div>
      </div>

      {/* News ticker */}
      <div
        className={cn(
          "relative z-[1] mt-2 flex items-center overflow-hidden rounded-md border border-[#38bdf8]/20 bg-black/30 py-1.5 pl-2",
          isLight && "border-slate-300/60 bg-slate-100/90",
          kidsMode && "border-fuchsia-400/30 bg-fuchsia-950/40"
        )}
      >
        <span className="shrink-0 pr-2 text-[9px] font-bold uppercase tracking-wider text-[#38bdf8]">News</span>
        <div className="min-w-0 flex-1 overflow-hidden">
          <p
            className={cn(
              "inline-block whitespace-nowrap text-[10px] animate-home-marquee sm:text-[11px]",
              isLight ? "text-slate-700" : "text-white/80"
            )}
          >
            Local: Perth Festival this weekend · Markets in Fremantle · Piper: ask me anything about your day
          </p>
        </div>
      </div>
    </div>
  );

  if (noGlow) return inner;

  return (
    <div className={cn("rounded-2xl border border-white/[0.08] p-1", glow, accentBorder)}>
      {inner}
    </div>
  );
}
