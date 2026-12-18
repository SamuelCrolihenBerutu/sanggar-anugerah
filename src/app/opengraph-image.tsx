import { ImageResponse } from "next/og";

export const alt = "Sanggar Anugerah";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center", background: "#1C1917", color: "#FAFAF9" }}>
        <div style={{ fontSize: 84, display: "flex" }}>Sanggar Anugerah</div>
        <div style={{ fontSize: 30, marginTop: 20, color: "#8C6A4A", display: "flex" }}>
          Seni Ukir &amp; Seni Rupa
        </div>
      </div>
    ),
    size
  );
}
