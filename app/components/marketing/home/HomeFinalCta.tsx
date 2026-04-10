"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { CtaLink } from "@/app/components/ui/Button";
import { SITE } from "@/lib/site";

const trust = [
  { icon: "🔒", text: "Secure checkout" },
  { icon: "📦", text: "Ships from Perth" },
  { icon: "✉️", text: "Email support" },
  { icon: "🔄", text: "30-day returns" },
] as const;

export function HomeFinalCta() {
  return (
    <section className="relative flex min-h-[100dvh] flex-col items-center justify-center overflow-hidden border-t border-[var(--color-border)] px-4 py-24 sm:px-6 lg:px-8">
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#05051a] via-[#0a1628] to-[#000008]"
        aria-hidden
      />
      <motion.div
        className="pointer-events-none absolute -top-32 left-1/2 h-[420px] w-[min(90vw,720px)] -translate-x-1/2 rounded-full bg-[var(--color-primary)]/20 blur-[100px]"
        aria-hidden
        animate={{ opacity: [0.5, 0.85, 0.5], scale: [1, 1.05, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-5xl md:text-6xl"
        >
          Ready to transform your home?
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.08 }}
          className="mx-auto mt-6 max-w-2xl text-lg text-[var(--color-silver)] sm:text-xl"
        >
          Join hundreds of Australian families already using M2C2.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.14 }}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <CtaLink href="/store" className="min-h-[52px] w-full min-w-[200px] px-10 py-3.5 text-base sm:w-auto">
            Shop Kits
          </CtaLink>
          <Link
            href={SITE.docsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[52px] w-full min-w-[200px] items-center justify-center rounded-[var(--radius-button)] border border-white/20 bg-white/5 px-10 py-3.5 text-base font-semibold text-white backdrop-blur-sm transition-colors hover:border-[var(--color-border-glow)] hover:bg-white/10 sm:w-auto"
          >
            Download Free
          </Link>
        </motion.div>

        <motion.ul
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.25 }}
          className="mt-14 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 text-sm text-[var(--color-text-secondary)]"
        >
          {trust.map((t) => (
            <li key={t.text} className="flex items-center gap-2">
              <span aria-hidden>{t.icon}</span>
              {t.text}
            </li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
