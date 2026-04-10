export type SoftwareTierId = "pro" | "family" | "developer";

export type SoftwareTier = {
  id: SoftwareTierId;
  name: string;
  shortLabel: string;
  description: string;
  priceAudCents: number;
  billing: "one_time" | "annual";
  highlights: string[];
};

export const SOFTWARE_TIERS: SoftwareTier[] = [
  {
    id: "pro",
    name: "M2C2 Pro",
    shortLabel: "Pro",
    description: "Full features for one mirror — one-time purchase.",
    priceAudCents: 4900,
    billing: "one_time",
    highlights: [
      "All Pro widgets & automations",
      "Addon marketplace",
      "OTA updates & email support",
    ],
  },
  {
    id: "family",
    name: "M2C2 Family",
    shortLabel: "Family",
    description: "Up to five mirrors in one household — one-time purchase.",
    priceAudCents: 8900,
    billing: "one_time",
    highlights: ["Everything in Pro", "Up to 5 devices", "Priority support"],
  },
  {
    id: "developer",
    name: "M2C2 Developer",
    shortLabel: "Developer",
    description: "Build and publish addons — billed annually.",
    priceAudCents: 14900,
    billing: "annual",
    highlights: ["Everything in Family", "Addon SDK & publishing", "API access"],
  },
];

export function getSoftwareTier(id: string): SoftwareTier | undefined {
  return SOFTWARE_TIERS.find((t) => t.id === id);
}

export function formatTierPriceLabel(tier: SoftwareTier): string {
  const base = (tier.priceAudCents / 100).toLocaleString("en-AU", {
    style: "currency",
    currency: "AUD",
    minimumFractionDigits: tier.priceAudCents % 100 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  });
  return tier.billing === "annual" ? `${base}/yr` : base;
}
