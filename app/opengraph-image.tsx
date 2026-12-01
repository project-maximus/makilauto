import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = "Makil Auto — collision, mechanical and camera calibration";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Drawn in the site's own tokens: warm white, ink, and the logo brown. */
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
          background: "#F7F6F3",
          padding: 72,
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ width: 44, height: 4, background: "#784421" }} />
          <div
            style={{
              fontSize: 22,
              letterSpacing: 4,
              textTransform: "uppercase",
              color: "#62676C",
            }}
          >
            Scarborough · Markham and Finch
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 96,
              fontWeight: 800,
              color: "#121416",
              letterSpacing: -2,
              lineHeight: 1.02,
            }}
          >
            Repaired, aligned
          </div>
          <div
            style={{
              fontSize: 96,
              fontWeight: 800,
              color: "#784421",
              letterSpacing: -2,
              lineHeight: 1.02,
            }}
          >
            and calibrated.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            borderTop: "1px solid #E2E0DA",
            paddingTop: 28,
            fontSize: 26,
            color: "#121416",
          }}
        >
          <div style={{ display: "flex" }}>{site.name}</div>
          <div style={{ display: "flex", color: "#62676C" }}>
            {site.phone.primaryDisplay}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
