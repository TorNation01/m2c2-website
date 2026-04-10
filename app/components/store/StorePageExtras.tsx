"use client";

import Link from "next/link";
import { Button } from "@/app/components/ui/Button";
import { CtaLink } from "@/app/components/ui/Button";
import { SITE } from "@/lib/site";
import { useCartStore } from "@/stores/cart-store";

export function StorePageExtras({
  addonId,
  wholesaleAndDiy,
}: {
  addonId?: string;
  wholesaleAndDiy?: boolean;
}) {
  const addAddon = useCartStore((s) => s.addAddon);
  const setOpen = useCartStore((s) => s.setOpen);

  if (addonId) {
    return (
      <Button
        type="button"
        variant="secondary"
        className="mt-3 w-full text-xs"
        onClick={() => {
          addAddon(addonId, 1);
          setOpen(true);
        }}
      >
        Add to cart
      </Button>
    );
  }

  if (!wholesaleAndDiy) return null;

  return (
    <>
      <section className="mt-20 rounded-[var(--radius-card)] border border-[var(--color-border-glow)] bg-gradient-to-br from-[var(--color-primary)]/10 to-transparent p-8 sm:p-10">
        <h2 className="font-display text-2xl font-bold text-[var(--color-text)]">Want to resell M2C2 kits?</h2>
        <p className="mt-3 max-w-2xl text-[var(--color-text-secondary)]">
          We work with tech retailers, smart home installers and IT businesses across Australia.
        </p>
        <ul className="mt-6 grid gap-2 text-sm text-[var(--color-text-secondary)] sm:grid-cols-2">
          {[
            "Wholesale pricing (20–30% margin)",
            "White label options available",
            "Drop shipping available",
            "Marketing materials provided",
            "Technical training support",
            "Co-branded kits available",
          ].map((x) => (
            <li key={x} className="flex gap-2">
              <span className="text-[var(--color-success)]">✓</span>
              {x}
            </li>
          ))}
        </ul>
        <CtaLink href="/contact" className="mt-8 inline-flex">
          Apply for wholesale account →
        </CtaLink>
      </section>

      <section className="mt-16 border-t border-[var(--color-border)] pt-16">
        <h2 className="font-display text-2xl font-bold text-[var(--color-text)]">Prefer to source your own parts?</h2>
        <p className="mt-3 max-w-2xl text-[var(--color-text-secondary)]">
          Download our complete parts list with recommended suppliers and current prices (PDF).
        </p>
        <div className="mt-6 flex flex-wrap gap-4">
          <a
            href={SITE.docsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-[var(--radius-button)] border border-[var(--color-border-glow)] bg-[var(--color-surface)] px-6 py-3 text-sm font-semibold text-[var(--color-text)] hover:border-[var(--color-primary)]"
          >
            Download Parts List (PDF)
          </a>
          <span className="self-center text-sm text-[var(--color-text-muted)]">
            (Links to docs — host your PDF when ready)
          </span>
        </div>
        <p className="mt-6 text-sm font-medium text-[var(--color-text)]">Australian suppliers</p>
        <ul className="mt-2 flex flex-wrap gap-3 text-sm text-[var(--color-primary)]">
          {["Core Electronics", "Jaycar", "PiAustralia", "Amazon AU", "eBay AU"].map((name) => (
            <li key={name}>
              <span className="cursor-default hover:underline">{name}</span>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-sm text-[var(--color-text-secondary)]">
          Then purchase your{" "}
          <Link href="/license/purchase" className="font-semibold text-[var(--color-primary)] hover:underline">
            M2C2 Pro license separately →
          </Link>
        </p>
      </section>
    </>
  );
}
