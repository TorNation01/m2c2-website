import type { Metadata } from "next";
import Link from "next/link";
import { StorePageExtras } from "@/app/components/store/StorePageExtras";
import { formatAud, KITS, ADDONS } from "@/lib/catalog";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "M2C2 Shop — Kits & Accessories | Ships from Perth",
  titleAbsolute: true,
  description:
    "M2C2 Bedside Kit, Starter, Pro, Family, Touch — Raspberry Pi smart display bundles. Add-ons & checkout; ships from Perth.",
  path: "/store",
});

export default function StorePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-3xl text-center">
        <h1 className="font-display text-4xl font-bold tracking-tight text-[var(--color-text)] sm:text-5xl">
          M2C2 hardware store
        </h1>
        <p className="mt-4 text-lg text-[var(--color-text-secondary)]">
          Pre-tested kits from Perth. Add licenses, accessories, and checkout with Stripe in one flow.
        </p>
      </div>

      <ul className="mt-14 grid gap-6 sm:grid-cols-2">
        {KITS.map((p) => (
          <li key={p.slug}>
            <Link
              href={`/store/${p.slug}`}
              className="group relative flex h-full flex-col rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 transition-all hover:border-[var(--color-border-glow)] hover:shadow-[var(--shadow-glow)]"
            >
              {p.badge ? (
                <span className="absolute right-4 top-4 rounded-full bg-[var(--color-primary)]/20 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-[var(--color-primary)]">
                  {p.badge}
                </span>
              ) : null}
              <p className="text-sm font-semibold text-[var(--color-primary)]">{formatAud(p.priceAudCents)} AUD</p>
              <h2 className="mt-2 font-display text-xl font-bold text-[var(--color-text)] group-hover:text-[var(--color-primary)]">
                {p.name}
              </h2>
              <p className="mt-2 flex-1 text-sm text-[var(--color-text-secondary)]">{p.tagline}</p>
              <ul className="mt-4 space-y-1 text-xs text-[var(--color-text-muted)]">
                {p.includes.slice(0, 5).map((x) => (
                  <li key={x}>✓ {x}</li>
                ))}
              </ul>
              <span className="mt-6 text-sm font-semibold text-[var(--color-primary)]">See full details →</span>
            </Link>
          </li>
        ))}
      </ul>

      <section className="mt-20 border-t border-[var(--color-border)] pt-16">
        <h2 className="font-display text-2xl font-bold text-[var(--color-text)]">Add-ons</h2>
        <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
          Bundle extras with your kit from the product page, or add here and checkout from the cart.
        </p>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ADDONS.map((a) => (
            <li
              key={a.id}
              className="flex flex-col rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4"
            >
              <span className="font-medium text-[var(--color-text)]">{a.name}</span>
              <span className="mt-1 text-sm text-[var(--color-primary)]">{formatAud(a.priceAudCents)}</span>
              <p className="mt-2 flex-1 text-xs text-[var(--color-text-muted)]">{a.shortDescription}</p>
              <StorePageExtras addonId={a.id} />
            </li>
          ))}
        </ul>
      </section>

      <StorePageExtras wholesaleAndDiy />
    </div>
  );
}
