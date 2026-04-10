"use client";

import { useCallback, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import toast from "react-hot-toast";
import { Button } from "@/app/components/ui/Button";

const SESSION_KEY = "m2c2_exit_popup_shown";

export function ExitIntentModal() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);

  const isHome = pathname === "/";

  useEffect(() => {
    if (!isHome) return;
    if (typeof window === "undefined") return;
    if (sessionStorage.getItem(SESSION_KEY)) return;

    const onLeave = (e: MouseEvent) => {
      if (e.clientY > 0) return;
      if (sessionStorage.getItem(SESSION_KEY)) return;
      sessionStorage.setItem(SESSION_KEY, "1");
      setOpen(true);
    };

    document.addEventListener("mouseout", onLeave);
    return () => document.removeEventListener("mouseout", onLeave);
  }, [isHome]);

  const submit = useCallback(async () => {
    if (!email.trim()) {
      toast.error("Enter your email");
      return;
    }
    setBusy(true);
    try {
      const res = await fetch("/api/newsletter/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), source: "exit_intent" }),
      });
      const j = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(j.error || "Failed");
      toast.success("Check your inbox for the buying guide.");
      setOpen(false);
      setEmail("");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Something went wrong");
    } finally {
      setBusy(false);
    }
  }, [email]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm" role="dialog" aria-modal="true" aria-labelledby="exit-title">
      <div className="relative w-full max-w-md rounded-[var(--radius-card)] border border-[var(--color-border-glow)] bg-[var(--color-bg-secondary)] p-6 shadow-[var(--shadow-glow)]">
        <button
          type="button"
          className="absolute right-3 top-3 rounded-lg p-1 text-[var(--color-text-muted)] hover:bg-[var(--color-surface)] hover:text-[var(--color-text)]"
          aria-label="Close"
          onClick={() => setOpen(false)}
        >
          ✕
        </button>
        <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-primary)]">Wait — before you go</p>
        <h2 id="exit-title" className="mt-2 font-display text-2xl font-bold text-[var(--color-text)]">
          Start your free 14-day Pro trial
        </h2>
        <p className="mt-2 text-sm text-[var(--color-text-secondary)]">No credit card required. We&apos;ll also send our free Smart Mirror Buying Guide (PDF-style guide on the web).</p>
        <div className="mt-5 flex flex-col gap-2 sm:flex-row">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="h-11 flex-1 rounded-[var(--radius-button)] border border-[var(--color-border)] bg-[var(--color-bg)] px-3 text-sm text-[var(--color-text)] outline-none focus:border-[var(--color-primary)]"
          />
          <Button type="button" variant="primary" className="shrink-0" disabled={busy} onClick={() => void submit()}>
            {busy ? "…" : "Send"}
          </Button>
        </div>
      </div>
    </div>
  );
}
