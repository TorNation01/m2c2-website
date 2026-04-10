"use client";

import { AnalyticsProvider } from "@/app/components/analytics/AnalyticsProvider";
import { Toaster } from "@/app/components/ui/Toast";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <AnalyticsProvider>
      {children}
      <Toaster />
    </AnalyticsProvider>
  );
}
