"use client";

import { motion, AnimatePresence } from "framer-motion";

export function MoneyBackModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-[110] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="mb-title"
        >
          <motion.div
            initial={{ scale: 0.96, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.96, opacity: 0 }}
            className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-bg-secondary)] p-6 shadow-[var(--shadow-glow)]"
          >
            <h2 id="mb-title" className="font-display text-xl font-bold text-[var(--color-text)]">
              30-day money-back guarantee
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--color-text-secondary)]">
              If you are not satisfied with your M2C2 software licence, contact us within 30 days of purchase with your
              order details. After reasonable verification, we will refund the licence fee to your original payment
              method where possible. Hardware returns follow Australian Consumer Law and our published return policy.
            </p>
            <p className="mt-3 text-xs text-[var(--color-text-muted)]">See Terms of Service for full details.</p>
            <button
              type="button"
              className="mt-6 w-full rounded-[var(--radius-button)] bg-[var(--color-primary)] py-2.5 text-sm font-semibold text-white"
              onClick={onClose}
            >
              Close
            </button>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
