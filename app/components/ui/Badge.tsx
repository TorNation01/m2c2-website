import type { ReactNode } from "react";

type Tone = "default" | "primary" | "success" | "warning";

const tones: Record<Tone, string> = {
  default:
    "bg-[var(--color-surface)] text-[var(--color-text-secondary)] border-[var(--color-border)]",
  primary:
    "bg-[rgba(59,130,246,0.12)] text-[var(--color-primary)] border-[var(--color-border-glow)]",
  success:
    "bg-[rgba(16,185,129,0.12)] text-[var(--color-success)] border-[rgba(16,185,129,0.25)]",
  warning:
    "bg-[rgba(245,158,11,0.12)] text-[var(--color-warning)] border-[rgba(245,158,11,0.25)]",
};

export function Badge({
  children,
  tone = "default",
  className = "",
}: {
  children: ReactNode;
  tone?: Tone;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-0.5 text-xs font-semibold tracking-wide ${tones[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
