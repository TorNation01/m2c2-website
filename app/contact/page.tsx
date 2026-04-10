import type { Metadata } from "next";
import Link from "next/link";
import { Card } from "@/app/components/ui/Card";
import { SITE } from "@/lib/site";
import { buildMetadata } from "@/lib/seo";
import { ContactForm } from "./ContactForm";

export const metadata: Metadata = buildMetadata({
  title: "Contact",
  description: `Contact ${SITE.company} — sales, support, wholesale, and developers. We typically reply within 24 hours.`,
  path: "/contact",
});

function PerthMap() {
  const src =
    "https://www.openstreetmap.org/export/embed.html?bbox=115.72%2C-32.08%2C116.08%2C-31.88&layer=mapnik&marker=-31.9523%2C115.8613";
  return (
    <div className="overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-border)]">
      <iframe
        title="Map of Perth, Western Australia"
        src={src}
        className="h-[240px] w-full bg-[var(--color-bg-secondary)] sm:h-[280px]"
        loading="lazy"
      />
      <p className="border-t border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-2 text-center text-xs text-[var(--color-text-muted)]">
        Perth CBD · Western Australia
      </p>
    </div>
  );
}

export default function ContactPage() {
  const issuesUrl = `${SITE.githubRepo}/issues`;

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-2xl text-center lg:max-w-none lg:text-left">
        <h1 className="font-display text-3xl font-bold tracking-tight text-[var(--color-text)] sm:text-4xl md:text-5xl">
          Contact us
        </h1>
        <p className="mt-4 text-lg text-[var(--color-text-secondary)]">
          Sales, support, wholesale, or developer enquiries — we read every message.
        </p>
      </div>

      <div className="mt-12 grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="space-y-8">
          <Card className="p-6 sm:p-8">
            <h2 className="font-display text-lg font-bold text-[var(--color-text)]">Reach the team</h2>
            <ul className="mt-4 space-y-3 text-sm text-[var(--color-text-secondary)]">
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
                <span className="font-medium text-[var(--color-text)]">Based in: </span>
                Perth, Western Australia
              </li>
            </ul>
            <p className="mt-6 text-sm leading-relaxed text-[var(--color-text-muted)]">
              We typically respond within <strong className="text-[var(--color-text-secondary)]">24 hours</strong> on
              business days (AWST).
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[var(--color-text-muted)]">
              For urgent or technical issues with reproducible steps, open an issue on{" "}
              <a className="text-[var(--color-primary)] hover:underline" href={issuesUrl} target="_blank" rel="noreferrer">
                GitHub Issues
              </a>{" "}
              so the whole community can benefit from the fix.
            </p>
          </Card>

          <div>
            <h2 className="mb-3 font-display text-lg font-bold text-[var(--color-text)]">Find us</h2>
            <PerthMap />
          </div>

          <p className="text-sm text-[var(--color-text-muted)]">
            Prefer the full map?{" "}
            <a
              className="text-[var(--color-primary)] hover:underline"
              href="https://www.openstreetmap.org/?mlat=-31.9523&mlon=115.8613#map=12/-31.9523/115.8613"
              target="_blank"
              rel="noreferrer"
            >
              Open Perth on OpenStreetMap
            </a>
          </p>
        </div>

        <Card className="p-6 sm:p-8 lg:p-10">
          <h2 className="font-display text-lg font-bold text-[var(--color-text)]">Send a message</h2>
          <p className="mt-2 text-sm text-[var(--color-text-muted)]">
            Use the form for private enquiries. For bugs, GitHub Issues often get a faster engineering response.
          </p>
          <div className="mt-8">
            <ContactForm />
          </div>
          <p className="mt-8 border-t border-[var(--color-border)] pt-6 text-xs text-[var(--color-text-muted)]">
            By submitting this form you agree we may use your details to respond to your enquiry as described in our{" "}
            <Link href="/privacy" className="text-[var(--color-primary)] hover:underline">
              Privacy Policy
            </Link>
            .
          </p>
        </Card>
      </div>
    </div>
  );
}
