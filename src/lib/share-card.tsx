import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { statusCounts, statuses, statusKeys } from "@/data/projects";
import { site } from "@/data/site";

export const shareCardSize = { width: 1200, height: 630 };

const read = (path: string) => readFile(join(process.cwd(), "src", path));

const [serif, serifItalic, mono, photo] = await Promise.all([
  read("fonts/newsreader-latin-500-normal.woff"),
  read("fonts/newsreader-latin-400-italic.woff"),
  read("fonts/dejavu-mono-400.woff"),
  read("assets/euler.jpg"),
]);

const portrait = `data:image/jpeg;base64,${photo.toString("base64")}`;

type Card = { title: string; subtitle: string; path?: string };

export function shareCard({ title, subtitle, path = "" }: Card) {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: "#fff", color: "#121212", fontFamily: "Newsreader" }}>
        <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 72px" }}>
          <div style={{ display: "flex", flexDirection: "column", width: 640 }}>
            <div style={{ fontSize: 92, fontWeight: 500, fontStyle: "normal", lineHeight: 1, letterSpacing: "-0.03em" }}>{title}</div>
            <div style={{ marginTop: 28, fontSize: 40, lineHeight: 1.25, fontStyle: "italic", color: "#555" }}>{subtitle}</div>
            <div style={{ marginTop: 52, fontFamily: "DejaVu Mono", fontSize: 24, color: "#6e6e6e" }}>
              {new URL(site.url).host + path}
            </div>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={portrait} alt="" width={360} height={360} style={{ borderRadius: 180 }} />
        </div>
        <div style={{ display: "flex", height: 20 }}>
          {statusKeys.map((key) => (
            <div key={key} style={{ flexGrow: statusCounts[key], background: statuses[key].color }} />
          ))}
        </div>
      </div>
    ),
    {
      ...shareCardSize,
      fonts: [
        { name: "Newsreader", data: serif, weight: 500, style: "normal" },
        { name: "Newsreader", data: serifItalic, weight: 400, style: "italic" },
        { name: "DejaVu Mono", data: mono, weight: 400, style: "normal" },
      ],
    },
  );
}
