"use client";

import PlausibleProvider from "next-plausible";
import type { ComponentProps } from "react";

export function AnalyticsProvider({ children }: { children: React.ReactNode }) {
  const domain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN?.trim();
  if (!domain) {
    return <>{children}</>;
  }
  const scriptProps = { "data-domain": domain, defer: true } as ComponentProps<
    typeof PlausibleProvider
  >["scriptProps"];
  return (
    <PlausibleProvider
      src="https://plausible.io/js/script.js"
      scriptProps={scriptProps}
      init={{ captureOnLocalhost: true }}
      enabled={Boolean(domain)}
    >
      {children}
    </PlausibleProvider>
  );
}
