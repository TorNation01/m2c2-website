"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { CtaLink } from "@/app/components/ui/Button";

const tiers = [
  {
    name: "Free",
    blurb: "Core dashboard & essentials for tinkering.",
    highlight: false,
  },
  {
    name: "Pro",
    blurb: "Full voice, automations, and premium widgets.",
    highlight: true,
  },
  {
    name: "Family",
    blurb: "Every profile, kids mode, and household features.",
    highlight: false,
  },
] as const;

export function HomePricingBand() {
  return (
    <section className="border-t border-[var(--color-border)] bg-[var(--color-bg-secondary)] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center font-display text-3xl font-bold text-[var(--color-text)] sm:text-4xl md:text-5xl"
        >
          One price. No surprises.
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.06 }}
          className="mx-auto mt-4 max-w-2xl text-center text-lg text-[var(--color-text-secondary)]"
        >
          No monthly fees. No subscriptions. Pay once, yours forever.
        </motion.p>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {tiers.map((tier, i) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className={`rounded-[var(--radius-card)] border p-6 text-center backdrop-blur-md ${
                tier.highlight
                  ? "border-[var(--color-border-glow)] bg-[var(--color-primary)]/10 shadow-[var(--shadow-glow)]"
                  : "border-[var(--color-border)] bg-[var(--color-surface)]"
              }`}
            >
              <h3 className="font-display text-2xl font-bold text-[var(--color-text)]">{tier.name}</h3>
              <p className="mt-3 text-sm text-[var(--color-text-secondary)]">{tier.blurb}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 flex justify-center"
        >
          <CtaLink href="/pricing" className="min-h-[52px] px-10 py-3.5 text-base">
            See full pricing →
          </CtaLink>
        </motion.div>

        <p className="mt-6 text-center text-xs text-[var(--color-text-muted)]">
          Licensing details on the pricing page. Hardware sold separately in the{" "}
          <Link href="/store" className="text-[var(--color-primary)] hover:underline">
            store
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
