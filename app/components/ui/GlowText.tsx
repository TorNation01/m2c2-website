import type { ReactNode } from "react";

export function GlowText({
  children,
  className = "",
  as: Tag = "span",
}: {
  children: ReactNode;
  className?: string;
  as?: "span" | "h1" | "h2" | "h3" | "p";
}) {
  const Component = Tag;
  return (
    <Component
      className={`bg-gradient-to-r from-[var(--color-text)] via-[var(--color-primary)] to-[var(--color-accent)] bg-clip-text text-transparent drop-shadow-[0_0_24px_rgba(59,130,246,0.25)] ${className}`}
    >
      {children}
    </Component>
  );
}
