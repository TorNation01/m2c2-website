"use client";

import { motion } from "framer-motion";
import { ChevronDown, Play } from "lucide-react";
import { usePlausible } from "next-plausible";
import { useState } from "react";
import { MeshBackground } from "@/app/components/effects/MeshBackground";
import { Button } from "@/app/components/ui/Button";
import { CtaLink } from "@/app/components/ui/Button";
import { VideoModal } from "@/app/components/ui/VideoModal";
import { FloatingParticles } from "./FloatingParticles";
import { HeroDeviceMockup } from "./HeroDeviceMockup";

const trustItems = [
  "No subscription fees",
  "100% local — no cloud",
  "Australian made",
] as const;

export function HomeHero({
  heroVariant = "a",
  ctaVariant = "a",
}: {
  heroVariant?: "a" | "b";
  ctaVariant?: "a" | "b";
}) {
  const plausible = usePlausible();
  const [videoOpen, setVideoOpen] = useState(false);

  return (
    <section
      className="relative flex min-h-[100dvh] flex-col overflow-hidden"
      style={{ background: "linear-gradient(165deg, #000008 0%, #05050f 38%, #0a0a2e 88%, #06061a 100%)" }}
    >
      <MeshBackground className="z-0" />
      <FloatingParticles />
      <div className="grain-hero" aria-hidden />

      <div className="relative z-10 flex flex-1 flex-col pt-[72px]">
        <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
          <div className="grid flex-1 items-center gap-12 lg:grid-cols-5 lg:gap-8 xl:gap-12">
            <div className="lg:col-span-3">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border-glow)] bg-[var(--color-surface)] px-4 py-1.5 text-xs font-semibold text-[var(--color-text-secondary)] shadow-[0_0_24px_rgba(59,130,246,0.12)] backdrop-blur-md sm:text-sm"
              >
                <span aria-hidden>🇦🇺</span>
                <span>Built in Perth, Australia</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.06 }}
                className="mt-6 font-display font-bold leading-[0.95] tracking-tight text-white"
                style={{ fontSize: "clamp(2.75rem, 5vw + 1.75rem, 5.5rem)" }}
              >
                {heroVariant === "b" ? (
                  <>
                    <span className="block">The Smart Mirror</span>
                    <span className="block bg-gradient-to-r from-white via-[var(--color-primary)] to-[var(--color-accent)] bg-clip-text text-transparent">
                      That Knows Your Family.
                    </span>
                  </>
                ) : (
                  <>
                    <span className="block">Your Mirror.</span>
                    <span className="block">Your Home.</span>
                    <span className="block bg-gradient-to-r from-white via-[var(--color-primary)] to-[var(--color-accent)] bg-clip-text text-transparent">
                      Your AI.
                    </span>
                  </>
                )}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.12 }}
                className="mt-6 max-w-xl text-lg leading-snug text-[var(--color-silver)] sm:text-2xl sm:leading-snug"
              >
                M2C2 transforms any TV into an intelligent smart home command centre that knows every member of your
                family.
              </motion.p>

              <motion.ul
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.18 }}
                className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-[var(--color-text-secondary)] sm:text-base"
              >
                {trustItems.map((t) => (
                  <li key={t} className="flex items-center gap-2">
                    <span className="text-[var(--color-primary)]" aria-hidden>
                      ✦
                    </span>
                    {t}
                  </li>
                ))}
              </motion.ul>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.22 }}
                className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center"
              >
                <CtaLink
                  href="/store"
                  className="min-h-[52px] px-8 py-3.5 text-base shadow-[0_0_40px_rgba(59,130,246,0.35)] sm:min-h-0"
                  onClick={() =>
                    plausible("Hero CTA", {
                      props: { variant: ctaVariant, label: ctaVariant === "b" ? "get_started" : "kit" },
                    })
                  }
                >
                  {ctaVariant === "b" ? "Get Started →" : "Get Your M2C2 Kit →"}
                </CtaLink>
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => {
                    plausible("Hero Video", { props: { variant: heroVariant } });
                    setVideoOpen(true);
                  }}
                  className="min-h-[52px] border border-[var(--color-border)] bg-[var(--color-surface)] px-8 py-3.5 text-base text-[var(--color-text)] hover:border-[var(--color-border-glow)] hover:bg-[var(--color-surface-hover)] sm:min-h-0"
                >
                  <Play className="h-5 w-5 fill-current" />
                  Watch How It Works ▶
                </Button>
              </motion.div>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.35 }}
                className="mt-8 text-sm text-[var(--color-text-muted)]"
              >
                <span className="tracking-wide text-amber-400/90" aria-hidden>
                  ★★★★★
                </span>{" "}
                <span className="text-[var(--color-text-secondary)]">
                  Loved by smart home enthusiasts across Australia
                </span>
              </motion.p>
            </div>

            <div className="relative flex justify-center lg:col-span-2 lg:justify-end">
              <motion.div
                initial={{ opacity: 0, scale: 0.94, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="w-full"
              >
                <HeroDeviceMockup />
              </motion.div>
            </div>
          </div>
        </div>

        <motion.div
          className="relative z-10 flex flex-col items-center justify-end pb-6 pt-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--color-text-muted)]">
            Scroll to explore
          </p>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            className="mt-2 text-[var(--color-primary)]"
            aria-hidden
          >
            <ChevronDown className="h-6 w-6" />
          </motion.div>
        </motion.div>
      </div>

      <VideoModal open={videoOpen} onClose={() => setVideoOpen(false)} title="How M2C2 works" embedUrl="" />
    </section>
  );
}
