import { ImageResponse } from "next/og";

export const alt = "Sithija Jayasinghe, full-stack developer in Colombo";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** The site's own font. Google sends a TrueType file, which ImageResponse can read. */
async function font(weight: number) {
  const css = await fetch(`https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@${weight}`).then((res) => res.text());
  const url = css.match(/src: url\((.+?)\) format\('truetype'\)/)?.[1];
  if (!url) throw new Error("Could not find the share image font");
  return fetch(url).then((res) => res.arrayBuffer());
}

export default async function Image() {
  const [regular, bold] = await Promise.all([font(400), font(700)]);
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", background: "#ffffff", color: "#000000", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, fontFamily: "Bricolage Grotesque" }}>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 144, fontWeight: 700, lineHeight: 1.05, letterSpacing: -4, color: "#000000" }}>
          <span>Sithija</span>
          <span>Jayasinghe</span>
        </div>
        <div style={{ display: "flex", fontSize: 38 }}>Full-stack developer building web and mobile apps in Colombo, Sri Lanka</div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Bricolage Grotesque", data: regular, weight: 400 },
        { name: "Bricolage Grotesque", data: bold, weight: 700 },
      ],
    },
  );
}
