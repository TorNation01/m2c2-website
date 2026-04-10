import type { Metadata } from "next";
import { Puzzle, ShoppingBag, Wrench } from "lucide-react";
import { SectionHeader } from "@/app/components/ui/SectionHeader";
import { GlassCard } from "@/app/components/ui/GlassCard";
import { Badge } from "@/app/components/ui/Badge";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Addons marketplace",
  description: "Preview of the M2C2 addon marketplace — themes, automations, and integrations.",
  path: "/addons",
});

const addons = [
  {
    icon: Puzzle,
    name: "Scene packs",
    text: "Curated automations for school nights, holidays, and WFH — one tap to import.",
  },
  {
    icon: Wrench,
    name: "Installer tools",
    text: "Provisioning profiles, labelled harnesses, and checklists for clean handovers.",
  },
  {
    icon: ShoppingBag,
    name: "Branded experiences",
    text: "Hospitality and retail skins with policy-aware defaults and remote update paths.",
  },
];

export default function AddonsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <Badge tone="primary" className="mb-6">
        Marketplace preview
      </Badge>
      <SectionHeader
        title="Addons that extend M2C2 without bloating it"
        description="The core stays fast. Addons layer on vertical-specific workflows, visual themes, and integration bridges — vetted before they hit your mirror."
      />
      <div className="grid gap-6 md:grid-cols-3">
        {addons.map((a, i) => (
          <GlassCard key={a.name} delay={i * 0.08}>
            <a.icon className="h-8 w-8 text-[var(--color-primary)]" />
            <h3 className="mt-4 font-display text-lg font-bold text-[var(--color-text)]">{a.name}</h3>
            <p className="mt-2 text-sm text-[var(--color-text-secondary)]">{a.text}</p>
          </GlassCard>
        ))}
      </div>
      <p className="mt-12 text-center text-sm text-[var(--color-text-muted)]">
        Developer SDK and submission guidelines ship with the docs portal.
      </p>
    </div>
  );
}
