"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { X } from "lucide-react";
import { useCartStore } from "@/stores/cart-store";
import { formatAud, getAddon, getKit, cartSubtotalCents, applyPromoCode, shippingCentsFor } from "@/lib/catalog";
import { Button } from "@/app/components/ui/Button";

export function CartDrawer() {
  const router = useRouter();
  const open = useCartStore((s) => s.open);
  const setOpen = useCartStore((s) => s.setOpen);
  const lines = useCartStore((s) => s.lines);
  const promoCode = useCartStore((s) => s.promoCode);
  const setPromo = useCartStore((s) => s.setPromo);
  const setQty = useCartStore((s) => s.setQty);
  const removeLine = useCartStore((s) => s.removeLine);
  const clear = useCartStore((s) => s.clear);

  const { subtotal } = cartSubtotalCents(lines);
  const { discountCents } = applyPromoCode(promoCode, subtotal);
  const afterDiscount = Math.max(0, subtotal - discountCents);
  const ship = shippingCentsFor("standard", afterDiscount);
  const total = afterDiscount + ship;

  function lineLabel(kind: "kit" | "addon", id: string) {
    if (kind === "kit") return getKit(id)?.name ?? id;
    return getAddon(id)?.name ?? id;
  }

  function linePrice(kind: "kit" | "addon", id: string) {
    if (kind === "kit") return getKit(id)?.priceAudCents ?? 0;
    return getAddon(id)?.priceAudCents ?? 0;
  }

  return (
    <AnimatePresence>
      {open ? (
        <>
          <motion.button
            type="button"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[85] bg-black/60 backdrop-blur-sm"
            aria-label="Close cart"
            onClick={() => setOpen?.(false)}
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 34 }}
            className="fixed right-0 top-0 z-[90] flex h-full w-full max-w-md flex-col border-l border-[var(--color-border)] bg-[var(--color-bg-secondary)] shadow-[var(--shadow-glow)]"
            aria-label="Shopping cart"
          >
            <div className="flex items-center justify-between border-b border-[var(--color-border)] px-4 py-4">
              <h2 className="font-display text-lg font-bold text-[var(--color-text)]">Cart</h2>
              <button
                type="button"
                onClick={() => setOpen?.(false)}
                className="rounded-lg p-2 text-[var(--color-text-secondary)] hover:bg-[var(--color-surface)]"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-4">
              {lines.length === 0 ? (
                <p className="text-sm text-[var(--color-text-muted)]">Your cart is empty.</p>
              ) : (
                <ul className="space-y-4">
                  {lines.map((line, i) => (
                    <li
                      key={`${line.kind}-${line.id}-${i}`}
                      className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-3"
                    >
                      <div className="flex justify-between gap-2">
                        <div>
                          <p className="font-medium text-[var(--color-text)]">{lineLabel(line.kind, line.id)}</p>
                          <p className="text-xs text-[var(--color-text-muted)]">
                            {formatAud(linePrice(line.kind, line.id) * line.quantity)}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeLine(i)}
                          className="text-xs text-red-400 hover:underline"
                        >
                          Remove
                        </button>
                      </div>
                      <div className="mt-2 flex items-center gap-2">
                        <button
                          type="button"
                          className="h-8 w-8 rounded border border-[var(--color-border)] text-sm"
                          onClick={() => setQty(i, line.quantity - 1)}
                        >
                          −
                        </button>
                        <span className="w-8 text-center text-sm">{line.quantity}</span>
                        <button
                          type="button"
                          className="h-8 w-8 rounded border border-[var(--color-border)] text-sm"
                          onClick={() => setQty(i, line.quantity + 1)}
                        >
                          +
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}

              <div className="mt-6">
                <label htmlFor="cart-promo" className="text-xs font-medium text-[var(--color-text-muted)]">
                  Promo code
                </label>
                <input
                  id="cart-promo"
                  value={promoCode}
                  onChange={(e) => setPromo(e.target.value)}
                  placeholder="WELCOME10"
                  className="mt-1 w-full rounded-[var(--radius-button)] border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-2 text-sm text-[var(--color-text)]"
                />
                <p className="mt-1 text-[10px] text-[var(--color-text-muted)]">Try WELCOME10 or M2C2 for 10% off.</p>
              </div>
            </div>

            <div className="border-t border-[var(--color-border)] px-4 py-4">
              <div className="space-y-1 text-sm text-[var(--color-text-secondary)]">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>{formatAud(subtotal)}</span>
                </div>
                {discountCents > 0 ? (
                  <div className="flex justify-between text-[var(--color-success)]">
                    <span>Discount</span>
                    <span>−{formatAud(discountCents)}</span>
                  </div>
                ) : null}
                <div className="flex justify-between">
                  <span>Shipping (est.)</span>
                  <span>{afterDiscount >= 50000 ? "FREE" : formatAud(ship)}</span>
                </div>
                <div className="flex justify-between border-t border-[var(--color-border)] pt-2 font-semibold text-[var(--color-text)]">
                  <span>Total</span>
                  <span>{formatAud(total)}</span>
                </div>
              </div>
              <Button
                type="button"
                variant="primary"
                className="mt-4 w-full py-3"
                disabled={lines.length === 0}
                onClick={() => {
                  setOpen?.(false);
                  router.push("/checkout");
                }}
              >
                Proceed to checkout
              </Button>
              <button
                type="button"
                onClick={() => clear()}
                className="mt-2 w-full text-center text-xs text-[var(--color-text-muted)] hover:text-[var(--color-text)]"
              >
                Clear cart
              </button>
              <Link
                href="/store"
                onClick={() => setOpen?.(false)}
                className="mt-3 block text-center text-sm text-[var(--color-primary)] hover:underline"
              >
                Continue shopping
              </Link>
            </div>
          </motion.aside>
        </>
      ) : null}
    </AnimatePresence>
  );
}
