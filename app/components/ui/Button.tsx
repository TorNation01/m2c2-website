"use client";

import { motion, type HTMLMotionProps, type TargetAndTransition } from "framer-motion";
import Link, { type LinkProps } from "next/link";
import { forwardRef } from "react";

const MotionLink = motion(Link);

const primaryCtaClasses =
  "inline-flex items-center justify-center gap-2 rounded-[var(--radius-button)] px-6 py-2.5 text-sm font-semibold bg-[var(--color-primary)] text-white shadow-[var(--shadow-glow)] border border-transparent transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)]";

export function CtaLink({
  href,
  children,
  className = "",
  ...props
}: LinkProps & { children: React.ReactNode; className?: string }) {
  return (
    <MotionLink
      href={href}
      className={`${primaryCtaClasses} ${className}`}
      whileHover={{ scale: 1.02, boxShadow: "0 0 48px rgba(59,130,246,0.35)" }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 400, damping: 22 }}
      {...props}
    >
      {children}
    </MotionLink>
  );
}

type Variant = "primary" | "secondary" | "ghost" | "outline";

const variants: Record<
  Variant,
  { className: string; hover: TargetAndTransition; tap: TargetAndTransition }
> = {
  primary: {
    className:
      "bg-[var(--color-primary)] text-white shadow-[var(--shadow-glow)] border border-transparent",
    hover: { scale: 1.02, boxShadow: "0 0 48px rgba(59,130,246,0.35)" },
    tap: { scale: 0.98 },
  },
  secondary: {
    className:
      "bg-[var(--color-surface)] text-[var(--color-text)] border border-[var(--color-border)] hover:border-[var(--color-border-glow)]",
    hover: { scale: 1.02, backgroundColor: "rgba(255,255,255,0.07)" },
    tap: { scale: 0.98 },
  },
  ghost: {
    className: "text-[var(--color-text-secondary)] hover:text-[var(--color-text)]",
    hover: { scale: 1.02 },
    tap: { scale: 0.98 },
  },
  outline: {
    className:
      "border border-[var(--color-border-glow)] text-[var(--color-text)] bg-transparent",
    hover: {
      scale: 1.02,
      borderColor: "rgba(59,130,246,0.6)",
      boxShadow: "0 0 24px rgba(59,130,246,0.2)",
    },
    tap: { scale: 0.98 },
  },
};

export type ButtonProps = HTMLMotionProps<"button"> & {
  variant?: Variant;
  asChild?: boolean;
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  function Button(
    { className = "", variant = "primary", children, type = "button", ...props },
    ref
  ) {
    const v = variants[variant];
    return (
      <motion.button
        ref={ref}
        type={type}
        whileHover={v.hover}
        whileTap={v.tap}
        transition={{ type: "spring", stiffness: 400, damping: 22 }}
        className={`inline-flex items-center justify-center gap-2 rounded-[var(--radius-button)] px-5 py-2.5 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)] ${v.className} ${className}`}
        {...props}
      >
        {children}
      </motion.button>
    );
  }
);
