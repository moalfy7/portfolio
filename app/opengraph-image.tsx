import { ImageResponse } from "next/og";

export const alt = "Mohanad Alfy — full-stack engineer focused on frontend";
export const size = { width: 1200, height: 630 };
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
          background: "#0A0A0A",
          color: "#FAFAF9",
          padding: "64px 72px",
          position: "relative",
        }}
      >
        {/* hairline grid */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(to right, rgba(250,250,249,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(250,250,249,0.06) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: -140,
            top: -140,
            width: 520,
            height: 520,
            borderRadius: 9999,
            background: "radial-gradient(circle, rgba(37,99,235,0.42) 0%, rgba(37,99,235,0) 68%)",
          }}
        />

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: 12,
                background: "#FAFAF9",
                color: "#0A0A0A",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 26,
                fontWeight: 700,
              }}
            >
              M
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: 24, fontWeight: 600, letterSpacing: -0.4 }}>Mohanad Alfy</span>
              <span style={{ fontSize: 15, color: "rgba(250,250,249,0.55)", letterSpacing: 2 }}>
                PORTFOLIO · CAIRO, EGYPT
              </span>
            </div>
          </div>
          <span
            style={{
              fontSize: 15,
              letterSpacing: 2.4,
              color: "#93b4f8",
              border: "1px solid rgba(250,250,249,0.18)",
              padding: "10px 18px",
              borderRadius: 999,
            }}
          >
            FRONTEND-FOCUSED FULL-STACK
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22, position: "relative" }}>
          <div style={{ width: 64, height: 5, background: "#2563EB", borderRadius: 2 }} />
          <div
            style={{
              fontSize: 68,
              lineHeight: 1.05,
              fontWeight: 700,
              letterSpacing: -2.6,
              maxWidth: 960,
            }}
          >
            Product interfaces, with the backend in view.
          </div>
          <div style={{ fontSize: 25, lineHeight: 1.4, color: "rgba(250,250,249,0.62)", maxWidth: 880 }}>
            Flagship: LOCATE — a multi-brand marketplace with customer, brand and admin portals.
            Next.js, FastAPI, PostgreSQL.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(250,250,249,0.12)",
            paddingTop: 22,
            fontSize: 19,
            color: "rgba(250,250,249,0.55)",
          }}
        >
          <span>LOCATE case study · Resume</span>
          <span style={{ color: "#FAFAF9" }}>Evidence over adjectives →</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
