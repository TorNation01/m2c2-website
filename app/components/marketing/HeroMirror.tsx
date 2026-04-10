"use client";

import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import { useState } from "react";
import { MeshBackground } from "@/app/components/effects/MeshBackground";
import { GlowText } from "@/app/components/ui/GlowText";
import { CtaLink } from "@/app/components/ui/Button";
import { Button } from "@/app/components/ui/Button";
import { VideoModal } from "@/app/components/ui/VideoModal";
import { SITE } from "@/lib/site";

export function HeroMirror() {
  const [videoOpen, setVideoOpen] = useState(false);

  return (
    <section className="relative overflow-hidden" style={{ background: "var(--gradient-hero)" }}>
      <MeshBackground />
      <div className="relative mx-auto max-w-7xl px-4 pb-24 pt-10 sm:px-6 lg:px-8 lg:pb-32 lg:pt-16">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-10">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="text-sm font-semibold uppercase tracking-[0.25em] text-[var(--color-accent)]"
            >
              Magic Mirror Control Centre
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="mt-4 font-display text-4xl font-bold leading-[1.05] tracking-tight text-[var(--color-text)] sm:text-5xl lg:text-6xl"
            >
              Your home.{" "}
              <GlowText as="span" className="font-display font-bold">
                Smarter.
              </GlowText>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.12 }}
              className="mt-6 max-w-xl text-lg leading-relaxed text-[var(--color-text-secondary)]"
            >
              {SITE.taglineSecondary} Built for Australian families who want a
              mirror that remembers routines, respects privacy, and feels as polished
              as the rest of your home.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.18 }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <CtaLink href="/store">
                Shop kits
                <ArrowRight className="h-4 w-4" />
              </CtaLink>
              <Button
                type="button"
                variant="secondary"
                onClick={() => setVideoOpen(true)}
                className="gap-2"
              >
                <Play className="h-4 w-4 fill-current" />
                Watch overview
              </Button>
            </motion.div>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.35 }}
              className="mt-8 text-sm text-[var(--color-text-muted)]"
            >
              Built in {SITE.origin} · {SITE.company}
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="relative mx-auto w-full max-w-md lg:max-w-none"
          >
            <div className="mirror-reflect relative">
              <div
                className="relative overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-border-glow)] bg-gradient-to-br from-[#0c1220] to-[#05050f] p-1 shadow-[var(--shadow-glow)]"
                style={{ boxShadow: "0 0 60px rgba(59,130,246,0.15), var(--shadow-card)" }}
              >
                <div className="overflow-hidden rounded-[calc(var(--radius-card)-4px)] bg-[#070b14]">
                  <div className="aspect-[9/16] max-h-[520px] w-full p-4 sm:p-6">
                    <div className="flex h-full flex-col rounded-xl border border-white/10 bg-gradient-to-b from-white/[0.07] to-transparent p-4 backdrop-blur-sm">
                      <div className="flex items-center justify-between text-[10px] font-medium uppercase tracking-wider text-[var(--color-text-muted)]">
                        <span>M2C2</span>
                        <span className="rounded-full bg-[var(--color-primary)]/20 px-2 py-0.5 text-[var(--color-primary)]">
                          Live
                        </span>
                      </div>
                      <div className="mt-6 flex-1 space-y-3">
                        <div className="h-10 rounded-lg bg-white/5 ring-1 ring-white/10" />
                        <div className="grid grid-cols-2 gap-2">
                          <div className="h-20 rounded-lg bg-[var(--color-primary)]/15 ring-1 ring-[var(--color-border-glow)]" />
                          <div className="h-20 rounded-lg bg-white/5 ring-1 ring-white/10" />
                        </div>
                        <div className="h-24 rounded-lg bg-gradient-to-br from-[var(--color-secondary)]/20 to-[var(--color-accent)]/10 ring-1 ring-white/10" />
                        <div className="flex gap-2">
                          <div className="h-8 flex-1 rounded-md bg-white/5" />
                          <div className="h-8 w-16 rounded-md bg-[var(--color-primary)]/40" />
                        </div>
                      </div>
                      <p className="mt-4 text-center text-[11px] text-[var(--color-text-muted)]">
                        UI preview — your dashboard, not stock photography
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <VideoModal
        open={videoOpen}
        onClose={() => setVideoOpen(false)}
        title="M2C2 overview"
        embedUrl=""
      />
    </section>
  );
}
