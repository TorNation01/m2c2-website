/** Authoritative M2C2 store catalog — prices validated server-side at checkout */

export type KitBadge = "Most Popular" | "Recommended" | "Best Value for Families" | "Premium" | "New";

export type StoreKit = {
  slug: string;
  name: string;
  tagline: string;
  shortDescription: string;
  description: string;
  priceAudCents: number;
  badge?: KitBadge;
  rating: number;
  reviewCount: number;
  includes: string[];
  notIncluded: string[];
  alsoNeed: string[];
  recommendedAddonIds: string[];
  overview: string;
  includedDetail: string[];
  specs: { label: string; value: string }[];
  setupSummary: string;
  /** Placeholder gallery — CSS gradient tokens */
  galleryThemes: readonly string[];
};

export type StoreAddon = {
  id: string;
  name: string;
  priceAudCents: number;
  shortDescription: string;
};

export const KITS: StoreKit[] = [
  {
    slug: "m2c2-bedside-kit",
    name: "M2C2 Bedside Kit",
    tagline: "Compact touchscreen for bedroom or kitchen bench",
    shortDescription: '7" Pi touchscreen, case, SD with bedside preset, power — plus M2C2 Pro.',
    description:
      "Purpose-built for small-screen mode: official Raspberry Pi 7\" touchscreen, Pi 4 4GB, official display case with stand, 32GB SD with M2C2 pre-installed using the Bedside dashboard preset (paged clock, weather, calendar). Perfect for nightstands and kitchen counters — swipe between dashboard pages like your phone.",
    priceAudCents: 19900,
    badge: "New",
    rating: 4.95,
    reviewCount: 18,
    includes: [
      "Raspberry Pi 4 4GB",
      '7" official Raspberry Pi touchscreen display',
      "Official Pi case with display mount",
      "32GB SD card (M2C2 pre-installed, bedside preset)",
      "Official Pi USB-C power supply",
      "M2C2 Pro license (1 device)",
    ],
    notIncluded: ["Battery backup", "Wall mount (case includes bench stand)"],
    alsoNeed: ["Wi‑Fi or Ethernet"],
    recommendedAddonIds: ["addon-usb-mic"],
    overview:
      "The 7\" official Raspberry Pi display is ideal for M2C2 small-screen mode — gesture keyboard, multi-page dashboards, and Hey Piper in a footprint that fits anywhere.",
    includedDetail: [
      "Raspberry Pi 4 Model B, 4GB — smooth UI for bedside and kitchen layouts",
      "Official 7\" touchscreen — capacitive multi-touch, tested with M2C2 tap and swipe gestures",
      "Official case integrates Pi + display with stable bench / counter stand",
      "32GB endurance microSD with M2C2 image and Bedside preset (swipe between clock, weather, calendar pages)",
      "Official 15W USB-C power (AU plug)",
      "M2C2 Pro license — full features including gesture keyboard and widget customisation",
    ],
    specs: [
      { label: "Display", value: '7" official Pi touchscreen (800×480)' },
      { label: "Compute", value: "Raspberry Pi 4, 4GB" },
      { label: "Touch", value: "Capacitive multi-touch" },
      { label: "Storage", value: "32GB microSD (M2C2 + preset)" },
      { label: "License", value: "M2C2 Pro (1 device)" },
    ],
    setupSummary:
      "Assemble the official case per included leaflet, insert SD, connect power — on-screen wizard walks through Wi‑Fi, profile, and optional Hey Piper in minutes.",
    galleryThemes: ["from-indigo-600/45 to-slate-900/50", "from-sky-500/35 to-blue-900/50", "from-violet-500/40 to-purple-900/45", "from-emerald-500/35 to-teal-900/45"],
  },
  {
    slug: "m2c2-starter-kit",
    name: "M2C2 Starter Kit",
    tagline: "Everything you need to build your first M2C2",
    shortDescription: "Pi 4, SD with M2C2, power, HDMI, mic, guide + Pro license.",
    description:
      "Our most popular entry: a pre-tested Raspberry Pi 4 stack with endurance SD, official power, cabling, USB microphone, printed quick start, and a single-device M2C2 Pro license. You add any HDMI TV or monitor and optional touch later.",
    priceAudCents: 34900,
    badge: "Most Popular",
    rating: 4.9,
    reviewCount: 128,
    includes: [
      "Raspberry Pi 4 4GB",
      "32GB Endurance SD card (M2C2 pre-installed)",
      "Official Pi power supply",
      "HDMI cable",
      "USB microphone",
      "Quick start guide",
      "M2C2 Pro license (1 device)",
    ],
    notIncluded: ["TV/monitor", "Touch frame (optional add-ons)"],
    alsoNeed: [
      "Any HDMI TV or monitor (we recommend 24–32\" for most installs)",
      "Network (Wi‑Fi or Ethernet)",
    ],
    recommendedAddonIds: ["addon-touch-frame", "addon-pi-camera"],
    overview:
      "The Starter Kit is the fastest way to go from zero to a live M2C2 mirror. Every part is compatibility-tested in Perth — no guesswork, no dodgy power supplies.",
    includedDetail: [
      "Raspberry Pi 4 Model B, 4GB RAM — smooth UI for dashboards and Piper",
      "Industrial 32GB microSD tuned for 24/7 wear with M2C2 image flashed",
      "Official 15.3W USB-C power supply (AU plug)",
      "High-speed HDMI cable for reliable 1080p+ output",
      "Compact USB microphone tuned for wake-word distance",
      "Printed quick start + link to full docs",
      "M2C2 Pro license key (one mirror) emailed after purchase",
    ],
    specs: [
      { label: "Compute", value: "Raspberry Pi 4, 4GB" },
      { label: "Storage", value: "32GB endurance microSD" },
      { label: "Audio in", value: "USB microphone (included)" },
      { label: "Video out", value: "HDMI 2.0" },
      { label: "Power", value: "Official 5.1V 3A USB-C" },
      { label: "License", value: "M2C2 Pro (1 device)" },
    ],
    setupSummary:
      "Flash is already done — insert SD, connect HDMI and power, follow the on-screen wizard (about 15 minutes). Full walkthrough in docs.",
    galleryThemes: ["from-sky-600/50 to-indigo-900/50", "from-slate-600/40 to-slate-900/50", "from-blue-500/30 to-cyan-800/40", "from-indigo-600/40 to-violet-900/50"],
  },
  {
    slug: "m2c2-pro-kit",
    name: "M2C2 Pro Kit",
    tagline: "The complete M2C2 experience",
    shortDescription: "8GB Pi, 128GB SD, Camera 3, PIR sensor — everything in Starter and more.",
    description:
      "Step up to 8GB RAM, larger endurance storage, Pi Camera Module 3 for face profiles, and a pre-wired PIR for presence-aware scenes. Includes M2C2 Pro license for one device.",
    priceAudCents: 54900,
    badge: "Recommended",
    rating: 4.95,
    reviewCount: 86,
    includes: [
      "Everything in Starter Kit, plus:",
      "Raspberry Pi 4 8GB",
      "128GB Endurance SD card",
      "Pi Camera Module 3",
      "PIR proximity sensor (pre-wired)",
      "M2C2 Pro license (1 device)",
    ],
    notIncluded: ["TV/monitor", "Touch frame (optional)"],
    alsoNeed: ["HDMI display", "Network"],
    recommendedAddonIds: ["addon-touch-frame", "addon-pir"],
    overview:
      "Built for households that want face recognition, smoother multitasking, and room-aware automation out of the box.",
    includedDetail: [
      "Pi 4 8GB for heavier dashboards and more concurrent widgets",
      "128GB endurance SD with M2C2 pre-installed",
      "Camera Module 3 for face profile switching",
      "Pre-wired PIR for approach / away automations",
      "All Starter inclusions (power, HDMI, mic, guide)",
      "M2C2 Pro license (1 device)",
    ],
    specs: [
      { label: "Compute", value: "Raspberry Pi 4, 8GB" },
      { label: "Storage", value: "128GB endurance microSD" },
      { label: "Vision", value: "Pi Camera Module 3" },
      { label: "Sensors", value: "PIR proximity (pre-wired)" },
      { label: "License", value: "M2C2 Pro (1 device)" },
    ],
    setupSummary:
      "Mount the camera with the included ribbon guide, connect PIR to labelled GPIO harness, then power on — wizard detects hardware automatically.",
    galleryThemes: ["from-violet-600/45 to-fuchsia-900/45", "from-cyan-500/35 to-blue-900/50", "from-emerald-600/35 to-teal-900/45", "from-amber-500/30 to-orange-900/40"],
  },
  {
    slug: "m2c2-family-kit",
    name: "M2C2 Family Kit",
    tagline: "Two mirrors for the whole home",
    shortDescription: "Two full Pro stacks + Family license + priority setup call.",
    description:
      "Two complete Pro-level hardware bundles so you can run mirrors in two rooms, plus M2C2 Family license (up to 5 mirrors) and a 30-minute priority video setup session with our Perth team.",
    priceAudCents: 89900,
    badge: "Best Value for Families",
    rating: 5,
    reviewCount: 34,
    includes: [
      "Everything in Pro Kit × 2",
      "M2C2 Family license (up to 5 mirrors)",
      "Priority setup support call (30 min video)",
    ],
    notIncluded: ["TV/monitor × 2", "Touch frames"],
    alsoNeed: ["Two HDMI displays", "Network"],
    recommendedAddonIds: ["addon-touch-frame", "addon-family-upgrade"],
    overview:
      "One checkout for two rooms — kitchen command centre plus entryway mirror, synced with Family tier features.",
    includedDetail: [
      "Two identical Pro Kit bundles (8GB Pi, 128GB SD, camera, PIR each)",
      "M2C2 Family license covering up to 5 mirrors in one household",
      "Scheduled 30-minute video onboarding with Anakatech support",
      "Coordinated shipping — both kits in one consignment when possible",
    ],
    specs: [
      { label: "Bundles", value: "2 × Pro-class stacks" },
      { label: "License", value: "M2C2 Family (≤5 mirrors)" },
      { label: "Support", value: "30 min priority video call" },
    ],
    setupSummary:
      "Book your setup call from the order email. We walk through first mirror on the call; second mirror follows the same wizard.",
    galleryThemes: ["from-rose-500/35 to-purple-900/45", "from-blue-600/40 to-indigo-900/50", "from-teal-500/35 to-cyan-900/45", "from-fuchsia-500/30 to-pink-900/40"],
  },
  {
    slug: "m2c2-touch-kit",
    name: "M2C2 Touch Kit",
    tagline: "The full touchscreen experience",
    shortDescription: "Pro Kit + 32\" USB touch frame, calibrated for M2C2.",
    description:
      "Everything in the Pro Kit plus a 32-inch USB capacitive touch overlay, pre-calibrated in software so tap targets feel native on glass installs.",
    priceAudCents: 69900,
    badge: "Premium",
    rating: 4.85,
    reviewCount: 22,
    includes: [
      "Everything in Pro Kit",
      '32" USB touch frame (compatible)',
      "Touch calibration pre-configured",
      "M2C2 Pro license (1 device)",
    ],
    notIncluded: ["Panel / TV behind touch frame (BYO or add separately)"],
    alsoNeed: ["Compatible 32\" display to pair with frame", "Network"],
    recommendedAddonIds: ["addon-pi-camera"],
    overview:
      "For installers who want tap and swipe on the wall without a separate tablet — frame ships with calibration profile for M2C2.",
    includedDetail: [
      "Full Pro Kit (8GB Pi, 128GB SD, camera, PIR, cables, mic)",
      "32\" USB touch overlay — VESA-friendly mounting notes in box",
      "M2C2 image with touch matrix pre-calibrated",
      "M2C2 Pro license (1 device)",
    ],
    specs: [
      { label: "Touch", value: '32" USB capacitive frame' },
      { label: "Base", value: "Same as Pro Kit" },
      { label: "License", value: "M2C2 Pro (1 device)" },
    ],
    setupSummary:
      "Stack frame on your panel per included diagram, connect USB to Pi, boot once — calibration runs automatically.",
    galleryThemes: ["from-cyan-500/40 to-blue-900/50", "from-slate-500/40 to-slate-800/50", "from-indigo-600/45 to-purple-900/50", "from-emerald-600/35 to-green-900/45"],
  },
];

