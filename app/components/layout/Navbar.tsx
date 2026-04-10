"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, ShoppingBag, X } from "lucide-react";
import { useCartStore } from "@/stores/cart-store";
import { NAV_MAIN, SITE } from "@/lib/site";
import { MobileMenu } from "./MobileMenu";
import { CtaLink } from "@/app/components/ui/Button";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const cartCount = useCartStore((s) => s.lines.reduce((n, l) => n + l.quantity, 0));
  const setCartOpen = useCartStore((s) => s.setOpen);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <motion.header
        className="sticky top-0 z-[70] border-b transition-colors"
        animate={{
          backgroundColor: scrolled ? "rgba(5,5,15,0.72)" : "transparent",
          borderColor: scrolled ? "var(--color-border)" : "transparent",
          backdropFilter: scrolled ? "blur(16px)" : "blur(0px)",
        }}
        transition={{ duration: 0.25 }}
      >
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
          <Link href="/" className="group flex flex-col gap-0.5">
            <span
              className="font-display text-xl font-bold tracking-tight text-[var(--color-text)] transition-[text-shadow] group-hover:[text-shadow:0_0_28px_rgba(59,130,246,0.45)]"
              style={{ textShadow: "0 0 20px rgba(59,130,246,0.25)" }}
            >
              {SITE.name}
            </span>
            <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-[var(--color-text-muted)]">
              by {SITE.company}
            </span>
          </Link>

          <nav
            className="hidden items-center gap-1 md:flex"
            aria-label="Primary"
          >
            {NAV_MAIN.map((item) => {
              const active = pathname === item.href;
              return (
                <Link key={item.href} href={item.href}>
                  <motion.span
                    className={`relative px-3 py-2 text-sm font-medium transition-colors ${
                      active
                        ? "text-[var(--color-text)]"
                        : "text-[var(--color-text-secondary)] hover:text-[var(--color-text)]"
                    }`}
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {item.label}
                    {active ? (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-x-2 -bottom-0.5 h-0.5 rounded-full bg-[var(--color-primary)]"
                        style={{ boxShadow: "var(--shadow-glow)" }}
                      />
                    ) : null}
                  </motion.span>
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="relative rounded-[var(--radius-button)] border border-[var(--color-border)] p-2 text-[var(--color-text)] transition-colors hover:border-[var(--color-border-glow)] hover:bg-[var(--color-surface)]"
              aria-label={`Cart${cartCount ? `, ${cartCount} items` : ""}`}
            >
              <ShoppingBag className="h-5 w-5" />
              {cartCount > 0 ? (
                <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[var(--color-primary)] px-1 text-[10px] font-bold text-white">
                  {cartCount > 9 ? "9+" : cartCount}
                </span>
              ) : null}
            </button>
            <Link
              href={SITE.docsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-text)]"
            >
              Docs
            </Link>
            <CtaLink href="/store">Buy now</CtaLink>
          </div>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-button)] border border-[var(--color-border)] text-[var(--color-text)] transition-colors hover:border-[var(--color-border-glow)] hover:bg-[var(--color-surface)] md:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu-panel"
            onClick={() => setMobileOpen((o) => !o)}
          >
            <AnimatePresence mode="wait" initial={false}>
              {mobileOpen ? (
                <motion.span
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.15 }}
                >
                  <X className="h-5 w-5" />
                </motion.span>
              ) : (
                <motion.span
                  key="open"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.15 }}
                >
                  <Menu className="h-5 w-5" />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </motion.header>
      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
