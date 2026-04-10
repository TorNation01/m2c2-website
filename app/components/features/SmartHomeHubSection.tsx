"use client";

import { motion } from "framer-motion";

const platforms = [
  { name: "Philips Hue", abbr: "Hue" },
  { name: "Tuya / Smart Life", abbr: "Tuya" },
  { name: "Home Assistant", abbr: "HA" },
  { name: "MQTT", abbr: "MQTT" },
  { name: "Google Home", abbr: "Google" },
] as const;

const features = [
  "Trigger scenes with one tap or a single phrase",
  "Automations that follow sunrise, presence, and routines",
  "Per-room control: lights, blinds, climate, locks",
] as const;

export function SmartHomeHubSection() {
  return (
    <section
      id="smart-home"
      className="scroll-mt-24 border-b border-[var(--color-border)] bg-gradient-to-b from-[#050510] via-[#070b18] to-[#030308] py-20 sm:py-28"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:px-8">
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          className="order-2 lg:order-1"
        >
          <h2 className="font-display text-3xl font-bold leading-tight tracking-tight text-[var(--color-text)] sm:text-4xl md:text-[2.75rem]">
            One mirror. Every device.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-[var(--color-text-secondary)]">
            M2C2 sits at the centre of your install — not another siloed app. Wire in the platforms you already trust and
            orchestrate the whole house from glass.
          </p>
          <ul className="mt-8 space-y-3">
            {features.map((f, i) => (
              <motion.li
                key={f}
                initial={{ opacity: 0, x: -8 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="flex gap-2 text-[var(--color-text-secondary)]"
              >
                <span className="text-[var(--color-primary)]">✦</span>
                {f}
              </motion.li>
            ))}
          </ul>
          <p className="mt-8 font-display text-xl font-semibold text-[var(--color-primary)] sm:text-2xl">
            Works with 10,000+ smart home devices
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="order-1 lg:order-2"
        >
          <div
            className="relative rounded-[var(--radius-card)] border border-[var(--color-border-glow)] bg-black/30 p-6 shadow-[0_0_60px_rgba(59,130,246,0.18)] backdrop-blur-sm sm:p-8"
            style={{ boxShadow: "0 0 80px rgba(59,130,246,0.12), inset 0 1px 0 rgba(255,255,255,0.06)" }}
          >
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
              {platforms.map((p, i) => (
                <motion.div
                  key={p.name}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06 }}
                  whileHover={{ y: -4, boxShadow: "0 0 24px rgba(59,130,246,0.25)" }}
                  className="flex aspect-square flex-col items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] p-4 text-center"
                >
                  <span className="font-display text-lg font-bold text-white sm:text-xl">{p.abbr}</span>
                  <span className="mt-2 text-[10px] leading-tight text-[var(--color-text-muted)] sm:text-xs">{p.name}</span>
                </motion.div>
              ))}
            </div>
            <div className="pointer-events-none absolute -bottom-8 left-1/2 h-32 w-32 -translate-x-1/2 rounded-full bg-[var(--color-primary)]/25 blur-3xl" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
