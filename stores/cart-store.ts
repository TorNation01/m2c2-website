"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartLine } from "@/lib/catalog";

export type CartState = {
  open: boolean;
  setOpen: (open: boolean) => void;
  lines: CartLine[];
  promoCode: string;
  addKit: (slug: string, qty?: number) => void;
  addAddon: (id: string, qty?: number) => void;
  setQty: (index: number, qty: number) => void;
  removeLine: (index: number) => void;
  clear: () => void;
  setPromo: (code: string) => void;
};

function mergeLine(lines: CartLine[], line: CartLine): CartLine[] {
  const idx = lines.findIndex((l) => l.kind === line.kind && l.id === line.id);
  if (idx === -1) return [...lines, line];
  const next = [...lines];
  const q = next[idx]!.quantity + line.quantity;
  next[idx] = { ...next[idx]!, quantity: Math.min(99, q) };
  return next;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      open: false,
      setOpen: (open) => set({ open }),
      lines: [],
      promoCode: "",
      addKit: (slug, qty = 1) =>
        set({ lines: mergeLine(get().lines, { kind: "kit", id: slug, quantity: qty }) }),
      addAddon: (id, qty = 1) =>
        set({ lines: mergeLine(get().lines, { kind: "addon", id, quantity: qty }) }),
      setQty: (index, qty) =>
        set((s) => {
          if (qty < 1) {
            return { lines: s.lines.filter((_, i) => i !== index) };
          }
          const lines = [...s.lines];
          if (lines[index]) lines[index] = { ...lines[index]!, quantity: Math.min(99, qty) };
          return { lines };
        }),
      removeLine: (index) =>
        set((s) => ({ lines: s.lines.filter((_, i) => i !== index) })),
      clear: () => set({ lines: [], promoCode: "" }),
      setPromo: (code) => set({ promoCode: code }),
    }),
    {
      name: "m2c2-cart",
      partialize: (s) => ({ lines: s.lines, promoCode: s.promoCode }),
    }
  )
);
