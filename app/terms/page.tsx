import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/site";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Terms of Service",
  description: `Terms of service, license scope, refunds, warranty, and liability for ${SITE.name} and ${SITE.company}.`,
  path: "/terms",
});

const h2 = "mt-10 font-display text-xl font-semibold text-[var(--color-text)]";

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <h1 className="font-display text-4xl font-bold text-[var(--color-text)]">Terms of service</h1>
      <p className="mt-2 text-sm text-[var(--color-text-muted)]">Last updated: 10 April 2026 · {SITE.company}</p>

      <div className="mt-10 space-y-4 text-sm leading-relaxed text-[var(--color-text-secondary)]">
        <p>
          These Terms of Service (“Terms”) govern your access to and use of {SITE.name} software, hardware kits sold by{" "}
          {SITE.company} (“we”, “us”), and our website. By purchasing, downloading, or using our products, you agree to
          these Terms. If you do not agree, do not use the products.
        </p>

        <h2 className={h2}>1. Australian Consumer Law</h2>
        <p>
          Our goods and services come with guarantees that cannot be excluded under the{" "}
          <strong className="text-[var(--color-text)]">Australian Consumer Law (ACL)</strong>. Nothing in these Terms
          limits those non-excludable rights. Where liability can be limited, our liability is limited as described
          below.
        </p>

        <h2 className={h2}>2. Software licence</h2>
        <p>
          When you purchase a software licence, we grant you a{" "}
          <strong className="text-[var(--color-text)]">non-exclusive, non-transferable</strong> licence to use {SITE.name}{" "}
          according to the tier you purchased:
        </p>
        <ul className="list-inside list-disc space-y-2 pl-1">
          <li>
            <strong className="text-[var(--color-text)]">Pro:</strong> typically one (1) mirror / device at a time per
            licence key, unless otherwise stated at purchase.
          </li>
          <li>
            <strong className="text-[var(--color-text)]">Family:</strong> up to five (5) devices in a single household,
            as described at purchase.
          </li>
          <li>
            <strong className="text-[var(--color-text)]">Developer:</strong> broader rights for development and
            publishing as described at purchase, subject to the Developer agreement or addendum if we provide one.
          </li>
        </ul>
        <p>
          You may not redistribute, sell, or lease the software separately from an authorised sale by us. You may not
          reverse engineer the software except to the extent permitted by law. We may use technical measures (including
          online licence validation) to enforce device limits.
        </p>

        <h2 className={h2}>3. Updates</h2>
        <p>
          We may provide updates, patches, or new versions. Unless stated otherwise at purchase, updates for your tier
          are part of the product experience. We may deprecate features where reasonably necessary for security or
          compatibility.
        </p>

        <h2 className={h2}>4. Acceptable use</h2>
        <p>You agree not to:</p>
        <ul className="list-inside list-disc space-y-2 pl-1">
          <li>Use {SITE.name} in violation of any law or third-party rights;</li>
          <li>Attempt to disrupt our services, licence servers, or other users;</li>
          <li>Use {SITE.name} to harass, harm, or monitor individuals without lawful authority and consent;</li>
          <li>Share or publish licence keys except within your household as permitted by your tier;</li>
          <li>Misrepresent affiliation with {SITE.company} or {SITE.name}.</li>
        </ul>

        <h2 className={h2}>5. Hardware</h2>
        <p>
          Hardware kits are described on product pages. Specifications may change between batches where we substitute
          equivalent components. You are responsible for safe installation (mounting, power, ventilation) and compliance
          with local electrical and building rules where applicable.
        </p>

        <h2 className={h2}>6. Refunds — software</h2>
        <p>
          <strong className="text-[var(--color-text)]">30-day money-back guarantee (software):</strong> If you are not
          satisfied with your {SITE.name} software licence, contact us within <strong>30 days</strong> of purchase at{" "}
          {SITE.supportEmail} with your order details. If your request meets our reasonable verification checks, we will
          refund the software licence fee to your original payment method where possible. After a refund, your licence
          key may be revoked.
        </p>

        <h2 className={h2}>7. Returns — hardware</h2>
        <p>
          Hardware returns are handled under the ACL and any return policy published at checkout. Change-of-mind
          returns may be offered at our discretion where goods are unused and in original packaging; shipping costs may
          apply.
        </p>

        <h2 className={h2}>8. Warranty — hardware kits</h2>
        <p>
          {SITE.company} hardware kits include a <strong className="text-[var(--color-text)]">12-month warranty</strong>{" "}
          from the date of purchase against defects in materials and workmanship under normal home use. To make a claim,
          contact {SITE.supportEmail} with proof of purchase and a description of the fault. Remedies may include repair,
          replacement, or refund as required by the ACL.
        </p>
        <p>
          The warranty does not cover misuse, liquid damage, unauthorised modification, or consumables (e.g. SD card
          wear beyond normal life) except where the ACL provides otherwise.
        </p>

        <h2 className={h2}>9. Disclaimer — software</h2>
        <p>
          Except as required by law, the software is provided on an “as is” and “as available” basis. We do not warrant
          uninterrupted or error-free operation. You are responsible for backups and for how you configure
          integrations with third-party services.
        </p>

        <h2 className={h2}>10. Limitation of liability</h2>
        <p>
          To the maximum extent permitted by law, our total liability for loss arising from these Terms or the products
          (where liability can be limited) is limited to{" "}
          <strong className="text-[var(--color-text)]">the amount you paid us for the relevant product in the 12 months</strong>{" "}
          before the claim, or re-supply of the affected service, whichever we choose.
        </p>
        <p>
          We are not liable for indirect, consequential, or special loss (including lost profits or data) except where
          the ACL or other law requires otherwise.
        </p>

        <h2 className={h2}>11. Indemnity</h2>
        <p>
          You indemnify us against claims arising from your misuse of the products, your breach of these Terms, or your
          violation of third-party rights, except to the extent caused by our fraud or wilful misconduct.
        </p>

        <h2 className={h2}>12. Suspension</h2>
        <p>
          We may suspend or terminate access to licence validation or support where we reasonably believe there is fraud,
          abuse, or a material breach of these Terms.
        </p>

        <h2 className={h2}>13. Governing law</h2>
        <p>
          These Terms are governed by the laws of <strong className="text-[var(--color-text)]">Western Australia,
          Australia</strong>. You submit to the non-exclusive jurisdiction of the courts of Western Australia and the
          Federal Court of Australia sitting in Western Australia.
        </p>

        <h2 className={h2}>14. Changes</h2>
        <p>
          We may update these Terms. The updated date will be revised. Continued use after notice constitutes acceptance
          of reasonable changes. Material changes to paid services may be communicated by email or on the website.
        </p>

        <h2 className={h2}>15. Contact</h2>
        <p>
          Legal and general enquiries:{" "}
          <a className="text-[var(--color-primary)] hover:underline" href={`mailto:${SITE.contactEmail}`}>
            {SITE.contactEmail}
          </a>
        </p>
        <p className="pt-4 text-xs text-[var(--color-text-muted)]">
          See our{" "}
          <Link href="/privacy" className="text-[var(--color-primary)] hover:underline">
            Privacy Policy
          </Link>{" "}
          for how we handle personal information.
        </p>
      </div>
    </div>
  );
}
