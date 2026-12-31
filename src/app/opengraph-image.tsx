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
          background: "#ebecf2",
          backgroundImage:
            "radial-gradient(circle at 82% 22%, rgba(240,39,79,0.12), transparent 55%)",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div
            style={{
              width: 10,
              height: 10,
              borderRadius: 999,
              background: "#f0274f",
            }}
          />
          <span style={{ color: "#6b7280", fontSize: 24, letterSpacing: 4 }}>
            FULL-STACK & AI SOFTWARE ENGINEER
          </span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <span style={{ color: "#141519", fontSize: 88, fontWeight: 600, letterSpacing: -2 }}>
            {site.name}
          </span>
          <span style={{ color: "#6b7280", fontSize: 30, maxWidth: 820 }}>
            AI assistants, MCP servers and multi-tenant SaaS, built for production.
          </span>
        </div>
        <span style={{ color: "#f0274f", fontSize: 22, letterSpacing: 2 }}>
          {site.url.replace("https://", "")}
        </span>
      </div>
    ),
    { ...size }
  );
}
