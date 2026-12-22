"use client";

import type { CSSProperties } from "react";
import { BLOOM_FLOWER_SPRITES, resolveHariIbuAsset } from "@/lib/hari-ibu-data";

interface BloomNode {
  id: number;
  src: string;
  tx: string; // offset from viewport center (vw)
  ty: string; // offset from viewport center (vh)
  size: string; // responsive vmax size so edges fill completely on mobile & desktop
  scaleEnd: number;
  rStart: number;
  rEnd: number;
  delayMs: number;
  durMs: number;
  zIndex: number;
}

/**
 * Deterministic 44-flower radial bloom cloud inspired by @flowers_the_bloom:
 * - Wave 1 (core): erupts immediately from center over the opened envelope
 * - Wave 2 (inner ring): expands into an organic pastel/crimson bouquet cloud
 * - Wave 3 (outer ring): reaches ~80% of the viewport
 * - Wave 4 (canopy corners & edges): seals every edge & corner in a dense watercolor tapestry
 */
function buildBloomNodes(): BloomNode[] {
  const nodes: BloomNode[] = [];
  let id = 0;

  const spriteAt = (n: number) =>
    BLOOM_FLOWER_SPRITES[n % BLOOM_FLOWER_SPRITES.length];

  // Wave 1: 6 core blossoms directly at center
  const coreOffsets: Array<[number, number, number]> = [
    [0, 0, 1.15],
    [-8, -7, 1.05],
    [9, -6, 1.08],
    [-7, 8, 1.05],
    [8, 9, 1.1],
    [1, -11, 1.02],
  ];
  coreOffsets.forEach(([x, y, s], i) => {
    nodes.push({
      id: id++,
      src: spriteAt(i),
      tx: `${x}vw`,
      ty: `${y}vh`,
      size: "clamp(190px, 28vmax, 380px)",
      scaleEnd: s,
      rStart: (i % 2 === 0 ? -1 : 1) * (24 + i * 7),
      rEnd: (i % 2 === 0 ? 1 : -1) * (6 + i * 4),
      delayMs: 140 + i * 55,
      durMs: 900,
      zIndex: 24 + i,
    });
  });

  // Wave 2: 12 blossoms forming the lush mid-bouquet cloud
  for (let i = 0; i < 12; i++) {
    const angle = (i / 12) * Math.PI * 2 + 0.22;
    const rx = 21 + (i % 3) * 4;
    const ry = 22 + ((i + 1) % 3) * 4;
    nodes.push({
      id: id++,
      src: spriteAt(i + 2),
      tx: `${Math.round(Math.cos(angle) * rx)}vw`,
      ty: `${Math.round(Math.sin(angle) * ry)}vh`,
      size: "clamp(200px, 31vmax, 420px)",
      scaleEnd: 1.02 + (i % 3) * 0.08,
      rStart: (i % 2 === 0 ? -36 : 36),
      rEnd: ((i * 19) % 44) - 22,
      delayMs: 380 + i * 48,
      durMs: 1080,
      zIndex: 14 + (i % 8),
    });
  }

  // Wave 3: 16 blossoms expanding cleanly to the full viewport edges
  for (let i = 0; i < 16; i++) {
    const angle = (i / 16) * Math.PI * 2 + 0.1;
    const rx = 38 + (i % 2) * 8;
    const ry = 39 + ((i + 1) % 2) * 8;
    nodes.push({
      id: id++,
      src: spriteAt(i + 4),
      tx: `${Math.round(Math.cos(angle) * rx)}vw`,
      ty: `${Math.round(Math.sin(angle) * ry)}vh`,
      size: "clamp(220px, 34vmax, 460px)",
      scaleEnd: 1.08 + (i % 3) * 0.08,
      rStart: (i % 2 === 0 ? 40 : -40),
      rEnd: ((i * 23) % 50) - 25,
      delayMs: 740 + i * 42,
      durMs: 1180,
      zIndex: 6 + (i % 6),
    });
  }

  // Wave 4: 10 corner & perimeter canopy seals (guarantees 100% edge-to-edge fill on any aspect ratio)
  const perimeter: Array<[number, number, number]> = [
    [-46, -44, 1.24],
    [46, -44, 1.24],
    [-46, 44, 1.24],
    [46, 44, 1.24],
    [0, -47, 1.2],
    [0, 47, 1.2],
    [-49, 0, 1.22],
    [49, 0, 1.22],
    [-25, -45, 1.15],
    [25, 45, 1.15],
  ];
  perimeter.forEach(([x, y, s], i) => {
    nodes.push({
      id: id++,
      src: spriteAt(i + 1),
      tx: `${x}vw`,
      ty: `${y}vh`,
      size: "clamp(240px, 37vmax, 490px)",
      scaleEnd: s,
      rStart: i % 2 === 0 ? -30 : 30,
      rEnd: ((i * 17) % 36) - 18,
      delayMs: 1050 + i * 45,
      durMs: 1150,
      zIndex: 2 + (i % 4),
    });
  });

  return nodes;
}

