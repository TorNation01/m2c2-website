import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/site";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy",
  description: `How ${SITE.company} handles personal information for ${SITE.name}, this website, and purchases — Australian Privacy Act aligned.`,
  path: "/privacy",
});

const h2 = "mt-10 font-display text-xl font-semibold text-[var(--color-text)]";

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <h1 className="font-display text-4xl font-bold text-[var(--color-text)]">Privacy policy</h1>
      <p className="mt-2 text-sm text-[var(--color-text-muted)]">Last updated: 10 April 2026 · {SITE.company}</p>

      <div className="mt-10 space-y-4 text-sm leading-relaxed text-[var(--color-text-secondary)]">
        <p>
          {SITE.company} (“we”, “us”) respects your privacy. This policy explains how we collect, use, store, and
          disclose personal information in connection with the {SITE.name} product family, the website at{" "}
          {SITE.url.replace(/^https?:\/\//, "")}, and related support and sales channels. We aim to meet the standards
          of the <strong className="text-[var(--color-text)]">Privacy Act 1988 (Cth)</strong> and the Australian Privacy
          Principles (APPs).
        </p>

        <h2 className={h2}>1. Who this applies to</h2>
        <p>
          This policy applies to visitors to our website, people who contact us, customers who purchase software or
          hardware from us, and end users who use {SITE.name} software. If you use {SITE.name} on a device at home, much
          of your household data never leaves that device — see below.
        </p>

        <h2 className={h2}>2. What {SITE.name} software collects on your device</h2>
        <p>
          <strong className="text-[var(--color-text)]">{SITE.name} is designed to run primarily on your hardware</strong>{" "}
          (for example, a Raspberry Pi in your home). Your calendars, photos, voice interactions, face-profile data used
          for on-device recognition, smart-home state, and similar information are processed locally unless you
          explicitly enable a feature that sends data elsewhere (for example, a third-party integration you configure).
        </p>
        <p>
          We do not receive a continuous feed of that household data simply because you run {SITE.name}. We cannot “log
          in” to your mirror. If you choose to use cloud-based third-party services (e.g. a weather API, a calendar
          provider), those services are governed by their own policies.
        </p>

        <h2 className={h2}>3. License validation</h2>
        <p>
          To confirm that a copy of {SITE.name} is licensed, the software may perform a validation check with our
          servers. Typically this involves a{" "}
          <strong className="text-[var(--color-text)]">minimal technical identifier</strong> for the device (for example, a
          hashed or generated device ID) and your <strong className="text-[var(--color-text)]">license key</strong>. We
          use this to prevent abuse (e.g. the same key on more devices than your tier allows) and to support license
          recovery.
        </p>
        <p>We do not use license checks to harvest your mirror content or personal files.</p>

        <h2 className={h2}>4. What we collect through this website and email</h2>
        <p>Depending on how you interact with us, we may collect:</p>
        <ul className="list-inside list-disc space-y-2 pl-1">
          <li>
            <strong className="text-[var(--color-text)]">Contact form:</strong> name, email address, subject category,
            and message content.
          </li>
          <li>
            <strong className="text-[var(--color-text)]">Purchase flow:</strong> billing contact details, order metadata,
            and transaction references processed by our payment provider (see below). We do not store your full card
            number on our servers.
          </li>
          <li>
            <strong className="text-[var(--color-text)]">Support email:</strong> whatever you choose to include in your
            correspondence.
          </li>
          <li>
            <strong className="text-[var(--color-text)]">Basic technical data:</strong> standard server and analytics
            information such as IP address, browser type, and pages viewed — see Analytics.
          </li>
        </ul>

        <h2 className={h2}>5. Payments (Stripe)</h2>
        <p>
          Card payments are processed by <strong className="text-[var(--color-text)]">Stripe</strong>. Stripe collects
          and processes payment card data according to its own privacy policy and PCI-DSS obligations. We receive
          limited information from Stripe (for example, confirmation of payment, last four digits if shown in the
          dashboard, and customer email for receipts when provided).{" "}
          <strong className="text-[var(--color-text)]">We do not see your complete card number or CVC.</strong>
        </p>

        <h2 className={h2}>6. Website analytics</h2>
        <p>
          We may use privacy-conscious or first-party analytics to understand aggregate traffic (e.g. popular pages,
          approximate region). If we use a third-party analytics tool, we will prefer configurations that minimise
          personal data (e.g. IP anonymisation where available). If we run no analytics tool at all, this section still
          applies to server logs our host may generate.
        </p>

        <h2 className={h2}>7. Email delivery (Resend or similar)</h2>
        <p>
          Transactional email (order confirmations, license keys, responses to contact forms) may be sent via a
          transactional email provider. That provider processes recipient addresses and message content to deliver mail
          and may retain logs for reliability and abuse prevention as described in their policy.
        </p>

        <h2 className={h2}>8. Why we use personal information</h2>
        <p>We use personal information to:</p>
        <ul className="list-inside list-disc space-y-2 pl-1">
          <li>Provide software licenses, hardware fulfilment, and customer support;</li>
          <li>Process payments and prevent fraud;</li>
          <li>Improve our website and products;</li>
          <li>Comply with legal obligations; and</li>
          <li>Send essential service messages (e.g. receipts). We do not sell your personal information.</li>
        </ul>

        <h2 className={h2}>9. Disclosure to third parties</h2>
        <p>We may disclose information to:</p>
        <ul className="list-inside list-disc space-y-2 pl-1">
          <li>Payment processors (Stripe);</li>
          <li>Email delivery providers;</li>
          <li>Hosting and infrastructure providers; and</li>
          <li>Authorities when required by law or to protect safety and rights.</li>
        </ul>
        <p>
          Some of these providers may store data in jurisdictions outside Australia (e.g. the United States). Where
          required, we take steps that are reasonable in the circumstances to ensure overseas recipients handle
          information in line with the APPs, or we rely on applicable exceptions under the Privacy Act.
        </p>

        <h2 className={h2}>10. Security</h2>
        <p>
          We use reasonable technical and organisational measures to protect personal information we hold — including
          HTTPS, access controls, and reputable vendors. No method of transmission over the Internet is completely
          secure.
        </p>

        <h2 className={h2}>11. Retention and deletion</h2>
        <p>
          We retain information only as long as needed for the purposes above, including legal, accounting, and dispute
          resolution requirements. Order and license records may be kept for several years. Contact form and support
          threads are retained for a period appropriate to respond to follow-ups and improve service, then deleted or
          de-identified where reasonable.
        </p>
        <p>
          You may request deletion of personal information we hold where it is reasonable and lawful for us to do so.
          Some records (e.g. tax invoices) must be retained by law.
        </p>

        <h2 className={h2}>12. Access and correction</h2>
        <p>
          Under the Privacy Act, you may request access to personal information we hold about you and ask for
          corrections. Contact us using the details below. We will respond within a reasonable time.
        </p>

        <h2 className={h2}>13. Complaints</h2>
        <p>
          If you believe we have mishandled your personal information, please contact us first. If you are not
          satisfied, you may complain to the{" "}
          <strong className="text-[var(--color-text)]">Office of the Australian Information Commissioner (OAIC)</strong>{" "}
          — see <a className="text-[var(--color-primary)] hover:underline" href="https://www.oaic.gov.au">oaic.gov.au</a>.
        </p>

        <h2 className={h2}>14. Children</h2>
        <p>
          {SITE.name} may be used in family homes. We do not knowingly collect personal information from children for
          marketing. Parents and guardians control device setup. If you believe a child has sent us personal
          information inappropriately, contact us and we will take reasonable steps to delete it.
        </p>

        <h2 className={h2}>15. Changes</h2>
        <p>
          We may update this policy from time to time. The “Last updated” date will change; for material changes we may
          provide additional notice (e.g. on the website or by email).
        </p>

        <h2 className={h2}>16. Contact</h2>
        <p>
          Privacy questions or requests:{" "}
          <a className="text-[var(--color-primary)] hover:underline" href={`mailto:${SITE.contactEmail}`}>
            {SITE.contactEmail}
          </a>
          <br />
          {SITE.company} · {SITE.origin}
        </p>
        <p className="pt-4 text-xs text-[var(--color-text-muted)]">
          This policy is a practical summary and does not override any non-excludable rights you have under the
          Australian Consumer Law or other legislation. See also our{" "}
          <Link href="/terms" className="text-[var(--color-primary)] hover:underline">
            Terms of Service
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
