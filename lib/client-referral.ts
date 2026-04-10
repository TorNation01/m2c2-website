/** Read referral cookie set by middleware (?ref=) */
export function getReferralCodeFromCookie(): string | undefined {
  if (typeof document === "undefined") return undefined;
  const row = document.cookie.split("; ").find((c) => c.startsWith("m2c2_ref="));
  if (!row) return undefined;
  const v = row.split("=").slice(1).join("=");
  try {
    return decodeURIComponent(v);
  } catch {
    return v;
  }
}