const BLOOM_NODES = buildBloomNodes();

export function FloralBloomOverlay({
  dissolving,
  onReveal,
  assetBase = "",
}: {
  dissolving: boolean;
  onReveal: () => void;
  assetBase?: string;
}) {
  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onReveal}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onReveal();
        }
      }}
      aria-label="Ketuk layar bunga untuk membuka kartu ucapan Hari Ibu"
      className={`fixed inset-0 z-50 cursor-pointer overflow-hidden select-none transition-all duration-[850ms] ease-out ${
        dissolving
          ? "pointer-events-none scale-105 opacity-0"
          : "scale-100 opacity-100"
      }`}
    >
      {/* Warm ivory-blush floral mist that gently fills behind expanding blossoms */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#f6efe1]/0 transition-colors duration-[1400ms]"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(246, 239, 225, 0.94) 0%, rgba(244, 225, 222, 0.88) 55%, rgba(236, 206, 206, 0.78) 100%)",
          animation: "letter-fade 900ms ease-out 450ms both",
        }}
      />

      {/* Full-viewport radial watercolor flower tapestry */}
      <div
        aria-hidden="true"
        className="bloom-canopy-inner pointer-events-none relative h-full w-full"
      >
        {BLOOM_NODES.map((node) => {
          const style = {
            width: node.size,
            height: node.size,
            zIndex: node.zIndex,
            "--tx": node.tx,
            "--ty": node.ty,
            "--s-end": node.scaleEnd,
            "--r-start": `${node.rStart}deg`,
            "--r-end": `${node.rEnd}deg`,
            "--delay": `${node.delayMs}ms`,
            "--dur": `${node.durMs}ms`,
          } as CSSProperties;

          return (
            <img
              key={node.id}
              src={resolveHariIbuAsset(node.src, assetBase)}
              alt=""
              style={style}
              className="bloom-petal-sprite pointer-events-none absolute left-1/2 top-1/2 object-contain drop-shadow-[0_6px_14px_rgba(92,32,42,0.16)]"
            />
          );
        })}
      </div>

      {/* High-contrast scrim prompt over watercolor petals (WCAG AAA even over white peonies) */}
      <div className="bloom-prompt-fade pointer-events-none absolute inset-x-0 bottom-12 z-40 flex flex-col items-center px-6 text-center sm:bottom-16">
        <span className="rounded-full border border-[#f5e3c3]/45 bg-[#4a141a]/88 px-6 py-2.5 font-editorial text-xl italic tracking-wide text-white shadow-[0_8px_24px_rgba(32,6,10,0.48)] backdrop-blur-[4px] sm:text-2xl">
          Ketuk untuk membuka
        </span>
      </div>
    </div>
  );
}
