import { DOCS_URL } from "@/app/config/brand";

export const SITE = {
  name: "M2C2",
  company: "Anakatech",
  /** Replace with your real ABN for production */
  abn: "12 345 678 901",
  tagline: "Your home. Smarter.",
  taglineSecondary: "The smart mirror that actually knows you.",
  origin: "Perth, Western Australia",
  url: "https://m2c2.anakatechllc.com",
  docsUrl: DOCS_URL,
  github: "https://github.com/TorNation01",
  /** Primary public repo — update if your canonical repo differs */
  githubRepo: "https://github.com/TorNation01/m2c2",
  contactEmail: "support@anakatech.com",
  supportEmail: "support@anakatech.com",
} as const;

export const NAV_MAIN = [
  { href: "/features", label: "Features" },
  { href: "/hardware", label: "Hardware" },
  { href: "/pricing", label: "Pricing" },
  { href: "/compare", label: "Compare" },
  { href: "/addons", label: "Addons" },
] as const;
