"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

function PulseBadge({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      className={`absolute z-20 whitespace-nowrap rounded-full border border-[var(--color-border-glow)] bg-[var(--color-bg-secondary)]/90 px-3 py-1.5 text-[11px] font-semibold text-[var(--color-text)] shadow-[0_0_20px_rgba(59,130,246,0.25)] backdrop-blur-md sm:text-xs ${className ?? ""}`}
      animate={{ scale: [1, 1.03, 1], boxShadow: ["0 0 16px rgba(59,130,246,0.2)", "0 0 28px rgba(59,130,246,0.45)", "0 0 16px rgba(59,130,246,0.2)"] }}
      transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
    >
      {children}
    </motion.div>
  );
}

export function HeroDeviceMockup() {
  const reduce = useReducedMotion();
  const [time, setTime] = useState("");
  const [temp, setTemp] = useState(22);

  useEffect(() => {
    const tick = () => {
      setTime(
        new Date().toLocaleTimeString("en-AU", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        })
      );
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => {
      setTemp((t) => (t === 22 ? 23 : t === 23 ? 21 : 22));
    }, 4500);
    return () => clearInterval(id);
  }, [reduce]);

  const widgetDelays = [0.2, 0.45, 0.7, 0.95, 1.15];

  return (
    <div className="relative mx-auto w-full max-w-[min(100%,420px)] lg:max-w-none">
      <PulseBadge className="-left-1 top-[8%] sm:-left-4">🎙️ Hey Piper</PulseBadge>
      <PulseBadge className="-right-1 top-[12%] sm:-right-2">👤 Face Recognition</PulseBadge>
      <PulseBadge className="-left-2 bottom-[28%] sm:-left-6">🏠 Smart Home</PulseBadge>
      <PulseBadge className="-right-2 bottom-[24%] sm:-right-4">📱 Mobile App</PulseBadge>

      <div className="mirror-reflect relative px-2 sm:px-0">
        <div
          className="relative mx-auto overflow-visible rounded-xl sm:rounded-2xl"
          style={{
            filter: "drop-shadow(0 0 32px rgba(59,130,246,0.35)) drop-shadow(0 0 80px rgba(59,130,246,0.15))",
          }}
        >
          <div className="rounded-xl border-[10px] border-[#0a0a12] bg-[#0a0a12] shadow-2xl sm:rounded-2xl sm:border-[12px]">
            <div className="overflow-hidden rounded-md bg-[#050508] sm:rounded-lg">
              <div className="relative aspect-video w-full">
                <div className="absolute inset-0 bg-gradient-to-br from-[#0c1528] via-[#070b14] to-[#05050f]" />

                <div className="relative flex h-full flex-col p-3 sm:p-4 md:p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-[10px] font-bold tracking-widest text-white/50 sm:text-xs">
                      M2C2
                    </span>
                    <div className="flex items-center gap-2 text-[10px] text-[var(--color-text-secondary)] sm:text-xs">
                      <motion.span key={time} initial={{ opacity: 0.5 }} animate={{ opacity: 1 }} className="tabular-nums font-medium text-white">
                        {time || "—:—"}
                      </motion.span>
                      <span className="hidden text-white/30 sm:inline">|</span>
                      <AnimatePresence mode="wait">
                        <motion.span
                          key={temp}
                          initial={{ opacity: 0, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -4 }}
                          transition={{ duration: 0.35 }}
                          className="font-medium text-[var(--color-accent)]"
                        >
                          Perth {temp}°
                        </motion.span>
                      </AnimatePresence>
                    </div>
                  </div>

                  <div className="mt-3 grid flex-1 grid-cols-12 gap-2 sm:mt-4 sm:gap-3">
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: widgetDelays[0], duration: 0.5 }}
                      className="col-span-7 rounded-lg border border-white/10 bg-white/[0.06] p-2 backdrop-blur-sm sm:p-3"
                    >
                      <p className="text-[9px] font-medium uppercase tracking-wider text-white/40 sm:text-[10px]">
                        Good afternoon
                      </p>
                      <p className="mt-1 font-display text-lg font-bold leading-none text-white sm:text-2xl">
                        Alex
                      </p>
                      <p className="mt-2 text-[10px] leading-snug text-[var(--color-text-secondary)] sm:text-xs">
                        3 events today · Bin night · Kids swimming 4pm
                      </p>
                    </motion.div>
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: widgetDelays[1], duration: 0.5 }}
                      className="col-span-5 rounded-lg border border-[var(--color-border-glow)]/40 bg-[var(--color-primary)]/10 p-2 sm:p-3"
                    >
                      <p className="text-[9px] font-medium text-[var(--color-primary)] sm:text-[10px]">Weather</p>
                      <p className="mt-2 font-display text-xl font-bold text-white sm:text-3xl">{temp}°</p>
                      <p className="text-[9px] text-white/50 sm:text-[10px]">Partly cloudy</p>
                    </motion.div>
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: widgetDelays[2], duration: 0.5 }}
                      className="col-span-4 rounded-lg border border-white/10 bg-white/[0.04] p-2 sm:p-3"
                    >
                      <p className="text-[9px] text-white/45 sm:text-[10px]">Home</p>
                      <div className="mt-2 space-y-1.5">
                        <div className="h-1.5 w-full rounded-full bg-emerald-500/40" />
                        <div className="h-1.5 w-[75%] rounded-full bg-white/10" />
                      </div>
                    </motion.div>
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: widgetDelays[3], duration: 0.5 }}
                      className="col-span-4 rounded-lg border border-white/10 bg-white/[0.04] p-2 sm:p-3"
                    >
                      <p className="text-[9px] text-white/45 sm:text-[10px]">Music</p>
                      <p className="mt-2 truncate text-[10px] font-medium text-white sm:text-xs">Spotify · Focus</p>
                    </motion.div>
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: widgetDelays[4], duration: 0.5 }}
                      className="col-span-4 rounded-lg border border-white/10 bg-gradient-to-br from-indigo-500/20 to-cyan-500/10 p-2 sm:p-3"
                    >
                      <p className="text-[9px] text-white/45 sm:text-[10px]">Hey Piper</p>
                      <p className="mt-2 text-[10px] text-white/80 sm:text-xs">“What’s on tonight?”</p>
                    </motion.div>
                  </div>
                </div>

                <div
                  className="pointer-events-none absolute inset-0 rounded-md ring-1 ring-inset ring-[var(--color-primary)]/25 sm:rounded-lg"
                  aria-hidden
                />
              </div>
            </div>
          </div>

          <div
            className="mx-auto mt-2 h-3 w-[42%] rounded-b-md bg-gradient-to-b from-[#1a1a24] to-[#0a0a10] sm:mt-3 sm:h-4"
            aria-hidden
          />
          <div
            className="mx-auto -mt-px h-2 w-[58%] rounded-b-lg bg-[#12121c]"
            aria-hidden
          />
        </div>
      </div>
    </div>
  );
}
