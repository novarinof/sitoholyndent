import { ImageResponse } from "next/og";

export const alt = "Holyndent, il gestionale cloud per studi dentistici nato con l'AI";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Immagine di anteprima quando il sito viene condiviso (WhatsApp, LinkedIn, ecc.). */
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
          background: "#ffffff",
          padding: 80,
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 44, color: "#1d1d1b" }}>
          holyn<span style={{ fontWeight: 800 }}>dent</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, fontWeight: 800, color: "#0b0d12", lineHeight: 1.05 }}>
            Il tuo studio.
          </div>
          <div style={{ display: "flex", marginTop: 8 }}>
            <span style={{ fontSize: 76, fontWeight: 800, color: "#0b0d12", background: "#dddc00", padding: "0 12px" }}>
              Finalmente semplice.
            </span>
          </div>
        </div>
        <div style={{ fontSize: 30, color: "#5b6270" }}>
          Il gestionale cloud per studi dentistici nato con l&apos;AI
        </div>
      </div>
    ),
    size,
  );
}
