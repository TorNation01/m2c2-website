import { randomBytes } from "crypto";

function randomLicenseSegment(length: number): string {
  const alphabet = "0123456789ABCDEFGHJKLMNPQRSTUVWXYZ";
  const bytes = randomBytes(length);
  let out = "";
  for (let i = 0; i < length; i++) {
    out += alphabet[bytes[i]! % alphabet.length];
  }
  return out;
}

/** Legacy / hardware-adjacent keys (two segments). */
export function generateLicenseKey(): string {
  return `M2C2-${randomLicenseSegment(4)}${randomLicenseSegment(4)}-${randomLicenseSegment(4)}${randomLicenseSegment(4)}`;
}

const TIER_PREFIX: Record<string, string> = {
  pro: "PRO",
  family: "FAMILY",
  developer: "DEV",
};

/** Software purchases: M2C2-PRO-XXXX-XXXX-XXXX-XXXX */
export function generateSoftwareLicenseKey(tierId: string): string {
  const mid = TIER_PREFIX[tierId] ?? "PRO";
  return `M2C2-${mid}-${randomLicenseSegment(4)}-${randomLicenseSegment(4)}-${randomLicenseSegment(4)}-${randomLicenseSegment(4)}`;
}

export function generateOrderNumber(): string {
  const t = Date.now().toString(36).toUpperCase();
  const r = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `ATX-${t}-${r}`;
}
