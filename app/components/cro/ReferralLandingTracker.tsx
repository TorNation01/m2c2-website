"use client";

import { useEffect } from "react";
import { getReferralCodeFromCookie } from "@/lib/client-referral";

export function ReferralLandingTracker() {
  useEffect(() => {
    const ref = getReferralCodeFromCookie();
    if (!ref) return;
    if (sessionStorage.getItem("m2c2_ref_landing_sent")) return;
    sessionStorage.setItem("m2c2_ref_landing_sent", "1");
    void fetch("/api/referral/track", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code: ref, type: "landing" }),
    });
  }, []);
  return null;
}
