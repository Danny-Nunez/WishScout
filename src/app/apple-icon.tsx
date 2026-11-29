import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** Apple touch icon — cranberry heart with gold spark on pine. */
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
          background: "#1B3022",
          borderRadius: 36,
        }}
      >
        <svg width="140" height="140" viewBox="0 0 32 32">
          <path
            fill="#D62429"
            d="M16 26.2c-.4 0-.7-.1-1-.4C10.2 21.5 7 18.2 7 14.2 7 11.4 9 9.5 11.6 9.5c1.5 0 2.9.7 3.7 1.9.2.3.5.5.7.5s.5-.2.7-.5c.8-1.2 2.2-1.9 3.7-1.9C22.9 9.5 25 11.4 25 14.2c0 4-3.2 7.3-8 11.6-.3.3-.6.4-1 .4z"
          />
          <path
            fill="#E5B744"
            d="M24.2 7.2 25 9.4l2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z"
          />
          <path
            fill="#FFF6D6"
            d="M24.2 8.3 24.6 9.4l1.1.4-1.1.4-.4 1.1-.4-1.1-1.1-.4 1.1-.4z"
          />
        </svg>
      </div>
    ),
    { ...size },
  );
}
