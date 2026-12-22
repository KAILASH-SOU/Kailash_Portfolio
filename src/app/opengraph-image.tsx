import { ImageResponse } from "next/og";
import { heroMetrics, profile } from "@/data/portfolio";

export const dynamic = "force-static";
export const alt = `${profile.name} — ${profile.headline}`;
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
          padding: "60px 72px",
          background:
            "radial-gradient(900px circle at 50% -20%, rgba(56,189,248,0.22), transparent 60%), #09090B",
          color: "#FAFAFA",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", fontSize: 28, color: "#A1A1AA", letterSpacing: -0.5 }}>
            {profile.handle}
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              fontSize: 20,
              color: "#10B981",
              border: "1px solid rgba(16,185,129,0.35)",
              borderRadius: 999,
              padding: "8px 18px",
            }}
          >
            <div style={{ width: 10, height: 10, borderRadius: 999, background: "#10B981" }} />
            {profile.status}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ display: "flex", fontSize: 30, color: "#38BDF8" }}>
            {profile.name} · Backend · AI · Systems
          </div>
          <div style={{ display: "flex", fontSize: 60, fontWeight: 700, lineHeight: 1.08, letterSpacing: -2 }}>
            {profile.headline}
          </div>
        </div>

        <div style={{ display: "flex", gap: 16 }}>
          {heroMetrics.slice(0, 3).map((m) => (
            <div
              key={m.label}
              style={{
                display: "flex",
                flexDirection: "column",
                flex: 1,
                padding: "18px 22px",
                borderRadius: 14,
                border: "1px solid rgba(255,255,255,0.1)",
                background: "#111114",
              }}
            >
              <div style={{ display: "flex", fontSize: 32, fontWeight: 700 }}>{m.value}</div>
              <div style={{ display: "flex", fontSize: 19, color: "#A1A1AA", marginTop: 6 }}>{m.label}</div>
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
