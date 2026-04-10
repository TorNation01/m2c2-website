import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

function pickHero(raw: string | undefined): "a" | "b" {
  return raw === "a" || raw === "b" ? raw : Math.random() < 0.5 ? "a" : "b";
}

function pickCta(raw: string | undefined): "a" | "b" {
  return raw === "a" || raw === "b" ? raw : Math.random() < 0.5 ? "a" : "b";
}

function pickPricing(raw: string | undefined): "classic" | "compact" {
  return raw === "classic" || raw === "compact" ? raw : Math.random() < 0.5 ? "classic" : "compact";
}

export function middleware(request: NextRequest) {
  const requestHeaders = new Headers(request.headers);

  const rawHero = request.cookies.get("m2c2_ab_hero")?.value;
  const rawCta = request.cookies.get("m2c2_ab_cta")?.value;
  const rawPricing = request.cookies.get("m2c2_ab_pricing")?.value;

  const hero = pickHero(rawHero);
  const cta = pickCta(rawCta);
  const pricing = pickPricing(rawPricing);

  requestHeaders.set("x-m2c2-ab-hero", hero);
  requestHeaders.set("x-m2c2-ab-cta", cta);
  requestHeaders.set("x-m2c2-ab-pricing", pricing);

  const res = NextResponse.next({ request: { headers: requestHeaders } });

  const cookieOpts = { maxAge: 60 * 60 * 24 * 180, path: "/", sameSite: "lax" as const };

  if (rawHero !== hero) {
    res.cookies.set("m2c2_ab_hero", hero, cookieOpts);
  }
  if (rawCta !== cta) {
    res.cookies.set("m2c2_ab_cta", cta, cookieOpts);
  }
  if (rawPricing !== pricing) {
    res.cookies.set("m2c2_ab_pricing", pricing, cookieOpts);
  }

  const ref = request.nextUrl.searchParams.get("ref");
  if (ref && /^[a-zA-Z0-9_-]{1,32}$/.test(ref)) {
    res.cookies.set("m2c2_ref", ref, { maxAge: 60 * 60 * 24 * 30, path: "/", sameSite: "lax" });
  }

  return res;
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)",
  ],
};
