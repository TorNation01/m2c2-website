"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { DashboardMockup } from "./DashboardMockup";

const STEPS = [
  "dashboard",
  "clock",
  "weather",
  "hey",
  "voice",
  "piper",
  "smarthome",
] as const;

export function HomeDemoSection() {
  const [step, setStep] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const id = window.setInterval(() => {
      setStep((s) => (s + 1) % STEPS.length);
    }, 1600);
    return () => window.clearInterval(id);
  }, []);

  async function notify(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) {
      toast.error("Enter your email");
      return;
    }
    setBusy(true);
    try {
      const res = await fetch("/api/newsletter/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), source: "demo_video_notify" }),
      });
      const j = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(j.error || "Request failed");
      toast.success("You’re on the list — we’ll email you when the video drops.");
      setEmail("");
      setModalOpen(false);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="relative border-b border-[var(--color-border)] bg-[var(--color-bg-secondary)] py-20 lg:py-28">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="font-display text-3xl font-bold tracking-tight text-[var(--color-text)] sm:text-4xl md:text-5xl">
            See M2C2 in action
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-[var(--color-text-secondary)]">
            Live demo below — full overview video coming soon.{" "}
            <span className="whitespace-nowrap text-[var(--color-text-muted)]">
              Raspberry Pi smart display · touchscreen home dashboard · voice controlled home display
            </span>
          </p>
        </motion.div>

        <div className="relative mx-auto mt-12 aspect-video w-full max-w-4xl overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-border-glow)] bg-black/50 shadow-[0_0_60px_rgba(56,189,248,0.12)]">
          <div className="absolute inset-0 flex items-center justify-center p-4 sm:p-8">
            <div className="relative w-full max-w-2xl">
              <motion.div
                animate={{ opacity: step >= 0 ? 1 : 0.3 }}
                transition={{ duration: 0.5 }}
                className="origin-center"
              >
                <DashboardMockup theme="dark" animateIn={false} />
              </motion.div>

              <AnimatePresence mode="wait">
                {step >= 3 ? (
                  <motion.div
                    key="hey"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="pointer-events-none absolute bottom-24 left-1/2 z-10 -translate-x-1/2 rounded-full border border-[#38bdf8]/40 bg-black/70 px-4 py-2 text-sm font-semibold text-[#7dd3fc] backdrop-blur-md"
                  >
                    &ldquo;Hey Piper&rdquo;
                  </motion.div>
                ) : null}
              </AnimatePresence>

              {step >= 4 ? (
                <div className="pointer-events-none absolute bottom-36 left-1/2 z-10 flex -translate-x-1/2 gap-0.5">
                  {[0, 1, 2, 3, 4, 5, 6].map((i) => (
                    <motion.span
                      key={i}
                      className="h-6 w-1 rounded-full bg-[#38bdf8]"
                      animate={{ scaleY: [0.4, 1, 0.5, 0.9, 0.35] }}
                      transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.06 }}
                    />
                  ))}
                </div>
              ) : null}

              {step >= 5 ? (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="pointer-events-none absolute bottom-12 left-1/2 z-10 max-w-xs -translate-x-1/2 rounded-lg border border-white/10 bg-black/60 px-3 py-2 text-center text-xs text-white/90 backdrop-blur-sm"
                >
                  Piper: &ldquo;Living room lights on. Good evening.&rdquo;
                </motion.p>
              ) : null}

              {step >= 6 ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="pointer-events-none absolute right-6 top-1/3 z-10 rounded-lg border border-[var(--color-success)]/40 bg-[var(--color-success)]/15 px-3 py-2 text-xs font-semibold text-[var(--color-success)]"
                >
                  Living room · On
                </motion.div>
              ) : null}
            </div>
          </div>

          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/80 to-transparent" />

          <button
            type="button"
            onClick={() => setModalOpen(true)}
            data-video-id="COMING_SOON"
            className="absolute bottom-4 right-4 z-20 flex h-14 w-14 items-center justify-center rounded-full border-2 border-white/30 bg-[#38bdf8]/90 text-white shadow-[0_0_40px_rgba(56,189,248,0.5)] transition-transform hover:scale-105 sm:h-16 sm:w-16"
            aria-label="Play overview video (coming soon)"
          >
            <span className="ml-1 text-xl sm:text-2xl">▶</span>
          </button>
          <p className="absolute bottom-3 left-4 z-10 text-xs font-medium text-white/80 sm:left-6">
            2 minute overview
          </p>
        </div>

        <p className="mt-4 text-center text-xs text-[var(--color-text-muted)]">
          Animated CSS preview · bedside smart display &amp; kitchen smart screen layouts ship with presets.
        </p>
      </div>

      <AnimatePresence>
        {modalOpen ? (
          <motion.div
            className="fixed inset-0 z-[95] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] p-8 shadow-[var(--shadow-glow)]"
            >
              <h3 className="font-display text-xl font-bold text-[var(--color-text)]">Demo video coming soon</h3>
              <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
                We&apos;re editing the full walkthrough. Leave your email and we&apos;ll notify you when it&apos;s live.
              </p>
              <form onSubmit={notify} className="mt-6 flex flex-col gap-3 sm:flex-row">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  autoComplete="email"
                  className="h-11 w-full flex-1 rounded-[var(--radius-button)] border border-[var(--color-border)] bg-[var(--color-bg)] px-4 text-sm"
                />
                <button
                  type="submit"
                  disabled={busy}
                  className="h-11 shrink-0 rounded-[var(--radius-button)] bg-[var(--color-primary)] px-6 text-sm font-semibold text-white disabled:opacity-60"
                >
                  Notify me
                </button>
              </form>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="mt-4 w-full text-center text-sm text-[var(--color-text-muted)] hover:text-[var(--color-text)]"
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
