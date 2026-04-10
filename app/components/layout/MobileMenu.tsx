"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { NAV_MAIN, SITE } from "@/lib/site";
import { CtaLink } from "@/app/components/ui/Button";
import { useCartStore } from "@/stores/cart-store";

export function MobileMenu({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const setCartOpen = useCartStore((s) => s.setOpen);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-[80] md:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <button
            type="button"
            className="absolute inset-0 bg-black/70 backdrop-blur-md"
            aria-label="Close menu"
            onClick={onClose}
          />
          <motion.nav
            id="mobile-menu-panel"
            initial={{ y: "-100%" }}
            animate={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 34 }}
            className="absolute left-0 right-0 top-0 max-h-[min(92vh,640px)] overflow-y-auto border-b border-[var(--color-border-glow)] bg-[var(--color-bg-secondary)]/95 shadow-[var(--shadow-glow)] backdrop-blur-xl"
            aria-label="Mobile navigation"
          >
            <div className="flex flex-col gap-1 px-6 pb-8 pt-24">
              {NAV_MAIN.map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i }}
                >
                  <Link
                    href={item.href}
                    onClick={onClose}
                    className="block rounded-[var(--radius-button)] px-4 py-3 font-display text-lg font-semibold text-[var(--color-text)] transition-colors hover:bg-[var(--color-surface)] hover:text-[var(--color-primary)]"
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="mt-4 flex flex-col gap-3 border-t border-[var(--color-border)] pt-6"
              >
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    setCartOpen(true);
                  }}
                  className="px-4 text-left text-sm font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-text)]"
                >
                  Cart →
                </button>
                <Link
                  href={SITE.docsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={onClose}
                  className="px-4 text-sm font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-text)]"
                >
                  Documentation →
                </Link>
                <div className="px-4">
                  <CtaLink href="/store" onClick={onClose} className="w-full">
                    Buy now
                  </CtaLink>
                </div>
              </motion.div>
            </div>
          </motion.nav>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
