import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const runtime = "edge";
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
          padding: "80px",
          background: "#ffffff",
          backgroundImage:
            "radial-gradient(circle at 82% 22%, rgba(37,99,235,0.14), transparent 55%)",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div
            style={{
              width: 10,
              height: 10,
              borderRadius: 999,
              background: "#2563eb",
            }}
          />
          <span style={{ color: "#6b7280", fontSize: 24, letterSpacing: 4 }}>
            SOFTWARE ENGINEER
          </span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <span style={{ color: "#141519", fontSize: 88, fontWeight: 600, letterSpacing: -2 }}>
            {site.name}
          </span>
          <span style={{ color: "#6b7280", fontSize: 30, maxWidth: 820 }}>
            Building production B2B SaaS systems, end to end.
          </span>
        </div>
        <span style={{ color: "#2563eb", fontSize: 22, letterSpacing: 2 }}>
          {site.url.replace("https://", "")}
        </span>
      </div>
    ),
    { ...size }
  );
}
