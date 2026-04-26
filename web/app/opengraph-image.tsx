import { ImageResponse } from "next/og";

export const alt = "Aiimers Dance & Yoga Studio — Hathoj, Jaipur";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background:
            "linear-gradient(135deg, #3d1018 0%, #6B1E2C 42%, #4a1420 100%)",
          color: "#FAF3E7",
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            fontSize: 56,
            fontWeight: 700,
            letterSpacing: "-0.02em",
            marginBottom: 12,
          }}
        >
          Aiimers Dance & Yoga Studio
        </div>
        <div
          style={{
            fontSize: 26,
            opacity: 0.92,
            maxWidth: 900,
            textAlign: "center",
            lineHeight: 1.35,
          }}
        >
          Yoga classes in Jaipur · Dance classes in Hathoj Jaipur · Weight loss
          yoga Jaipur
        </div>
        <div
          style={{
            marginTop: 36,
            fontSize: 22,
            color: "#D4AF37",
            fontWeight: 600,
          }}
        >
          Book your 2-day free demo
        </div>
      </div>
    ),
    { ...size },
  );
}
