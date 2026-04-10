import { SITE } from "@/lib/site";

const guideUrl = `${SITE.url}/guides/buying-guide`;

export function welcomeEmailText(): string {
  return [
    `Hi — welcome to ${SITE.name}.`,
    "",
    `Your free guide: ${guideUrl}`,
    "",
    "Inside: how to pick a display, Pi specs, touch vs non-touch, and what to budget before you buy parts.",
    "",
    `— ${SITE.company} (Perth)`,
  ].join("\n");
}

export function day3EmailText(): string {
  return [
    `Quick win: set up ${SITE.name} in about 15 minutes`,
    "",
    `1. Flash or insert the SD, power the Pi, connect HDMI.`,
    `2. Walk the on-screen wizard — Wi‑Fi, timezone, accounts.`,
    `3. Enter your Pro trial or license key when prompted.`,
    "",
    `Full walkthrough: ${SITE.docsUrl}`,
    "",
    `— ${SITE.company}`,
  ].join("\n");
}

export function day7EmailText(): string {
  return [
    `Feature spotlight: Hey Piper`,
    "",
    "Piper runs locally on your mirror — ask for weather, control lights, or run household scenes without sending voice to the cloud.",
    "",
    `Docs: ${SITE.docsUrl}`,
    "",
    `— ${SITE.company}`,
  ].join("\n");
}

export function day14EmailText(): string {
  return [
    `Your ${SITE.name} Pro trial`,
    "",
    "If you're on the built-in trial, it may be wrapping up soon. Pro stays yours for a one-time price — no subscription.",
    "",
    `Upgrade: ${SITE.url}/license/purchase`,
    "",
    `— ${SITE.company}`,
  ].join("\n");
}
