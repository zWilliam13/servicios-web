import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = siteConfig.nombre;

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
          padding: 80,
          background: "#fbf6ee",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -120,
            right: -120,
            width: 480,
            height: 480,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, #e0a672 0%, #f3e4d0 70%, transparent 100%)",
            opacity: 0.8,
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -160,
            left: -100,
            width: 420,
            height: 420,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, #b5602f 0%, #f3e4d0 70%, transparent 100%)",
            opacity: 0.6,
          }}
        />
        <div
          style={{
            display: "flex",
            width: 56,
            height: 56,
            borderRadius: 16,
            background: "#994b24",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              width: 16,
              height: 16,
              borderRadius: "50%",
              background: "#fbf6ee",
            }}
          />
        </div>
        <div
          style={{
            marginTop: 32,
            fontSize: 56,
            fontWeight: 600,
            color: "#2b231c",
          }}
        >
          {siteConfig.nombre}
        </div>
        <div
          style={{
            marginTop: 16,
            fontSize: 28,
            color: "#6b5d4f",
            maxWidth: 800,
          }}
        >
          {siteConfig.descripcionCorta}
        </div>
      </div>
    ),
    { ...size }
  );
}