export const ADDONS: StoreAddon[] = [
  { id: "addon-touch-frame", name: 'Touch Frame (32")', priceAudCents: 14900, shortDescription: "USB touch overlay for 32\" builds." },
  { id: "addon-pi-camera", name: "Pi Camera Module 3", priceAudCents: 4500, shortDescription: "Official camera for face recognition." },
  { id: "addon-pir", name: "PIR Sensor (pre-wired)", priceAudCents: 1500, shortDescription: "Presence detection, GPIO harness included." },
  { id: "addon-usb-mic", name: "USB Microphone", priceAudCents: 2900, shortDescription: "Spare or upgrade mic for noisy rooms." },
  { id: "addon-sd-128", name: "Extra SD Card (128GB, pre-installed)", priceAudCents: 3500, shortDescription: "Endurance card with M2C2 image." },
  { id: "addon-pro-license", name: "Additional M2C2 Pro License", priceAudCents: 4900, shortDescription: "One more device, one-time." },
  { id: "addon-family-upgrade", name: "M2C2 Family Upgrade License", priceAudCents: 4900, shortDescription: "Upgrade existing Pro to Family tier." },
];

export const SHIPPING = {
  standardAudCents: 1295,
  expressAudCents: 1995,
  waStandardAudCents: 895,
  waExpressAudCents: 1495,
  freeOverAudCents: 50000,
} as const;

