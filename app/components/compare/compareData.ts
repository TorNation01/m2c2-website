export const COMPETITOR_COLUMNS = [
  { id: "m2c2", label: "M2C2 Pro", short: "M2C2", highlight: true },
  { id: "dakboard", label: "DAKboard", short: "DAKboard", highlight: false },
  { id: "magicmirror", label: "MagicMirror²", short: "MM²", highlight: false },
  { id: "echo", label: "Amazon Echo Show 15", short: "Echo 15", highlight: false },
  { id: "skylight", label: "Skylight Calendar", short: "Skylight", highlight: false },
  { id: "kits", label: "Generic Smart Mirror Kits", short: "Kits", highlight: false },
] as const;

export type CompetitorId = Exclude<(typeof COMPETITOR_COLUMNS)[number]["id"], "m2c2">;

export const COMPARISON_ROWS: { label: string; cells: readonly string[] }[] = [
  {
    label: "Pricing",
    cells: [
      "$49 one-time",
      "$9/mo ($108/yr)",
      "Free (complex setup)",
      "$320 + not a mirror",
      "$159 + $39/yr",
      "$400–800 hardware only",
    ],
  },
  {
    label: "Touch screen",
    cells: ["✅", "✅", "❌", "✅", "✅", "✅"],
  },
  {
    label: "Voice assistant",
    cells: ["✅", "❌", "❌", "✅", "❌", "❌"],
  },
  {
    label: "AI-powered (Claude)",
    cells: ["✅", "❌", "❌", "Alexa", "❌", "❌"],
  },
  {
    label: "Face recognition",
    cells: ["✅", "❌", "❌", "❌", "❌", "❌"],
  },
  {
    label: "Family profiles",
    cells: ["✅", "Limited", "❌", "❌", "❌", "❌"],
  },
  {
    label: "Kids Mode",
    cells: ["✅", "❌", "❌", "❌", "❌", "❌"],
  },
  {
    label: "Smart home control",
    cells: ["✅", "Limited", "✅", "✅", "❌", "❌"],
  },
  {
    label: "Mobile companion app",
    cells: ["✅", "✅", "❌", "✅", "✅", "❌"],
  },
  {
    label: "Gesture keyboard (swipe typing)",
    cells: ["✅", "❌", "❌", "❌", "❌", "❌"],
  },
  {
    label: "Small screen / paged dashboards",
    cells: ["✅", "✅", "❌", "❌", "❌", "❌"],
  },
  {
    label: "Widget customisation (per widget)",
    cells: ["✅", "Limited", "✅", "❌", "❌", "❌"],
  },
  {
    label: "Default photo pack included",
    cells: ["✅", "❌", "❌", "❌", "❌", "❌"],
  },
  {
    label: "Google Calendar",
    cells: ["✅", "✅", "✅", "✅", "✅", "❌"],
  },
  {
    label: "News feed",
    cells: ["✅", "✅", "✅", "❌", "❌", "❌"],
  },
  {
    label: "Weather",
    cells: ["✅", "✅", "✅", "✅", "✅", "❌"],
  },
  {
    label: "Photo frame / screensaver",
    cells: ["✅", "✅", "✅", "❌", "❌", "❌"],
  },
  {
    label: "100% local / private",
    cells: ["✅", "❌", "✅", "❌", "❌", "N/A"],
  },
  {
    label: "No cloud dependency",
    cells: ["✅", "❌", "✅", "❌", "❌", "N/A"],
  },
  {
    label: "Addon marketplace",
    cells: ["✅", "❌", "✅", "❌", "❌", "❌"],
  },
  {
    label: "OTA updates",
    cells: ["✅", "✅", "❌", "✅", "✅", "N/A"],
  },
  {
    label: "Health tracking",
    cells: ["✅", "❌", "❌", "❌", "❌", "❌"],
  },
  {
    label: "Sports tracker",
    cells: ["✅", "❌", "❌", "❌", "❌", "❌"],
  },
  {
    label: "Actual mirror",
    cells: ["✅", "❌", "❌", "❌", "❌", "✅"],
  },
  {
    label: "Technical setup required",
    cells: ["Minimal", "High", "High", "Low", "Low", "Very high"],
  },
  {
    label: "Monthly cost after purchase",
    cells: ["$0", "$9", "$0", "$0", "$3.25", "$0"],
  },
];

const M2C2_PRO_LICENSE = 49;

export function competitorTotalCost(id: CompetitorId, years: number): number {
  const y = Math.max(1, Math.min(5, years));
  switch (id) {
    case "dakboard":
      return 9 * 12 * y;
    case "magicmirror":
      return 0;
    case "echo":
      return 320;
    case "skylight":
      return 159 + 39 * y;
    case "kits":
      return 600;
    default:
      return 0;
  }
}

export function m2c2ProTotal(): number {
  return M2C2_PRO_LICENSE;
}

export function formatUsd(n: number): string {
  return n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
}

export const TCO_COMPETITORS: {
  id: CompetitorId;
  label: string;
  footnote?: string;
}[] = [
  { id: "dakboard", label: "DAKboard", footnote: "Assumes $9/mo; display hardware not included." },
  { id: "magicmirror", label: "MagicMirror²", footnote: "Software only; hardware and your time extra." },
  { id: "echo", label: "Echo Show 15", footnote: "Device MSRP; excludes optional subscriptions." },
  {
    id: "skylight",
    label: "Skylight Calendar",
    footnote: "$159 device + $39/yr × years selected.",
  },
  { id: "kits", label: "Generic Smart Mirror Kits", footnote: "Mid-range kit estimate; no polished software included." },
];
