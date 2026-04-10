"use client";

import useEmblaCarousel from "embla-carousel-react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

const slides = [
  {
    title: "Context-aware home",
    body: "Learns routines and surfaces what matters — calendar, weather, commute, and household status at a glance.",
  },
  {
    title: "Privacy by design",
    body: "Local-first processing options, clear data boundaries, and controls your family can actually understand.",
  },
  {
    title: "Works with your stack",
    body: "Hooks for Home Assistant, MQTT, and custom automations — without locking you into a closed ecosystem.",
  },
  {
    title: "Premium mirror UI",
    body: "Typography, motion, and contrast tuned for reflective glass — readable at a distance, beautiful up close.",
  },
];

export function FeatureCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "start" });
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setCanPrev(emblaApi.canScrollPrev());
    setCanNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    queueMicrotask(() => onSelect());
    emblaApi.on("reInit", onSelect);
    emblaApi.on("select", onSelect);
    return () => {
      emblaApi.off("reInit", onSelect);
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi, onSelect]);

  return (
    <div className="relative">
      <div className="mb-4 flex items-center justify-end gap-2">
        <motion.button
          type="button"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={scrollPrev}
          disabled={!canPrev}
          className="inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-button)] border border-[var(--color-border)] text-[var(--color-text)] transition-colors hover:border-[var(--color-border-glow)] disabled:opacity-40"
          aria-label="Previous"
        >
          <ChevronLeft className="h-5 w-5" />
        </motion.button>
        <motion.button
          type="button"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={scrollNext}
          disabled={!canNext}
          className="inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-button)] border border-[var(--color-border)] text-[var(--color-text)] transition-colors hover:border-[var(--color-border-glow)] disabled:opacity-40"
          aria-label="Next"
        >
          <ChevronRight className="h-5 w-5" />
        </motion.button>
      </div>
      <div className="overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)]" ref={emblaRef}>
        <div className="flex">
          {slides.map((s) => (
            <div
              key={s.title}
              className="min-w-0 flex-[0_0_100%] px-8 py-10 sm:flex-[0_0_85%] lg:flex-[0_0_55%]"
            >
              <h3 className="font-display text-xl font-bold text-[var(--color-text)]">{s.title}</h3>
              <p className="mt-3 text-[var(--color-text-secondary)]">{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
