import type { Metadata } from "next";
import "@fontsource/syne/400.css";
import "@fontsource/syne/600.css";
import "@fontsource/syne/700.css";
import "@fontsource/syne/800.css";
import "@fontsource/plus-jakarta-sans/400.css";
import "@fontsource/plus-jakarta-sans/500.css";
import "@fontsource/plus-jakarta-sans/600.css";
import "./globals.css";
import { GlobalSchemas } from "./components/seo/GlobalSchemas";
import { Providers } from "./providers";
import { SiteShell } from "./components/layout/SiteShell";
import { CustomCursor } from "./components/effects/CustomCursor";
import { GrainTexture } from "./components/effects/GrainTexture";
import { CartDrawer } from "./components/store/CartDrawer";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} — ${SITE.tagline} | ${SITE.company}`,
    template: `%s | ${SITE.name}`,
  },
  description: `${SITE.taglineSecondary} Magic Mirror Control Centre — built in ${SITE.origin}.`,
  openGraph: {
    title: `${SITE.name} by ${SITE.company}`,
    description: SITE.tagline,
    url: SITE.url,
    siteName: SITE.company,
    locale: "en_AU",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} by ${SITE.company}`,
    description: SITE.tagline,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-AU" className="h-full antialiased">
      <head>
        <link rel="dns-prefetch" href="https://plausible.io" />
      </head>
      <body className="min-h-full bg-[var(--color-bg)]">
        <GlobalSchemas />
        <Providers>
          <GrainTexture />
          <CustomCursor />
          <SiteShell>{children}</SiteShell>
          <CartDrawer />
        </Providers>
      </body>
    </html>
  );
}
