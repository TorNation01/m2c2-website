import type { Metadata } from "next";
import Link from "next/link";
import { Card } from "@/app/components/ui/Card";
import { SITE } from "@/lib/site";
import { buildMetadata } from "@/lib/seo";
import { ActivateForm } from "./ActivateForm";

export const metadata: Metadata = buildMetadata({
  title: "Activate license",
  description: `Enter your ${SITE.name} license key in the mirror setup wizard — format M2C2-PRO-XXXX-… and docs links.`,
  path: "/license/activate",
});

const docsLicenseUrl = `${SITE.docsUrl}/setup/license`;

export default function LicenseActivatePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <header className="text-center">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-primary)]">
          {SITE.name}
        </p>
        <h1 className="font-display text-3xl font-bold tracking-tight text-[var(--color-text)] sm:text-4xl md:text-5xl">
          Activate your M2C2 license
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-lg text-[var(--color-text-secondary)]">
          Use the key from your purchase email in the on-mirror setup wizard. Everything stays on your hardware.
        </p>
      </header>

      <section className="mt-14">
        <h2 className="font-display text-xl font-bold text-[var(--color-text)]">How it works</h2>
        <ol className="mt-6 space-y-8 text-sm text-[var(--color-text-secondary)]">
          <li className="flex gap-4">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--color-primary)] text-sm font-bold text-white">
              1
            </span>
            <div>
              <p className="font-medium text-[var(--color-text)]">Boot M2C2 on your mirror</p>
              <p className="mt-1">
                Complete network and display setup until you reach the <strong className="text-[var(--color-text)]">License</strong>{" "}
                step in the wizard.
              </p>
              <div className="mt-3 overflow-hidden rounded-[var(--radius-button)] border border-dashed border-[var(--color-border)] bg-[var(--color-surface)]">
                <div className="flex aspect-video items-center justify-center px-4 text-center text-xs text-[var(--color-text-muted)]">
                  Screenshot: Setup wizard → License step
                </div>
              </div>
            </div>
          </li>
          <li className="flex gap-4">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--color-primary)] text-sm font-bold text-white">
              2
            </span>
            <div>
              <p className="font-medium text-[var(--color-text)]">Paste your key</p>
              <p className="mt-1">
                Copy the key from your email and paste it into the license field. Keys look like this (example format
                only):
              </p>
              <code className="mt-3 block rounded-lg border border-[var(--color-border-glow)] bg-[var(--color-bg-secondary)] px-3 py-2 font-mono text-xs text-[var(--color-primary)] sm:text-sm">
                M2C2-PRO-XXXX-XXXX-XXXX-XXXX
              </code>
              <div className="mt-3 overflow-hidden rounded-[var(--radius-button)] border border-dashed border-[var(--color-border)] bg-[var(--color-surface)]">
                <div className="flex aspect-video items-center justify-center px-4 text-center text-xs text-[var(--color-text-muted)]">
                  Screenshot: License field with key pasted
                </div>
              </div>
            </div>
          </li>
          <li className="flex gap-4">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--color-primary)] text-sm font-bold text-white">
              3
            </span>
            <div>
              <p className="font-medium text-[var(--color-text)]">Continue setup</p>
              <p className="mt-1">
                After validation, finish profiles, voice, and widgets. If you replace your SD card or Pi, you may need to
                re-enter the same key for that device — see docs for device limits per tier.
              </p>
            </div>
          </li>
        </ol>
      </section>

      <div className="mt-10 rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-bg-secondary)] p-6">
        <h3 className="font-display text-lg font-bold text-[var(--color-text)]">Documentation</h3>
        <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
          Step-by-step screenshots and troubleshooting live in the docs (URL may vary by release — use the license
          section from your docs index if this path redirects).
        </p>
        <a
          href={docsLicenseUrl}
          className="mt-4 inline-flex text-sm font-semibold text-[var(--color-primary)] hover:underline"
          target="_blank"
          rel="noopener noreferrer"
        >
          Open license setup docs →
        </a>
        <p className="mt-4 text-sm text-[var(--color-text-muted)]">
          Stuck? Email{" "}
          <a href={`mailto:${SITE.supportEmail}`} className="text-[var(--color-primary)] hover:underline">
            {SITE.supportEmail}
          </a>{" "}
          with your order number (if you have it) and a short description of what you see on screen.
        </p>
      </div>

      <Card className="mt-12 p-8">
        <h2 className="font-display text-lg font-bold text-[var(--color-text)]">Validate on the web (optional)</h2>
        <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
          If we have enabled web validation for your account, you can check that your key and email pair is recognised
          before you reach the mirror. This does not replace entering the key on the device.
        </p>
        <div className="mt-6">
          <ActivateForm />
        </div>
      </Card>

      <p className="mt-10 text-center text-sm text-[var(--color-text-muted)]">
        Need a license?{" "}
        <Link href="/license/purchase" className="text-[var(--color-primary)] hover:underline">
          Buy software
        </Link>
      </p>
    </div>
  );
}
