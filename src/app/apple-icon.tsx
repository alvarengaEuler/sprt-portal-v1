import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <svg width="180" height="180" viewBox="0 0 32 32">
        <rect width="32" height="32" fill="#121212" />
        <path d="M10 9h12M10 16h9M10 23h12M10 9v14" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" fill="none" />
      </svg>
    ),
    size,
  );
}
