"use client";

import Link from "next/link";
import { usePlausible } from "next-plausible";
import { useCallback, useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const DISMISS_KEY = "m2c2_sticky_cta_dismissed";

export function StickyHomeCta() {
  const pathname = usePathname();
  const plausible = usePlausible();
  const [show, setShow] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (pathname !== "/") return;
    try {
      if (sessionStorage.getItem(DISMISS_KEY) === "1") {
        queueMicrotask(() => setDismissed(true));
      }
    } catch {
      /* ignore */
    }
  }, [pathname]);

  useEffect(() => {
    if (pathname !== "/" || dismissed) return;
    const onScroll = () => {
      const el = document.documentElement;
      const max = el.scrollHeight - el.clientHeight;
      if (max <= 0) return;
      const p = el.scrollTop / max;
      if (p >= 0.5) setShow(true);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname, dismissed]);

  const dismiss = useCallback(() => {
    try {
      sessionStorage.setItem(DISMISS_KEY, "1");
    } catch {
      /* ignore */
    }
    setDismissed(true);
  }, []);

  if (pathname !== "/" || dismissed || !show) return null;

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-[55] flex justify-center p-3 pb-[env(safe-area-inset-bottom,12px)]">
      <div className="pointer-events-auto flex w-full max-w-2xl items-center justify-between gap-3 rounded-full border border-[var(--color-border-glow)] bg-[var(--color-bg-secondary)]/95 px-4 py-2.5 shadow-[var(--shadow-card)] backdrop-blur-md">
        <p className="text-sm text-[var(--color-text)]">
          <span className="font-semibold text-[var(--color-primary)]">M2C2 Pro</span>
          <span className="text-[var(--color-text-muted)]"> — </span>
          <span>$49 AUD one-time</span>
        </p>
        <div className="flex items-center gap-2">
          <Link
            href="/license/purchase"
            onClick={() => plausible("Sticky CTA Click", { props: { target: "license" } })}
            className="rounded-full bg-[var(--color-primary)] px-4 py-2 text-xs font-bold text-white shadow-[var(--shadow-glow)]"
          >
            Get Started →
          </Link>
          <button
            type="button"
            aria-label="Dismiss bar"
            className="rounded-full p-1.5 text-[var(--color-text-muted)] hover:bg-[var(--color-surface)] hover:text-[var(--color-text)]"
            onClick={dismiss}
          >
            ✕
          </button>
        </div>
      </div>
    </div>
  );
}
