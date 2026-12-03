import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

import { site } from "@/content/site";

export const alt = site.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const logoData = await readFile(
  join(process.cwd(), "src/assets/brand/logo.svg"),
  "base64",
);
const poppinsSemiBold = await readFile(
  join(process.cwd(), "src/app/fonts/poppins-latin-600-normal.woff"),
);

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 80,
        backgroundColor: "#0c0c0c",
        backgroundImage:
          "radial-gradient(ellipse at 50% 0%, rgba(148, 227, 58, 0.18), transparent 65%)",
        color: "#f2f2f2",
        fontFamily: "Poppins",
      }}
    >
      <img
        src={`data:image/svg+xml;base64,${logoData}`}
        alt=""
        width={236}
        height={60}
      />
      <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
        <div
          style={{
            display: "flex",
            fontSize: 26,
            letterSpacing: 2,
            color: "#94e33a",
            textTransform: "uppercase",
          }}
        >
          {"// Desarrollo Web & Meta Ads"}
        </div>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            fontSize: 72,
            lineHeight: 1.1,
            letterSpacing: -1.5,
            maxWidth: 980,
          }}
        >
          <span>Hacemos que tu negocio&nbsp;</span>
          <span style={{ color: "#94e33a" }}>destaque</span>
          <span>&nbsp;en internet</span>
        </div>
      </div>
    </div>,
    {
      ...size,
      fonts: [
        {
          name: "Poppins",
          data: poppinsSemiBold,
          weight: 600,
          style: "normal",
        },
      ],
    },
  );
}
