import { ImageResponse } from "next/og";

export const alt = "STUDIO — Design. Build. Launch. A web design and development agency.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/jpeg";

export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#08050f",
          backgroundImage:
            "radial-gradient(60% 60% at 15% 15%, rgba(139,92,246,0.28), transparent 60%), radial-gradient(50% 50% at 90% 90%, rgba(34,211,238,0.2), transparent 60%)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            fontSize: 30,
            fontWeight: 700,
            letterSpacing: -1,
            color: "#f4f2fa",
            textTransform: "uppercase",
          }}
        >
          STUDIO
          <span style={{ color: "#8b5cf6" }}>.</span>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            marginTop: 56,
            fontSize: 72,
            fontWeight: 700,
            lineHeight: 1.05,
            letterSpacing: -2,
            textTransform: "uppercase",
            color: "#f4f2fa",
          }}
        >
          <span>Design. Build.</span>
          <span style={{ color: "#8b5cf6" }}>Launch.</span>
        </div>

        <div
          style={{
            display: "flex",
            marginTop: 44,
            fontSize: 24,
            letterSpacing: 4,
            textTransform: "uppercase",
            color: "rgba(244,242,250,0.55)",
          }}
        >
          Web Design · Development · Growth
        </div>
      </div>
    ),
    { ...size }
  );
}
