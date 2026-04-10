import type { Metadata } from "next";
import Link from "next/link";
import { Card } from "@/app/components/ui/Card";
import { CtaLink } from "@/app/components/ui/Button";
import { SITE } from "@/lib/site";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "About Anakatech",
  description: `Anakatech — a Perth team building ${SITE.name}: privacy-first smart mirrors for families, without subscriptions.`,
  path: "/about",
});

const values = [
  {
    icon: "🔒",
    title: "Privacy First",
    body: "Your family's data is yours. We will never collect it, sell it, or even see it. Everything runs on your hardware in your home.",
  },
  {
    icon: "🇦🇺",
    title: "Proudly Australian",
    body: "Designed, built and supported from Perth, Western Australia. When you contact support, you talk to us.",
  },
  {
    icon: "💪",
    title: "No Lock-in",
    body: "M2C2 is built on open standards. The code runs on standard hardware you own. You are never locked in.",
  },
  {
    icon: "♾️",
    title: "Built to Last",
    body: "No subscriptions means we focus on making M2C2 better, not on extracting more money from you each month.",
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <header className="mx-auto max-w-3xl text-center">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-primary)]">
          {SITE.company}
        </p>
        <h1 className="font-display text-3xl font-bold tracking-tight text-[var(--color-text)] sm:text-4xl md:text-5xl">
          Built in Perth. Built for families.
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-[var(--color-text-secondary)]">
          Anakatech is a small team of smart home enthusiasts from Western Australia who got tired of expensive,
          subscription-based, privacy-invasive smart home products.
        </p>
      </header>

      <section className="mt-16 space-y-6 text-base leading-relaxed text-[var(--color-text-secondary)]">
        <h2 className="font-display text-2xl font-bold text-[var(--color-text)]">Our story</h2>
        <p>
          We started M2C2 because we wanted a smart mirror that actually worked the way we imagined — one that knew our
          family, respected our privacy, and didn&apos;t charge us every month for the privilege.
        </p>
        <p>
          After 18 months of development, hundreds of hours testing in real homes and listening to the smart home
          community, M2C2 is the product we always wished existed.
        </p>
        <p>
          We are a small team based in Perth, Western Australia. We are smart home users ourselves. We use M2C2 in our
          own homes every day. That is how we know it works.
        </p>
      </section>

      <section className="mt-20">
        <h2 className="text-center font-display text-2xl font-bold text-[var(--color-text)] sm:text-3xl">Our values</h2>
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {values.map((v) => (
            <Card key={v.title} className="p-6">
              <p className="text-2xl" aria-hidden>
                {v.icon}
              </p>
              <h3 className="mt-3 font-display text-lg font-bold text-[var(--color-text)]">{v.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-secondary)]">{v.body}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="mt-20">
        <h2 className="font-display text-2xl font-bold text-[var(--color-text)]">Our team</h2>
        <Card className="mt-6 p-8">
          <p className="text-[var(--color-text-secondary)] leading-relaxed">
            We&apos;re a small, Perth-based group of engineers and designers who care deeply about hardware that
            disappears into the home and software that doesn&apos;t phone home. No giant org chart — just people who
            ship, support, and use what we build.
          </p>
          <p className="mt-4 text-sm text-[var(--color-text-muted)]">
            Team photos coming soon. For now, say hello — we&apos;d rather talk to you than polish a headshot.
          </p>
        </Card>
      </section>

      <section className="mt-20 rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-bg-secondary)] p-8">
        <h2 className="font-display text-xl font-bold text-[var(--color-text)]">Contact</h2>
        <ul className="mt-6 space-y-3 text-sm text-[var(--color-text-secondary)]">
          <li>
            <span className="font-medium text-[var(--color-text)]">Email: </span>
            <a className="text-[var(--color-primary)] hover:underline" href={`mailto:${SITE.supportEmail}`}>
              {SITE.supportEmail}
            </a>
          </li>
          <li>
            <span className="font-medium text-[var(--color-text)]">GitHub: </span>
            <a className="text-[var(--color-primary)] hover:underline" href={SITE.github} target="_blank" rel="noreferrer">
              github.com/TorNation01
            </a>
          </li>
          <li>
            <span className="font-medium text-[var(--color-text)]">Location: </span>
            Perth, Western Australia
          </li>
        </ul>
        <div className="mt-8 flex flex-wrap gap-3">
          <CtaLink href="/contact">Get in touch</CtaLink>
          <Link
            href="/pricing"
            className="inline-flex items-center justify-center rounded-[var(--radius-button)] border border-[var(--color-border)] px-5 py-2.5 text-sm font-semibold text-[var(--color-text)] hover:border-[var(--color-border-glow)]"
          >
            View pricing
          </Link>
        </div>
      </section>
    </div>
  );
}
