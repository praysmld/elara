import { ImageResponse } from "next/og";

export const alt = "ELARA — Carry the Quiet";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#F8F6F2",
          color: "#1A1714",
          fontFamily: "Georgia, serif",
        }}
      >
        <div style={{ fontSize: 96, fontWeight: 300, letterSpacing: 28, textTransform: "uppercase" }}>
          ELARA
        </div>
        <div
          style={{
            marginTop: 24,
            fontSize: 30,
            letterSpacing: 8,
            textTransform: "uppercase",
            color: "#9E8572",
          }}
        >
          Carry the Quiet
        </div>
        <div style={{ marginTop: 48, fontSize: 22, color: "#1A1714", opacity: 0.55 }}>
          Florence-made luxury handbags
        </div>
      </div>
    ),
    { ...size },
  );
}
