import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

// Favicon and app icon: the Clairmont initial on the site's brand colour.
// Never use the builder's logo here (ZERO BRANDING rule, SKILL.md section 2).
export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 64,
          height: 64,
          background: "#1d2b64",
          color: "#ffffff",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 42,
          fontWeight: 700,
          letterSpacing: -1.5,
        }}
      >
        C
      </div>
    ),
    size,
  );
}
