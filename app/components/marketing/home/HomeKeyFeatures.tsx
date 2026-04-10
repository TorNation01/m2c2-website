"use client";

import { motion } from "framer-motion";

const cards = [
  {
    icon: "🤖",
    title: "AI Voice Assistant",
    body: "Say 'Hey Piper' and control everything — reminders, calendar, smart home, music, news and more.",
  },
  {
    icon: "👥",
    title: "Family Profiles",
    body: "Face recognition switches profiles automatically. Everyone gets their own calendar, preferences and personalised experience.",
  },
  {
    icon: "🏠",
    title: "Smart Home Hub",
    body: "Control Philips Hue, Tuya, Home Assistant and more from one touch panel or with your voice.",
  },
  {
    icon: "👶",
    title: "Kids Mode",
    body: "A bright, educational and safe dashboard for children with games, learning tools and screen time management.",
  },
  {
    icon: "📱",
    title: "Mobile Companion",
    body: "Control your mirror from your phone. Upload photos, manage reminders and control everything remotely.",
  },
  {
    icon: "🔒",
    title: "100% Private & Local",
    body: "Everything runs on your Pi at home. Your family data never leaves your house. No cloud. No subscription.",
  },
] as const;

export function HomeKeyFeatures() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <motion.h2
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        className="text-center font-display text-3xl font-bold tracking-tight text-[var(--color-text)] sm:text-4xl md:text-5xl"
      >
        Key features
      </motion.h2>
      <motion.p
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.06 }}
        className="mx-auto mt-4 max-w-2xl text-center text-lg text-[var(--color-text-secondary)]"
      >
        Everything you need to run your home from the wall — voice, profiles, privacy, and more.
      </motion.p>

      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((c, i) => (
          <motion.article
            key={c.title}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.45, delay: i * 0.05 }}
            whileHover={{
              y: -6,
              boxShadow: "0 0 0 1px rgba(59,130,246,0.35), 0 24px 48px -12px rgba(0,0,0,0.55), 0 0 48px rgba(59,130,246,0.12)",
            }}
            className="rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--gradient-card)] p-6 backdrop-blur-xl transition-colors hover:border-[var(--color-border-glow)]"
            style={{ backgroundColor: "rgba(255,255,255,0.04)" }}
          >
            <span className="text-3xl" aria-hidden>
              {c.icon}
            </span>
            <h3 className="mt-4 font-display text-lg font-bold text-[var(--color-text)]">{c.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-secondary)]">{c.body}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
