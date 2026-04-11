import dynamic from "next/dynamic";
import { headers } from "next/headers";
import type { Metadata } from "next";
import { HomeDemoSection } from "./components/marketing/HomeDemoSection";
import { HomeHero } from "./components/marketing/home/HomeHero";
import { HomeAddonsBand } from "./components/marketing/home/HomeAddonsBand";
import { HomeFinalCta } from "./components/marketing/home/HomeFinalCta";
import { HomeHowItWorks } from "./components/marketing/home/HomeHowItWorks";
import { HomeKeyFeatures } from "./components/marketing/home/HomeKeyFeatures";
import { HomeLogoBar } from "./components/marketing/home/HomeLogoBar";
import { HomePricingBand } from "./components/marketing/home/HomePricingBand";
import { HomeProblem } from "./components/marketing/home/HomeProblem";
import { HomeSolution } from "./components/marketing/home/HomeSolution";
import { HomeStatsBand } from "./components/marketing/home/HomeStatsBand";
import { TrackOnMount } from "./components/analytics/TrackOnMount";
import { buildMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

const HomeTestimonials = dynamic(
  () => import("./components/marketing/home/HomeTestimonials").then((m) => m.HomeTestimonials),
  { loading: () => <div className="min-h-[200px]" aria-hidden /> }
);

export const metadata: Metadata = buildMetadata({
  title: `${SITE.name} — The Smart Mirror That Knows Your Family | ${SITE.company}`,
  titleAbsolute: true,
  description: `${SITE.taglineSecondary} Swipe keyboard, multi-dashboard pages, Raspberry Pi smart display — bedside & kitchen friendly. Voice controlled home display, touchscreen home dashboard. Perth. One-time pricing.`,
  path: "/",
});

export default async function HomePage() {
  const h = await headers();
  const heroVariant = (h.get("x-m2c2-ab-hero") as "a" | "b") || "a";
  const ctaVariant = (h.get("x-m2c2-ab-cta") as "a" | "b") || "a";

  return (
    <>
      <TrackOnMount event="AB Assignment" props={{ hero: heroVariant, cta: ctaVariant }} />
      <HomeHero heroVariant={heroVariant} ctaVariant={ctaVariant} />
      <HomeDemoSection />
      <HomeLogoBar />
      <HomeProblem />
      <HomeSolution />
      <HomeKeyFeatures />
      <HomeHowItWorks />
      <HomeTestimonials />
      <HomeStatsBand />
      <HomeAddonsBand />
      <HomePricingBand />
      <HomeFinalCta />
    </>
  );
}
