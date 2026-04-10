"use client";

import { HomeFinalCta } from "@/app/components/marketing/home/HomeFinalCta";
import { AddonsMarketplaceSection } from "./AddonsMarketplaceSection";
import { DailyContentSection } from "./DailyContentSection";
import { FamilyProfilesSection } from "./FamilyProfilesSection";
import { FeaturesHero } from "./FeaturesHero";
import { HealthSection } from "./HealthSection";
import { HeyPiperSection } from "./HeyPiperSection";
import { KidsModeSection } from "./KidsModeSection";
import { MobileCompanionSection } from "./MobileCompanionSection";
import { PhotoFrameSection } from "./PhotoFrameSection";
import { PrivacySection } from "./PrivacySection";
import { SmartHomeHubSection } from "./SmartHomeHubSection";

export function FeaturesPageClient() {
  return (
    <>
      <FeaturesHero />
      <HeyPiperSection />
      <FamilyProfilesSection />
      <SmartHomeHubSection />
      <KidsModeSection />
      <MobileCompanionSection />
      <PrivacySection />
      <AddonsMarketplaceSection />
      <DailyContentSection />
      <PhotoFrameSection />
      <HealthSection />
      <HomeFinalCta />
    </>
  );
}
