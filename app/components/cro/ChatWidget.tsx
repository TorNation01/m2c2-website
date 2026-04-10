"use client";

import Script from "next/script";
import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { getStoredConsent } from "@/app/components/cro/CookieConsentBar";

export function ChatWidget() {
  const [allowChat, setAllowChat] = useState(false);
  const propertyId = process.env.NEXT_PUBLIC_TAWK_PROPERTY_ID?.trim();
  const widgetId = process.env.NEXT_PUBLIC_TAWK_WIDGET_ID?.trim();
  const tawkSrc =
    propertyId && widgetId ? `https://embed.tawk.to/${propertyId}/${widgetId}` : null;

  useEffect(() => {
    function sync() {
      setAllowChat(getStoredConsent() === "all");
    }
    sync();
    window.addEventListener("m2c2-consent-changed", sync);
    return () => window.removeEventListener("m2c2-consent-changed", sync);
  }, []);

  return (
    <>
      {allowChat && tawkSrc ? (
        <Script src={tawkSrc} strategy="lazyOnload" />
      ) : (
        <div className="fixed bottom-4 right-4 z-[60] sm:bottom-6 sm:right-6">
          <Link
            href="/contact"
            className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[var(--color-primary)] text-white shadow-[var(--shadow-glow)] transition-transform hover:scale-105"
            aria-label="Chat with us — contact form"
            title="Chat with us"
          >
            <MessageCircle className="h-6 w-6" />
          </Link>
        </div>
      )}
    </>
  );
}
