"use client";

import { motion } from "framer-motion";
import { PhoneMockup } from "@/app/components/marketing/PhoneMockup";

export function MobileCompanionSection() {
  return (
    <section id="mobile" className="scroll-mt-24 border-b border-[var(--color-border)] py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:px-8">
        <motion.div
          initial={{ opacity: 0, x: -14 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="order-2 lg:order-1"
        >
          <h2 className="font-display text-3xl font-bold leading-tight tracking-tight text-[var(--color-text)] sm:text-4xl md:text-[2.75rem]">
            Your mirror in your pocket
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-[var(--color-text-secondary)]">
            The companion app keeps you connected when you&apos;re not at the wall — queue media, upload memories, tweak
            layouts, and approve what the kids see.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="order-1 flex justify-center lg:order-2 lg:justify-end"
        >
          <div className="relative">
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="relative"
            >
              <PhoneMockup />
            </motion.div>
            <div className="pointer-events-none absolute -z-10 left-1/2 top-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--color-primary)]/20 blur-3xl" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
