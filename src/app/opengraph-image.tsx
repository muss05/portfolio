import { ImageResponse } from "next/og";
import { site } from "@/data/portfolio";

export const alt = `${site.name}, ${site.role}`;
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
          justifyContent: "center",
          padding: 96,
          background: "#ffffff",
          color: "#1c1f26",
          borderLeft: "24px solid #1f3d7a",
        }}
      >
        <div style={{ fontSize: 88, fontWeight: 700 }}>{site.name}</div>
        <div style={{ fontSize: 44, marginTop: 12, color: "#1f3d7a" }}>{site.role}</div>
        <div style={{ fontSize: 32, marginTop: 32, color: "#565c68" }}>React, Next.js, TypeScript, LLM tools</div>
      </div>
    ),
    size,
  );
}
