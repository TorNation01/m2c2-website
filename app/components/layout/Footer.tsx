"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Mail } from "lucide-react";
import { useState } from "react";
import toast from "react-hot-toast";
import { SITE } from "@/lib/site";
import { Button } from "@/app/components/ui/Button";
import { MoneyBackModal } from "@/app/components/trust/MoneyBackModal";

type FooterColumnLink =
  | { href: string; label: string; external?: false }
  | { href: string; label: string; external: true };

const columns: { title: string; links: FooterColumnLink[] }[] = [
  {
    title: "Product",
    links: [
      { href: "/features", label: "Features" },
      { href: "/pricing", label: "Pricing" },
      { href: "/compare", label: "Compare" },
      { href: "/addons", label: "Addons" },
      { href: SITE.docsUrl, label: "Documentation", external: true },
    ],
  },
  {
    title: "Hardware",
    links: [
      { href: "/hardware", label: "Kits & devices" },
      { href: "/store", label: "Store" },
      { href: "/license/purchase", label: "Licenses" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About" },
      { href: "/blog", label: "Blog" },
      { href: "/contact", label: "Contact" },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: "/privacy", label: "Privacy" },
      { href: "/terms", label: "Terms" },
    ],
  },
];

export function Footer() {
  const [email, setEmail] = useState("");
  const [leadEmail, setLeadEmail] = useState("");
  const [moneyBackOpen, setMoneyBackOpen] = useState(false);
  const [busy, setBusy] = useState(false);

  async function postNewsletter(addr: string, source: string) {
    const res = await fetch("/api/newsletter/subscribe", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: addr.trim(), source }),
    });
    const j = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(j.error || "Request failed");
    return j as { created?: boolean };
  }

  async function subscribe(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) {
      toast.error("Enter your email");
      return;
    }
    setBusy(true);
    try {
      await postNewsletter(email, "footer_newsletter");
      toast.success("You’re on the list — welcome aboard.");
      setEmail("");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed");
    } finally {
      setBusy(false);
    }
  }

  async function leadMagnet(e: React.FormEvent) {
    e.preventDefault();
    if (!leadEmail.trim()) {
      toast.error("Enter your email");
      return;
    }
    setBusy(true);
    try {
      await postNewsletter(leadEmail, "footer_lead_magnet");
      toast.success("Check your inbox for the Smart Mirror Buying Guide link.");
      setLeadEmail("");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed");
    } finally {
      setBusy(false);
    }
  }

  return (
    <footer id="site-footer" className="relative mt-24 border-t border-[var(--color-border)] bg-[var(--color-bg-secondary)]">
      <MoneyBackModal open={moneyBackOpen} onClose={() => setMoneyBackOpen(false)} />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--color-primary)]/50 to-transparent"
        aria-hidden
      />
      <div className="pointer-events-none absolute inset-x-0 -top-24 h-24 bg-[radial-gradient(ellipse_at_top,rgba(59,130,246,0.12),transparent_70%)]" />

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_2fr]">
          <div>
            <Link href="/" className="inline-block">
              <span className="font-display text-2xl font-bold text-[var(--color-text)]">{SITE.name}</span>
            </Link>
            <p className="mt-3 max-w-sm text-[var(--color-text-secondary)]">{SITE.tagline}</p>
            <p className="mt-2 text-sm text-[var(--color-text-muted)]">{SITE.taglineSecondary}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <motion.a
                href={SITE.github}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2 rounded-[var(--radius-button)] border border-[var(--color-border)] px-4 py-2 text-sm font-medium text-[var(--color-text-secondary)] transition-colors hover:border-[var(--color-border-glow)] hover:text-[var(--color-text)]"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                  <path d="M12 0c-6.6 0-12 5.4-12 12 0 5.3 3.4 9.8 8.2 11.4.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.4-4-1.4-.5-1.4-1.3-1.8-1.3-1.8-1.1-.7 0-.7 0-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 0-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2 0-.3-.5-1.5.2-3.2 0 0 1-.3 3.3 1.2 1-.3 2-.4 3-.4s2 .1 3 .4c2.3-1.5 3.3-1.2 3.3-1.2.7 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6 4.8-1.6 8.2-6.1 8.2-11.4 0-6.6-5.4-12-12-12z" />
                </svg>
                GitHub
              </motion.a>
              <motion.a
                href={`mailto:${SITE.contactEmail}`}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2 rounded-[var(--radius-button)] border border-[var(--color-border)] px-4 py-2 text-sm font-medium text-[var(--color-text-secondary)] transition-colors hover:border-[var(--color-border-glow)] hover:text-[var(--color-text)]"
              >
                <Mail className="h-4 w-4" />
                Contact
              </motion.a>
            </div>
          </div>

          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {columns.map((col) => (
              <div key={col.title}>
                <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-[var(--color-silver)]">
                  {col.title}
                </h3>
                <ul className="mt-4 space-y-2">
                  {col.links.map((link) => (
                    <li key={`${link.href}-${link.label}`}>
                      {link.external ? (
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-primary)]"
                        >
                          {link.label}
                        </a>
                      ) : (
                        <Link
                          href={link.href}
                          className="text-sm text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-primary)]"
                        >
                          {link.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          <div className="rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 backdrop-blur-md">
            <h3 className="font-display text-lg font-semibold text-[var(--color-text)]">Free: Smart Mirror Buying Guide</h3>
            <p className="mt-2 text-sm text-[var(--color-text-muted)]">
              The complete checklist — display, Pi, touch, budget. Delivered by email; read online or print to PDF.
            </p>
            <form onSubmit={leadMagnet} className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center">
              <input
                type="email"
                value={leadEmail}
                onChange={(e) => setLeadEmail(e.target.value)}
                placeholder="you@example.com"
                autoComplete="email"
                className="h-11 w-full flex-1 rounded-[var(--radius-button)] border border-[var(--color-border)] bg-[var(--color-bg)] px-4 text-sm text-[var(--color-text)] outline-none focus:border-[var(--color-border-glow)] focus:ring-2 focus:ring-[var(--color-primary)]/30"
              />
              <Button type="submit" variant="primary" className="shrink-0 sm:w-auto" disabled={busy}>
                Send guide
              </Button>
            </form>
          </div>

          <div className="rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 backdrop-blur-md">
            <h3 className="font-display text-lg font-semibold text-[var(--color-text)]">Newsletter</h3>
            <p className="mt-2 text-sm text-[var(--color-text-muted)]">Product updates for Australian smart-home builders. No spam.</p>
            <form onSubmit={subscribe} className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center">
              <input
                type="email"
                name="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                autoComplete="email"
                className="h-11 w-full flex-1 rounded-[var(--radius-button)] border border-[var(--color-border)] bg-[var(--color-bg)] px-4 text-sm text-[var(--color-text)] outline-none focus:border-[var(--color-border-glow)] focus:ring-2 focus:ring-[var(--color-primary)]/30"
              />
              <Button type="submit" variant="secondary" className="shrink-0 sm:w-auto" disabled={busy}>
                Subscribe
              </Button>
            </form>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-4 border-t border-[var(--color-border)] pt-8 text-xs text-[var(--color-text-muted)] sm:justify-between">
          <div className="flex flex-wrap items-center justify-center gap-3 sm:justify-start">
            <span className="rounded border border-[var(--color-border)] px-2 py-1 font-semibold text-[var(--color-text-secondary)]">🔒 TLS / SSL</span>
            <button
              type="button"
              onClick={() => setMoneyBackOpen(true)}
              className="rounded border border-[var(--color-success)]/40 bg-[var(--color-success)]/10 px-2 py-1 font-semibold text-[var(--color-success)] hover:bg-[var(--color-success)]/15"
            >
              30-day money-back
            </button>
            <span className="text-[var(--color-text-secondary)]">Visa · Mastercard · Stripe</span>
          </div>
          <p>
            ABN <span className="font-mono text-[var(--color-text-secondary)]">{SITE.abn}</span>
          </p>
        </div>

        <div className="mt-8 rounded-[var(--radius-card)] border border-dashed border-[var(--color-border)] bg-[var(--color-surface)]/50 px-4 py-6 text-center">
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">As seen in</p>
          <p className="mt-2 text-sm text-[var(--color-text-secondary)]">Press logos coming soon — building something worth writing about.</p>
        </div>

        <p className="mt-10 text-center text-xs text-[var(--color-text-muted)] sm:text-left">
          © 2026 {SITE.company}. Built in {SITE.origin}. Analytics: Plausible (cookieless).
        </p>
      </div>
    </footer>
  );
}
