import { ImageResponse } from "next/og";

export const alt = "Darlan Barroso — Advogado, Professor e Autor de Obras Jurídicas";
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
          background: "#070608",
          backgroundImage:
            "radial-gradient(ellipse 50% 50% at 70% 0%, rgba(232,163,61,0.22), transparent 60%)",
          padding: "72px 80px",
          color: "#F4EFE6",
          fontFamily: "Georgia, serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 999,
              border: "2px solid #E8A33D",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#E8A33D",
              fontSize: 30,
              fontWeight: 600,
            }}
          >
            DB
          </div>
          <div
            style={{
              fontSize: 20,
              letterSpacing: 6,
              textTransform: "uppercase",
              color: "#E8A33D",
            }}
          >
            Direito Civil · Processo Civil
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, fontWeight: 600, lineHeight: 1.05 }}>Darlan Barroso</div>
          <div style={{ fontSize: 34, color: "#C9C0AE", marginTop: 16 }}>
            Advogado · Professor · Autor de Obras Jurídicas
          </div>
        </div>

        <div style={{ display: "flex", fontSize: 24, color: "#8C857A", gap: 28 }}>
          <span>Doutor em Processo Civil — PUC/SP</span>
          <span style={{ color: "#E8A33D" }}>•</span>
          <span>darlanbarroso.com.br</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
