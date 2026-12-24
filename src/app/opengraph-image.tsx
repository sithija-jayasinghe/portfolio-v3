import { ImageResponse } from "next/og";

export const alt = "Sithija Jayasinghe, full-stack developer in Colombo";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", background: "#ffffff", color: "#000000", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72 }}>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 120, lineHeight: 1.05, letterSpacing: -4, color: "#000000" }}>
          <span>Sithija</span>
          <span>Jayasinghe</span>
        </div>
        <div style={{ display: "flex", fontSize: 38 }}>Full-stack developer building web and mobile apps in Colombo, Sri Lanka</div>
      </div>
    ),
    size,
  );
}
