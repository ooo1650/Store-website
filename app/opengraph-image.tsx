import { ImageResponse } from "next/og";

import { getSettings } from "@/lib/api";

export const alt = "Premium Shoe: genuine sports shoes in Kathmandu";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const dynamic = "force-static"; // drawn once at build time (static export)

export default async function OpengraphImage() {
  const s = await getSettings();
  const accent = /^#[0-9a-fA-F]{6}$/.test(s.accent_color) ? s.accent_color : "#FF5A1F";
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        background: "#F6F5F2",
        position: "relative",
        padding: 80,
        flexDirection: "column",
        justifyContent: "flex-end",
      }}
    >
      <div
        style={{
          position: "absolute",
          right: -80,
          top: -40,
          width: 420,
          height: 760,
          background: accent,
          transform: "skewX(-18deg)",
        }}
      />
      <div style={{ fontSize: 30, fontWeight: 700, letterSpacing: 6, color: "#3A3A40", textTransform: "uppercase" }}>
        Kathmandu · Sports shoes
      </div>
      <div
        style={{
          fontSize: 150,
          fontWeight: 900,
          color: "#0E0E10",
          lineHeight: 0.9,
          letterSpacing: -4,
          textTransform: "uppercase",
          marginTop: 16,
        }}
      >
        {s.shop_name}
      </div>
      <div style={{ fontSize: 36, color: "#3A3A40", marginTop: 28 }}>
        Genuine pairs. Cash on delivery. We call to confirm.
      </div>
    </div>,
    size,
  );
}
