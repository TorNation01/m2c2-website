"use client";

import { useEffect, useRef, useState } from "react";

const MESSAGES = [
  { text: "James from Brisbane just purchased M2C2 Pro Kit", kind: "purchase" as const },
  { text: "Sarah from Melbourne started a free trial", kind: "trial" as const },
  { text: "Alex from Perth added Starter Kit to cart", kind: "cart" as const },
  { text: "Emma from Adelaide upgraded to M2C2 Pro", kind: "upgrade" as const },
  { text: "Chris from Sydney started a free trial", kind: "trial" as const },
  { text: "Olivia from Hobart just purchased M2C2 Pro Kit", kind: "purchase" as const },
  { text: "Ryan from Gold Coast started a free trial", kind: "trial" as const },
];

export function SocialProofToasts() {
  const [items, setItems] = useState<{ id: number; text: string }[]>([]);
  const idRef = useRef(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    function schedule() {
      const ms = 45000 + Math.random() * 15000;
      timerRef.current = setTimeout(() => {
        const pick = MESSAGES[Math.floor(Math.random() * MESSAGES.length)]!;
        const id = ++idRef.current;
        setItems((prev) => [...prev.slice(-2), { id, text: pick.text }]);
        schedule();
      }, ms);
    }
    schedule();
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  function remove(id: number) {
    setItems((prev) => prev.filter((x) => x.id !== id));
  }

  return (
    <div className="pointer-events-none fixed bottom-20 left-3 z-[50] flex max-w-sm flex-col gap-2 sm:bottom-24">
      {items.map((item) => (
        <div
          key={item.id}
          className="pointer-events-auto flex items-start gap-2 rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-bg-secondary)]/95 p-3 text-xs text-[var(--color-text-secondary)] shadow-lg backdrop-blur-md motion-safe:transition-opacity motion-safe:duration-300"
        >
          <span className="mt-0.5 text-[var(--color-success)]" aria-hidden>
            ●
          </span>
          <p className="flex-1 leading-snug">{item.text}</p>
          <button
            type="button"
            className="shrink-0 rounded p-0.5 text-[var(--color-text-muted)] hover:text-[var(--color-text)]"
            aria-label="Dismiss"
            onClick={() => remove(item.id)}
          >
            ✕
          </button>
        </div>
      ))}
    </div>
  );
}
