"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useMemo } from "react";

type Particle = { id: number; x: string; y: string; size: number; duration: number; delay: number };

export function FloatingParticles({ count = 28 }: { count?: number }) {
  const reduce = useReducedMotion();

  const particles = useMemo(() => {
    const out: Particle[] = [];
    for (let i = 0; i < count; i++) {
      out.push({
        id: i,
        x: `${8 + ((i * 17) % 84)}%`,
        y: `${10 + ((i * 23) % 80)}%`,
        size: 2 + (i % 4),
        duration: 18 + (i % 12),
        delay: (i * 0.4) % 8,
      });
    }
    return out;
  }, [count]);

  if (reduce) {
    return (
      <div className="pointer-events-none absolute inset-0 z-[1]" aria-hidden>
        {particles.slice(0, 12).map((p) => (
          <span
            key={p.id}
            className="absolute rounded-full bg-[var(--color-primary)]/35"
            style={{
              left: p.x,
              top: p.y,
              width: p.size,
              height: p.size,
              transform: "translate(-50%, -50%)",
              boxShadow: "0 0 10px rgba(59,130,246,0.5)",
            }}
          />
        ))}
      </div>
    );
  }

  return (
    <div className="pointer-events-none absolute inset-0 z-[1] overflow-hidden" aria-hidden>
      {particles.map((p) => (
        <motion.span
          key={p.id}
          className="absolute rounded-full bg-[var(--color-primary)]/45"
          style={{
            left: p.x,
            top: p.y,
            width: p.size,
            height: p.size,
            marginLeft: -p.size / 2,
            marginTop: -p.size / 2,
            boxShadow: "0 0 12px rgba(59,130,246,0.55), 0 0 28px rgba(59,130,246,0.2)",
          }}
          animate={{
            y: [0, -18, 6, 0],
            x: [0, 10, -6, 0],
            opacity: [0.35, 0.85, 0.5, 0.35],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            ease: "easeInOut",
            delay: p.delay,
          }}
        />
      ))}
    </div>
  );
}
