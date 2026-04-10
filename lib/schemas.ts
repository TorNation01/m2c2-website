import type { StoreKit } from "@/lib/catalog";
import { SITE } from "@/lib/site";
import { absoluteUrl } from "@/lib/seo";
import { PRICING_FAQ_ITEMS } from "@/lib/pricing-faq";

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE.company,
    url: SITE.url,
    logo: absoluteUrl("/opengraph-image"),
    email: SITE.supportEmail,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Perth",
      addressRegion: "WA",
      addressCountry: "AU",
    },
    sameAs: [SITE.github, SITE.githubRepo, SITE.docsUrl],
  };
}

export function softwareApplicationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: SITE.name,
    applicationCategory: "LifestyleApplication",
    operatingSystem: "Linux (Raspberry Pi)",
    offers: {
      "@type": "Offer",
      price: "49",
      priceCurrency: "AUD",
      description: "M2C2 Pro — one-time license",
    },
    description:
      "Smart mirror control centre with local AI, face profiles, and smart home integrations — built in Perth, Australia.",
    publisher: { "@type": "Organization", name: SITE.company, url: SITE.url },
  };
}

export function productSchemaForKit(kit: StoreKit) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: kit.name,
    description: kit.description,
    image: absoluteUrl(`/opengraph-image`),
    brand: { "@type": "Brand", name: SITE.company },
    sku: kit.slug,
    offers: {
      "@type": "Offer",
      url: absoluteUrl(`/store/${kit.slug}`),
      priceCurrency: "AUD",
      price: (kit.priceAudCents / 100).toFixed(2),
      availability: "https://schema.org/InStock",
      seller: { "@type": "Organization", name: SITE.company },
    },
  };
}

export function faqPageSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: PRICING_FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}
