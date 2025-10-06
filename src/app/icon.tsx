import { ImageResponse } from "next/og";

export const size = {
  height: 32,
  width: 32,
};

export const contentType = "image/png";

export const dynamic = "force-dynamic";

export default function Icon() {
  const currentDate = new Date();
  const clocks = [
    "🕐",
    "🕑",
    "🕒",
    "🕓",
    "🕔",
    "🕕",
    "🕖",
    "🕗",
    "🕘",
    "🕙",
    "🕚",
    "🕛",
  ];

  return new ImageResponse(
    <div
      style={{
        fontSize: 32,
        background: "transparent",
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {clocks[(currentDate.getHours() % 13) - 1]}
    </div>,
    {
      ...size,
    },
  );
}
