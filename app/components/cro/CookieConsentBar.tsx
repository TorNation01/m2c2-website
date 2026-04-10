"use client";

import { useCallback, useSyncExternalStore } from "react";
import { Button } from "@/app/components/ui/Button";

const KEY = "m2c2_cookie_consent";

export type CookieConsent = "unset" | "essential" | "all";

function getConsentSnapshot(): CookieConsent {
  if (typeof window === "undefined") return "unset";
  const v = localStorage.getItem(KEY);
  if (v === "essential" || v === "all") return v;
  return "unset";
}

function subscribeConsent(cb: () => void) {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("storage", cb);
  window.addEventListener("m2c2-consent-changed" as keyof WindowEventMap, cb as EventListener);
  return () => {
    window.removeEventListener("storage", cb);
    window.removeEventListener("m2c2-consent-changed" as keyof WindowEventMap, cb as EventListener);
  };
}

export function getStoredConsent(): CookieConsent {
  return getConsentSnapshot();
}

export function CookieConsentBar() {
  const consent = useSyncExternalStore(
    subscribeConsent,
    getConsentSnapshot,
    () => "unset" as CookieConsent
  );

  const choose = useCallback((mode: "essential" | "all") => {
    localStorage.setItem(KEY, mode);
    window.dispatchEvent(new Event("m2c2-consent-changed"));
  }, []);

  if (consent !== "unset") return null;

  return (
    <div
      role="dialog"
      aria-label="Cookie preferences"
      className="fixed bottom-0 left-0 right-0 z-[100] border-t border-[var(--color-border)] bg-[var(--color-bg-secondary)]/95 p-4 shadow-[0_-8px_32px_rgba(0,0,0,0.4)] backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-5xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-[var(--color-text-secondary)]">
          We use <strong className="text-[var(--color-text)]">Plausible Analytics</strong> (cookieless, privacy-first).
          Optional cookies support A/B tests and referral links. Essential cookies keep checkout and security working.
        </p>
        <div className="flex shrink-0 flex-wrap gap-2">
          <Button type="button" variant="secondary" className="text-xs" onClick={() => choose("essential")}>
            Essential only
          </Button>
          <Button type="button" variant="primary" className="text-xs" onClick={() => choose("all")}>
            Accept all
          </Button>
        </div>
      </div>
    </div>
  );
}
