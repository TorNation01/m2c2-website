import type { Metadata } from "next";
import Link from "next/link";
import { HardwareScreenSizes } from "@/app/components/hardware/HardwareScreenSizes";
import { GlassCard } from "@/app/components/ui/GlassCard";
import { CtaLink } from "@/app/components/ui/Button";
import { formatAud, KITS } from "@/lib/catalog";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "M2C2 Hardware Kits — Everything You Need",
  titleAbsolute: true,
  description:
    "M2C2 hardware guide — Raspberry Pi, display, SD, sensors, DIY vs pre-tested kits shipped from Perth.",
  path: "/hardware",
});

const components = [
  {
    title: "Raspberry Pi 4",
    what: "The brain of M2C2 — runs the OS, UI, Piper, and smart home bridges.",
    why: "Needs enough RAM for smooth widgets and optional camera / face models.",
    model: "Pi 4 with 4GB (Starter) or 8GB (Pro / Family / Touch)",
    buy: "Core Electronics · PiAustralia · Jaycar",
    kits: "All Anakatech kits",
  },
  {
    title: "microSD card",
    what: "Boot storage with the M2C2 image pre-flashed.",
    why: "Mirror UIs write often — endurance-rated cards last years, not weeks.",
    model: "32GB (Starter) or 128GB endurance (Pro+)",
    buy: "Amazon AU · local Pi retailers",
    kits: "All kits include flashed SD",
  },
  {
    title: "Official USB-C power supply",
    what: "Stable 5.1V / 3A power for Pi + peripherals.",
    why: "Under-voltage causes random reboots that look like “software bugs”.",
    model: "Official Raspberry Pi 15W supply (AU plug)",
    buy: "PiAustralia · Core Electronics",
    kits: "All kits",
  },
  {
    title: "HDMI cable",
    what: "Connects Pi to your TV or monitor.",
    why: "Cheap cables can drop signal behind glass or long cable runs.",
    model: "High-speed HDMI 2.0, 1–2m typical",
    buy: "Jaycar · Amazon AU",
    kits: "Starter and above",
  },
  {
    title: "USB microphone",
    what: "Captures wake word and voice commands for Hey Piper.",
    why: "Consistent sensitivity across rooms; we test models that reject fan noise.",
    model: "Compact USB mic (included SKU)",
    buy: "Electronics retailers",
    kits: "Starter and above",
  },
  {
    title: "Pi Camera Module",
    what: "Optional vision for face recognition and presence.",
    why: "Lets M2C2 switch profiles before anyone speaks.",
    model: "Camera Module 3",
    buy: "Core Electronics · PiAustralia",
    kits: "Pro, Family, Touch (+ add-on)",
  },
  {
    title: "PIR sensor",
    what: "Detects motion for sleep/wake scenes and hallway automations.",
    why: "Reduces false triggers vs camera-only heuristics in low light.",
    model: "Pre-wired PIR with GPIO harness",
    buy: "DIY: generic PIR + resistor kit",
    kits: "Pro, Family, Touch",
  },
  {
    title: "Display / touch frame",
    what: "Any HDMI panel; touch frame adds fingertip control on glass installs.",
    why: "Not bundled — everyone’s wall and bezel depth differs.",
    model: '24–32" HDMI panel + optional 32" USB touch overlay',
    buy: "TV retailers · specialist touch vendors",
    kits: "Touch Kit includes 32\" frame; display still BYO",
  },
] as const;

