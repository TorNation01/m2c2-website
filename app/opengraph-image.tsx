import { ImageResponse } from "next/og";
import { SITE } from "@/lib/site";

export const runtime = "nodejs";
export const alt = `${SITE.name} — ${SITE.company}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "center",
          background: "linear-gradient(135deg, #000008 0%, #0a0a2e 50%, #05050f 100%)",
          padding: 72,
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div style={{ fontSize: 28, color: "#60a5fa", fontWeight: 700, letterSpacing: "0.15em" }}>
          {SITE.company.toUpperCase()}
        </div>
        <div style={{ marginTop: 24, fontSize: 72, fontWeight: 800, color: "#f8fafc", lineHeight: 1.05 }}>
          {SITE.name}
        </div>
        <div style={{ marginTop: 20, fontSize: 32, color: "#94a3b8", maxWidth: 800, lineHeight: 1.35 }}>
          {SITE.taglineSecondary}
        </div>
        <div style={{ marginTop: 40, fontSize: 22, color: "#3b82f6" }}>Built in Perth, Western Australia</div>
      </div>
    ),
    { ...size }
  );
}
