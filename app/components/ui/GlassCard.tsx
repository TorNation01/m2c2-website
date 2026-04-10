"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

export function GlassCard({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{
        y: -4,
        boxShadow:
          "0 0 0 1px rgba(59,130,246,0.25), 0 24px 48px -12px rgba(0,0,0,0.6), 0 0 40px rgba(59,130,246,0.12)",
      }}
      className={`rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--gradient-card)] p-6 backdrop-blur-xl transition-colors hover:border-[var(--color-border-glow)] ${className}`}
      style={{
        backgroundColor: "var(--color-surface)",
        boxShadow: "var(--shadow-card)",
      }}
    >
      {children}
    </motion.div>
  );
}
