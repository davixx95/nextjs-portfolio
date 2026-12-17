import { ImageResponse } from "next/og";
import stackData from "@/data/stack.json";
import { PROFILE, yearsLabel } from "@/lib/profile";

// Rendered once at build time (static export), served as /opengraph-image.png
export const dynamic = "force-static";
export const alt = `${PROFILE.name}, ${PROFILE.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const EMERALD = "#34d399";
const MUTED = "#94a3b8";

export default function OpenGraphImage() {
  const stack = (stackData as string[]).slice(0, 5);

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
          backgroundColor: "#0b1120",
          backgroundImage:
            "radial-gradient(circle at 85% 20%, rgba(16,185,129,0.22), transparent 55%)",
          color: "#f8fafc",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              display: "flex",
              padding: "8px 18px",
              borderRadius: 999,
              border: `2px solid ${EMERALD}`,
              color: EMERALD,
              fontSize: 22,
              letterSpacing: 2,
            }}
          >
            {PROFILE.availability.toUpperCase()}
          </div>
          <div style={{ display: "flex", color: MUTED, fontSize: 24 }}>
            {`${PROFILE.location} · Remote · ${PROFILE.workAuthorization}`}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ display: "flex", fontSize: 84, fontWeight: 800, letterSpacing: -2 }}>
            {PROFILE.name}
          </div>
          <div style={{ display: "flex", fontSize: 34, color: "#cbd5e1" }}>
            {`${PROFILE.title} · ${yearsLabel()} years · NTT DATA, HCL, Contrader`}
          </div>
          <div style={{ display: "flex", fontSize: 30, color: EMERALD }}>
            {`${PROFILE.headline} ${PROFILE.headlineAccent}`}
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", gap: 12 }}>
            {stack.map((s) => (
              <div
                key={s}
                style={{
                  display: "flex",
                  padding: "6px 14px",
                  borderRadius: 8,
                  background: "rgba(148,163,184,0.12)",
                  color: "#e2e8f0",
                  fontSize: 22,
                }}
              >
                {s}
              </div>
            ))}
          </div>
          <div style={{ display: "flex", color: MUTED, fontSize: 26 }}>davide.fedele.dev</div>
        </div>
      </div>
    ),
    size,
  );
}
