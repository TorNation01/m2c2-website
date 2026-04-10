"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { SITE } from "@/lib/site";

const commands = [
  "Add milk to the shopping list",
  "What's the weather this weekend?",
  "Set a reminder for my 3pm meeting",
  "Turn off the living room lights",
  "Play some jazz on Spotify",
  "What's on my calendar today?",
] as const;

function Waveform() {
  const n = 36;
  return (
    <div className="flex h-28 items-end justify-center gap-[3px] sm:h-36 sm:gap-1" aria-hidden>
      {Array.from({ length: n }).map((_, i) => (
        <motion.div
          key={i}
          className="w-[3px] rounded-full bg-gradient-to-t from-[var(--color-primary)] to-cyan-300 sm:w-1"
          style={{ height: 8 + (i % 7) * 4, transformOrigin: "bottom" }}
          animate={{
            scaleY: [0.35, 1.15, 0.55, 0.95, 0.4],
          }}
          transition={{
            duration: 1.15 + (i % 8) * 0.08,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.045,
          }}
        />
      ))}
    </div>
  );
}

export function HeyPiperSection() {
  const doubled = [...commands, ...commands];

  return (
    <section
      id="hey-piper"
      className="scroll-mt-24 border-b border-[var(--color-border)] bg-[#030308] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <Waveform />
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            className="mt-10 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl"
          >
            Just say it. Piper handles the rest.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.06 }}
            className="mt-5 text-lg leading-relaxed text-[var(--color-text-secondary)]"
          >
            Hey Piper is your always-listening, privacy-first voice layer for M2C2. Ask for your day, your home, or your
            music — natural phrases, instant responses, and every wake word processed on your hardware.
          </motion.p>
        </div>

        <div className="mt-14 overflow-hidden rounded-2xl border border-white/[0.08] bg-black/40 py-4 [mask-image:linear-gradient(90deg,transparent,black_6%,black_94%,transparent)]">
          <div className="flex w-max animate-features-voice-ticker items-center gap-8 whitespace-nowrap pr-8">
            {doubled.map((c, i) => (
              <span key={`${c}-${i}`} className="inline-flex items-center gap-2 text-base font-medium text-white/85 sm:text-lg">
                <span className="text-[var(--color-primary)]">→</span>
                &ldquo;{c}&rdquo;
              </span>
            ))}
          </div>
        </div>

        <p className="mt-8 text-center">
          <Link
            href={SITE.docsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-semibold text-[var(--color-primary)] transition-colors hover:text-[var(--color-accent)] hover:underline"
          >
            See all voice commands →
          </Link>
        </p>
      </div>
    </section>
  );
}
