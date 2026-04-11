"use client";

import { DashboardGallery } from "@/app/components/marketing/DashboardGallery";
import { HomeFinalCta } from "@/app/components/marketing/home/HomeFinalCta";
import { AddonsMarketplaceSection } from "./AddonsMarketplaceSection";
import { DailyContentSection } from "./DailyContentSection";
import { FamilyProfilesSection } from "./FamilyProfilesSection";
import { FeaturesHero } from "./FeaturesHero";
import { GestureTypingSection } from "./GestureTypingSection";
import { HealthSection } from "./HealthSection";
import { HeyPiperSection } from "./HeyPiperSection";
import { KidsModeSection } from "./KidsModeSection";
import { MobileCompanionSection } from "./MobileCompanionSection";
import { MultiDashboardSection } from "./MultiDashboardSection";
import { PhotoFrameSection } from "./PhotoFrameSection";
import { PrivacySection } from "./PrivacySection";
import { SmartHomeHubSection } from "./SmartHomeHubSection";
import { TapToExpandSection } from "./TapToExpandSection";
import { WidgetCustomisationSection } from "./WidgetCustomisationSection";

export function FeaturesPageClient() {
  return (
    <>
      <FeaturesHero />
      <GestureTypingSection />
      <MultiDashboardSection />
      <WidgetCustomisationSection />
      <TapToExpandSection />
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
      <DashboardGallery />
      <HomeFinalCta />
    </>
  );
}
