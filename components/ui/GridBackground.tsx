"use client";

import { cn } from "@/lib/utils";

interface GridBackgroundProps {
  className?: string;
  cellSize?: number;
}

type Block = {
  c: number;
  r: number;
  color: string;
  opacity: number;
  fade?: boolean;
};

/**
 * Ukuran ubin motif, dalam satuan sel grid.
 * Motif diulang ke samping dan ke bawah, jadi kotak pastelnya
 * selalu memenuhi layar selebar/setinggi apa pun.
 */
const TILE_COLS = 29;
const TILE_ROWS = 21;

const BLOCKS: Block[] = [
    { c: 8, r: 0, color: "#E0F2FE", opacity: 0.8 },
    { c: 0, r: 1, color: "#F3E8FF", opacity: 0.85 },
    { c: 1, r: 1, color: "#F3E8FF", opacity: 0.85 },
    { c: 1, r: 2, color: "#EDE9FE", opacity: 0.9 },
    { c: 2, r: 2, color: "#EDE9FE", opacity: 0.9 },
    { c: 21, r: 3, color: "#E0F2FE", opacity: 0.9 },
    { c: 22, r: 3, color: "#BAE6FD", opacity: 0.8 },
    { c: 27, r: 3, color: "#F3E8FF", opacity: 0.8 },
    { c: 8, r: 4, color: "#F3E8FF", opacity: 0.6 },
    { c: 13, r: 4, color: "#F3E8FF", opacity: 0.8, fade: true },
    { c: 17, r: 4, color: "#F3E8FF", opacity: 0.55 },
    { c: 21, r: 4, color: "#BAE6FD", opacity: 0.75, fade: true },
    { c: 3, r: 5, color: "#F3E8FF", opacity: 0.7 },
    { c: 25, r: 7, color: "#F3E8FF", opacity: 0.8, fade: true },
    { c: 14, r: 8, color: "#EDE9FE", opacity: 0.85 },
    { c: 1, r: 9, color: "#F3E8FF", opacity: 0.8 },
    { c: 8, r: 9, color: "#F3E8FF", opacity: 0.8, fade: true },
    { c: 18, r: 11, color: "#BAE6FD", opacity: 0.7 },
    { c: 28, r: 11, color: "#F3E8FF", opacity: 0.8, fade: true },
    { c: 3, r: 13, color: "#E0F2FE", opacity: 0.85 },
    { c: 23, r: 13, color: "#E0F2FE", opacity: 0.85 },
    { c: 12, r: 14, color: "#BAE6FD", opacity: 0.7, fade: true },
    { c: 7, r: 15, color: "#E0F2FE", opacity: 0.85 },
    { c: 8, r: 15, color: "#BAE6FD", opacity: 0.75 },
    { c: 16, r: 15, color: "#EDE9FE", opacity: 0.9 },
    { c: 24, r: 15, color: "#BAE6FD", opacity: 0.75, fade: true },
    { c: 7, r: 16, color: "#E0F2FE", opacity: 0.75 },
    { c: 3, r: 19, color: "#BAE6FD", opacity: 0.7, fade: true },
    { c: 7, r: 20, color: "#EDE9FE", opacity: 0.85 },
    { c: 15, r: 20, color: "#BAE6FD", opacity: 0.7, fade: true },
    { c: 24, r: 20, color: "#F3E8FF", opacity: 0.55 },
];

function buildTile(cellSize: number) {
  const w = TILE_COLS * cellSize;
  const h = TILE_ROWS * cellSize;

  const defs = BLOCKS.map((b, i) =>
    b.fade
      ? `<linearGradient id="f${i}" x1="0" y1="0" x2="0" y2="1">` +
        `<stop offset="0" stop-color="${b.color}" stop-opacity="${b.opacity}"/>` +
        `<stop offset="1" stop-color="${b.color}" stop-opacity="0"/>` +
        `</linearGradient>`
      : ""
  ).join("");

  const rects = BLOCKS.map((b, i) => {
    const fill = b.fade ? `url(#f${i})` : b.color;
    const op = b.fade ? "" : ` fill-opacity="${b.opacity}"`;
    return `<rect x="${b.c * cellSize}" y="${b.r * cellSize}" width="${cellSize}" height="${cellSize}" fill="${fill}"${op}/>`;
  }).join("");

  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">` +
    `<defs>${defs}</defs>${rects}</svg>`;

  return { url: `url("data:image/svg+xml;utf8,${encodeURIComponent(svg)}")`, w, h };
}

export function GridBackground({ className, cellSize = 50 }: GridBackgroundProps) {
  const tile = buildTile(cellSize);

  return (
    <div
      className={cn(
        "fixed inset-0 -z-10 pointer-events-none overflow-hidden bg-white select-none",
        className
      )}
      aria-hidden="true"
    >
      {/* Garis grid */}
      <div
        className="absolute inset-0 opacity-80"
        style={{
          backgroundImage:
            "linear-gradient(to right,#f1f5f9 1px,transparent 1px)," +
            "linear-gradient(to bottom,#f1f5f9 1px,transparent 1px)",
          backgroundSize: `${cellSize}px ${cellSize}px`,
        }}
      />

      {/* Kotak pastel: satu ubin motif yang diulang penuh layar, tetap lurus dengan grid */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: tile.url,
          backgroundRepeat: "repeat",
          backgroundSize: `${tile.w}px ${tile.h}px`,
          backgroundPosition: "0 0",
        }}
      />

      {/* Pelembut di area tengah supaya teks tetap nyaman dibaca */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 46% 38% at 50% 44%,rgba(255,255,255,.88) 0%,rgba(255,255,255,.55) 55%,rgba(255,255,255,0) 100%)",
        }}
      />
    </div>
  );
}
