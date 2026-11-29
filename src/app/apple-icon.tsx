import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** Apple touch icon — heart with spark centered on pine. */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          background: "#1B3022",
          borderRadius: 36,
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 96,
            lineHeight: 1,
            color: "#D62429",
            transform: "translateY(4px)",
          }}
        >
          ♥
        </div>
        <div
          style={{
            position: "absolute",
            top: 58,
            left: 76,
            width: 28,
            height: 28,
            background: "#E5B744",
            transform: "rotate(45deg)",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 64,
            left: 82,
            width: 16,
            height: 16,
            background: "#FFF6D6",
            transform: "rotate(45deg)",
          }}
        />
      </div>
    ),
    { ...size },
  );
}
