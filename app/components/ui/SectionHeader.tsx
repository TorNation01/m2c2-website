"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { Badge } from "./Badge";

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "center",
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "center" | "left";
}) {
  const alignClass = align === "center" ? "text-center mx-auto" : "text-left";

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.45 }}
      className={`mb-12 max-w-3xl ${alignClass}`}
    >
      {eyebrow ? (
        <div className={`mb-4 ${align === "center" ? "flex justify-center" : ""}`}>
          <Badge tone="primary">{eyebrow}</Badge>
        </div>
      ) : null}
      <h2 className="font-display text-3xl font-bold tracking-tight text-[var(--color-text)] sm:text-4xl md:text-5xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-lg leading-relaxed text-[var(--color-text-secondary)]">
          {description}
        </p>
      ) : null}
    </motion.div>
  );
}
