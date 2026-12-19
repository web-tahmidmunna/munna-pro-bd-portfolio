import { ImageResponse } from "next/og";
import { profile } from "@/content/site";

export const dynamic = "force-static";
export const alt = `${profile.name} — ${profile.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#06070b",
          color: "#f1f2f5",
          position: "relative",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: -160,
            top: -200,
            width: 720,
            height: 720,
            borderRadius: 9999,
            background: "radial-gradient(circle, rgba(109,139,255,0.45), rgba(109,139,255,0) 65%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 140,
            top: 260,
            width: 360,
            height: 360,
            borderRadius: 9999,
            background: "radial-gradient(circle, rgba(255,122,46,0.35), rgba(255,122,46,0) 65%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 40,
            top: 40,
            width: 520,
            height: 520,
            borderRadius: 9999,
            border: "1px solid rgba(255,255,255,0.14)",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 140,
            top: 140,
            width: 320,
            height: 320,
            borderRadius: 9999,
            border: "1px solid rgba(255,255,255,0.14)",
          }}
        />

        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 26, color: "#9097a6", letterSpacing: 4, textTransform: "uppercase" }}>
          <div style={{ width: 12, height: 12, borderRadius: 9999, background: "#ff7a2e" }} />
          {profile.location}
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 112, fontWeight: 700, letterSpacing: -5, lineHeight: 0.95 }}>Tahmid Islam</div>
          <div
            style={{
              fontSize: 112,
              fontWeight: 700,
              letterSpacing: -5,
              lineHeight: 1.05,
              backgroundImage: "linear-gradient(100deg, #6d8bff, #ff7a2e)",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            Munna
          </div>
          <div style={{ marginTop: 28, fontSize: 36, color: "#c7cbd4" }}>{profile.title}</div>
        </div>

        <div style={{ display: "flex", gap: 28, fontSize: 24, color: "#9097a6" }}>
          {profile.stats.map((s) => (
            <div key={s} style={{ display: "flex" }}>
              {s}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
