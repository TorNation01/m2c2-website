"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { CtaLink } from "@/app/components/ui/Button";
import { SITE } from "@/lib/site";

const addons = ["Crypto Tracker", "Home Assistant", "Daily Affirmation", "Family Chores"] as const;

export function HomeAddonsBand() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <motion.h2
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center font-display text-3xl font-bold text-[var(--color-text)] sm:text-4xl md:text-5xl"
      >
        Endlessly expandable
      </motion.h2>
      <motion.p
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.06 }}
        className="mx-auto mt-4 max-w-2xl text-center text-lg text-[var(--color-text-secondary)]"
      >
        Install addons from the M2C2 community marketplace with a single tap. New addons added every week.
      </motion.p>

      <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {addons.map((name, i) => (
          <motion.div
            key={name}
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-4 text-center text-sm font-semibold text-[var(--color-text)] backdrop-blur-sm"
          >
            {name}
          </motion.div>
        ))}
      </div>

      <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
        <CtaLink href="/addons">Browse the marketplace →</CtaLink>
        <Link
          href={SITE.docsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-semibold text-[var(--color-text-secondary)] underline-offset-4 hover:text-[var(--color-primary)] hover:underline"
        >
          Or build your own — see developer docs →
        </Link>
      </div>
    </section>
  );
}
