import type { Metadata } from "next";
import { SectionHeader } from "@/app/components/ui/SectionHeader";
import { Badge } from "@/app/components/ui/Badge";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Blog",
  description: "Stories from Anakatech about M2C2, smart homes, and building in Perth.",
  path: "/blog",
});

export default function BlogPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6 lg:px-8">
      <Badge tone="warning" className="mb-6">
        Coming soon
      </Badge>
      <SectionHeader
        align="left"
        title="Blog"
        description="Deep dives on mirror UX, Australian smart-home installs, and what we are shipping next. We are finishing the first posts — check back shortly."
      />
      <div className="mt-10 rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] p-8 backdrop-blur-md">
        <p className="text-[var(--color-text-secondary)]">
          Want early access?{" "}
          <a
            href="/contact"
            className="font-medium text-[var(--color-primary)] hover:underline"
          >
            Contact us
          </a>{" "}
          or subscribe in the footer.
        </p>
      </div>
    </div>
  );
}