export default function HardwarePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-3xl text-center">
        <h1 className="font-display text-4xl font-bold tracking-tight text-[var(--color-text)] sm:text-5xl">
          Everything you need. Nothing you don&apos;t.
        </h1>
        <p className="mt-4 text-lg text-[var(--color-text-secondary)]">
          Build your M2C2 with our pre-tested kits or source your own components.
        </p>
      </div>

      <div className="mt-16 grid gap-6 md:grid-cols-2">
        {components.map((c, i) => (
          <GlassCard key={c.title} delay={i * 0.04}>
            <div className="flex gap-4">
              <div
                className="h-24 w-28 shrink-0 rounded-lg border border-white/10 bg-gradient-to-br from-[var(--color-primary)]/20 to-cyan-500/10"
                aria-hidden
              />
              <div className="min-w-0 flex-1">
                <h2 className="font-display text-lg font-bold text-[var(--color-text)]">{c.title}</h2>
                <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
                  <span className="font-medium text-[var(--color-text)]">What:</span> {c.what}
                </p>
                <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
                  <span className="font-medium text-[var(--color-text)]">Why:</span> {c.why}
                </p>
                <p className="mt-1 text-xs text-[var(--color-text-muted)]">
                  <span className="font-semibold text-[var(--color-silver)]">Recommended:</span> {c.model}
                </p>
                <p className="mt-1 text-xs text-[var(--color-text-muted)]">
                  <span className="font-semibold text-[var(--color-silver)]">DIY buy:</span> {c.buy}
                </p>
                <p className="mt-1 text-xs font-medium text-[var(--color-primary)]">
                  Included in: {c.kits}
                </p>
              </div>
            </div>
          </GlassCard>
        ))}
      </div>

      <HardwareScreenSizes />

      <section className="mt-20 rounded-[var(--radius-card)] border border-[var(--color-border-glow)] bg-[var(--color-bg-secondary)] p-8 sm:p-10">
        <h2 className="font-display text-2xl font-bold text-[var(--color-text)]">DIY vs Starter Kit</h2>
        <div className="mt-8 grid gap-8 md:grid-cols-2">
          <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6">
            <h3 className="font-display text-lg font-semibold text-[var(--color-text)]">DIY sourcing</h3>
            <p className="mt-2 text-3xl font-bold text-[var(--color-text)]">$280–400 AUD</p>
            <p className="mt-2 text-sm text-[var(--color-text-muted)]">Typical spend + your time to research, order, and test.</p>
          </div>
          <div className="rounded-xl border-2 border-[var(--color-primary)] bg-[var(--color-primary)]/5 p-6 shadow-[var(--shadow-glow)]">
            <h3 className="font-display text-lg font-semibold text-[var(--color-text)]">M2C2 Starter Kit</h3>
            <p className="mt-2 text-3xl font-bold text-[var(--color-primary)]">{formatAud(34900)} AUD</p>
            <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
              Everything tested and ready — Pi, SD with M2C2, power, HDMI, mic, guide, Pro license.
            </p>
          </div>
        </div>
        <p className="mt-8 text-center font-display text-lg font-semibold text-[var(--color-text)]">
          Our kits save you 10+ hours of research and testing
        </p>
      </section>

      <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {KITS.map((p, i) => (
          <GlassCard key={p.slug} delay={i * 0.05}>
            <p className="text-xs font-semibold text-[var(--color-primary)]">{formatAud(p.priceAudCents)}</p>
            <h3 className="mt-2 font-display text-lg font-bold text-[var(--color-text)]">{p.name}</h3>
            <p className="mt-2 text-sm text-[var(--color-text-secondary)]">{p.shortDescription}</p>
            <ul className="mt-4 space-y-1 text-xs text-[var(--color-text-muted)]">
              {p.includes.slice(0, 4).map((x) => (
                <li key={x}>· {x}</li>
              ))}
            </ul>
            <Link href={`/store/${p.slug}`} className="mt-4 inline-block text-sm font-semibold text-[var(--color-primary)] hover:underline">
              View in store →
            </Link>
          </GlassCard>
        ))}
      </div>

      <div className="mt-14 flex flex-wrap justify-center gap-4">
        <CtaLink href="/store">Open store</CtaLink>
        <Link
          href="/contact"
          className="inline-flex items-center justify-center rounded-[var(--radius-button)] border border-[var(--color-border)] px-6 py-2.5 text-sm font-semibold text-[var(--color-text)] hover:border-[var(--color-border-glow)]"
        >
          Installer enquiry
        </Link>
      </div>
    </div>
  );
}
