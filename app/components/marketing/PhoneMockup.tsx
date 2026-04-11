"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/cn";

type Tab = "list" | "controls" | "photos";

const tabs: { id: Tab; label: string }[] = [
  { id: "list", label: "List" },
  { id: "controls", label: "Controls" },
  { id: "photos", label: "Photos" },
];

export function PhoneMockup({ className }: { className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      className={cn("mx-auto w-full max-w-[220px]", className)}
    >
      <div className="rounded-[2rem] border border-white/15 bg-gradient-to-b from-slate-800 to-slate-950 p-2 shadow-[0_24px_80px_rgba(0,0,0,0.55),0_0_0_1px_rgba(56,189,248,0.12)]">
        <div className="relative overflow-hidden rounded-[1.65rem] bg-[#070b12]">
          {/* notch */}
          <div className="mx-auto mt-2 h-5 w-24 rounded-full bg-black/80" aria-hidden />
          <div className="px-3 pb-4 pt-3">
            <p className="text-center text-[10px] font-bold uppercase tracking-[0.2em] text-[#38bdf8]/90">M2C2</p>
            <p className="text-center text-[9px] text-white/45">Mobile companion</p>
            <div className="mt-3 flex gap-1 rounded-lg bg-white/5 p-0.5">
              {tabs.map((t) => (
                <span
                  key={t.id}
                  className={cn(
                    "flex-1 rounded-md py-1.5 text-center text-[9px] font-semibold",
                    t.id === "list" ? "bg-[#38bdf8]/25 text-[#7dd3fc]" : "text-white/50"
                  )}
                >
                  {t.label}
                </span>
              ))}
            </div>
            <div className="mt-3 space-y-2 rounded-lg border border-white/10 bg-white/[0.04] p-2">
              {["Milk", "Bread", "Bananas", "Coffee pods"].map((item, i) => (
                <div key={item} className="flex items-center gap-2 text-[11px] text-white/85">
                  <span className="flex h-4 w-4 items-center justify-center rounded border border-[#38bdf8]/40 text-[9px] text-[#38bdf8]">
                    {i < 2 ? "✓" : ""}
                  </span>
                  {item}
                </div>
              ))}
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <div className="rounded-lg border border-white/10 bg-gradient-to-br from-[#38bdf8]/15 to-transparent p-2 text-center">
                <p className="text-[9px] text-white/50">Living room</p>
                <p className="mt-1 text-lg font-bold text-[#38bdf8]">22°</p>
              </div>
              <div className="rounded-lg border border-white/10 bg-gradient-to-br from-violet-500/15 to-transparent p-2 text-center">
                <p className="text-[9px] text-white/50">Scene</p>
                <p className="mt-1 text-[10px] font-semibold text-white/90">Movie night</p>
              </div>
            </div>
            <div className="mt-3 flex gap-1 overflow-hidden rounded-lg">
              {[1, 2, 3].map((n) => (
                <div
                  key={n}
                  className="h-12 flex-1 rounded-md bg-gradient-to-br from-slate-600/50 to-slate-800/80 ring-1 ring-white/10"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
