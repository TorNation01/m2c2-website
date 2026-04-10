"use client";

import { motion } from "framer-motion";

const steps = [
  {
    n: 1,
    title: "Choose Your Kit",
    body: "Select the M2C2 starter kit or source your own hardware. Everything you need is in one box.",
    visual: "kit",
  },
  {
    n: 2,
    title: "Set Up in Minutes",
    body: "Flash the SD card, power on and follow the setup wizard. No technical knowledge required. Up and running in 15 minutes.",
    visual: "setup",
  },
  {
    n: 3,
    title: "Add Your Family",
    body: "Create profiles for each family member. M2C2 learns everyone's face and switches automatically.",
    visual: "family",
  },
  {
    n: 4,
    title: "Make It Yours",
    body: "Choose your theme, connect your calendars and smart home, install addons and customise everything.",
    visual: "custom",
  },
] as const;

function StepVisual({ type }: { type: (typeof steps)[number]["visual"] }) {
  if (type === "kit") {
    return (
      <div className="flex h-36 items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br from-[var(--color-primary)]/15 to-transparent p-4 sm:h-40">
        <div className="flex gap-2">
          <div className="h-24 w-16 rounded-lg border border-white/15 bg-black/40 shadow-inner" />
          <div className="flex flex-col justify-center gap-2">
            <div className="h-2 w-20 rounded bg-white/20" />
            <div className="h-2 w-14 rounded bg-white/10" />
            <div className="h-8 w-20 rounded-md border border-[var(--color-border-glow)] bg-[var(--color-primary)]/20" />
          </div>
        </div>
      </div>
    );
  }
  if (type === "setup") {
    return (
      <div className="flex h-36 flex-col justify-center gap-2 rounded-xl border border-white/10 bg-[#070b14] p-4 sm:h-40">
        <div className="mx-auto h-2 w-[75%] rounded bg-white/10" />
        {[1, 2, 3].map((i) => (
          <div key={i} className="flex items-center gap-2">
            <div className="h-6 w-6 rounded-full bg-[var(--color-primary)]/30 text-center text-[10px] leading-6 text-white">
              {i}
            </div>
            <div className="h-2 flex-1 rounded bg-white/10" />
          </div>
        ))}
      </div>
    );
  }
  if (type === "family") {
    return (
      <div className="flex h-36 items-center justify-center gap-3 rounded-xl border border-white/10 bg-gradient-to-br from-indigo-500/10 to-transparent sm:h-40">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-white/5"
          >
            <div className="h-8 w-8 rounded-full bg-gradient-to-br from-[var(--color-primary)]/50 to-cyan-500/30" />
          </div>
        ))}
      </div>
    );
  }
  return (
    <div className="flex h-36 items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br from-cyan-500/10 to-transparent sm:h-40">
      <div className="grid w-full max-w-[200px] grid-cols-2 gap-2 p-3">
        <div className="col-span-2 h-8 rounded-lg bg-[var(--color-primary)]/25" />
        <div className="h-12 rounded-lg bg-white/10" />
        <div className="h-12 rounded-lg bg-white/10" />
      </div>
    </div>
  );
}

export function HomeHowItWorks() {
  return (
    <section className="border-t border-[var(--color-border)] bg-[var(--color-bg)] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center font-display text-3xl font-bold text-[var(--color-text)] sm:text-4xl md:text-5xl"
        >
          How it works
        </motion.h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-lg text-[var(--color-text-secondary)]">
          From box to brilliant wall — four clear steps.
        </p>

        <div className="relative mt-16">
          <div
            className="absolute left-[1.25rem] top-4 hidden h-[calc(100%-2rem)] w-px bg-gradient-to-b from-[var(--color-primary)]/60 via-[var(--color-border)] to-[var(--color-primary)]/30 lg:left-1/2 lg:block lg:-translate-x-1/2"
            aria-hidden
          />

          <ol className="space-y-14 lg:space-y-20">
            {steps.map((step, i) => (
              <motion.li
                key={step.n}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: i * 0.05 }}
                className={`relative grid gap-8 lg:grid-cols-2 lg:gap-12 ${i % 2 === 1 ? "lg:text-right" : ""}`}
              >
                <div className={`flex gap-6 lg:items-center ${i % 2 === 1 ? "lg:order-2 lg:flex-row-reverse" : ""}`}>
                  <div
                    className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-[var(--color-primary)] bg-[var(--color-bg-secondary)] font-display text-sm font-bold text-[var(--color-primary)] shadow-[0_0_24px_rgba(59,130,246,0.35)]"
                    aria-hidden
                  >
                    {step.n}
                  </div>
                  <div className={i % 2 === 1 ? "lg:text-right" : ""}>
                    <h3 className="font-display text-xl font-bold text-[var(--color-text)] sm:text-2xl">{step.title}</h3>
                    <p className="mt-3 text-base leading-relaxed text-[var(--color-text-secondary)]">{step.body}</p>
                  </div>
                </div>
                <div className={i % 2 === 1 ? "lg:order-1" : ""}>
                  <StepVisual type={step.visual} />
                  <p className="mt-2 text-center text-[10px] uppercase tracking-wider text-[var(--color-text-muted)]">
                    {step.visual === "kit" && "Kit preview"}
                    {step.visual === "setup" && "Setup wizard"}
                    {step.visual === "family" && "Family profiles"}
                    {step.visual === "custom" && "Dashboard customisation"}
                  </p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