export type ShippingMethodId = "standard" | "express" | "wa_standard" | "wa_express";

export function shippingCentsFor(method: ShippingMethodId, subtotalAudCents: number): number {
  if (subtotalAudCents >= SHIPPING.freeOverAudCents) return 0;
  switch (method) {
    case "standard":
      return SHIPPING.standardAudCents;
    case "express":
      return SHIPPING.expressAudCents;
    case "wa_standard":
      return SHIPPING.waStandardAudCents;
    case "wa_express":
      return SHIPPING.waExpressAudCents;
    default:
      return SHIPPING.standardAudCents;
  }
}

export function getKit(slug: string): StoreKit | undefined {
  return KITS.find((k) => k.slug === slug);
}

export function getAddon(id: string): StoreAddon | undefined {
  return ADDONS.find((a) => a.id === id);
}

export type CartLine = { kind: "kit" | "addon"; id: string; quantity: number };

export function cartSubtotalCents(lines: CartLine[]): { subtotal: number; error?: string } {
  let subtotal = 0;
  for (const line of lines) {
    if (line.quantity < 1 || line.quantity > 99) return { subtotal: 0, error: "Invalid quantity" };
    if (line.kind === "kit") {
      const k = getKit(line.id);
      if (!k) return { subtotal: 0, error: "Unknown kit" };
      subtotal += k.priceAudCents * line.quantity;
    } else {
      const a = getAddon(line.id);
      if (!a) return { subtotal: 0, error: "Unknown add-on" };
      subtotal += a.priceAudCents * line.quantity;
    }
  }
  return { subtotal };
}

export function applyPromoCode(code: string | undefined, subtotal: number): { discountCents: number } {
  if (!code?.trim()) return { discountCents: 0 };
  const c = code.trim().toUpperCase();
  if (c === "WELCOME10" || c === "M2C2") {
    return { discountCents: Math.floor(subtotal * 0.1) };
  }
  return { discountCents: 0 };
}

export function formatAud(cents: number): string {
  return new Intl.NumberFormat("en-AU", {
    style: "currency",
    currency: "AUD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(cents / 100);
}
