"use client";

import { ChatWidget } from "./ChatWidget";
import { CookieConsentBar } from "./CookieConsentBar";
import { ExitIntentModal } from "./ExitIntentModal";
import { ReferralLandingTracker } from "./ReferralLandingTracker";
import { SocialProofToasts } from "./SocialProofToasts";
import { StickyHomeCta } from "./StickyHomeCta";

export function CroLayer() {
  return (
    <>
      <ReferralLandingTracker />
      <ExitIntentModal />
      <StickyHomeCta />
      <SocialProofToasts />
      <ChatWidget />
      <CookieConsentBar />
    </>
  );
}
