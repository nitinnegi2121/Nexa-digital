import { ImageResponse } from "next/og";

export const alt = "NEXA DIGITAL — Focused Digital Development Studio";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          background:
            "radial-gradient(circle at 82% 20%, rgba(147,51,234,0.45) 0%, rgba(7,5,16,1) 55%)",
          backgroundColor: "#070510",
          color: "#ffffff",
          fontFamily: "Inter, system-ui, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "14px",
            fontSize: "28px",
            fontWeight: 800,
            letterSpacing: "0.06em",
          }}
        >
          <span style={{ color: "#ffffff" }}>NEXA</span>
          <span style={{ color: "#A855F7" }}>DIGITAL</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", maxWidth: "880px" }}>
          <div
            style={{
              fontSize: "64px",
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              marginBottom: "22px",
            }}
          >
            Focused Digital Development Studio
          </div>
          <div
            style={{
              fontSize: "26px",
              color: "#B8B8CC",
              lineHeight: 1.4,
            }}
          >
            Business websites, landing pages, custom web applications, API &amp;
            payment integrations, and ongoing website maintenance.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            fontSize: "20px",
            color: "#D8B4FE",
          }}
        >
          <span>nexa-digital-orpin.vercel.app</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
