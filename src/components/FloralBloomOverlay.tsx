"use client";

import type { CSSProperties } from "react";
import { BLOOM_FLOWER_SPRITES, resolveHariIbuAsset } from "@/lib/hari-ibu-data";

interface BloomNode {
  id: number;
  src: string;
  tx: string;
  ty: string;
  size: string;
  scaleEnd: number;
  rStart: number;
  rEnd: number;
  delayMs: number;
  durMs: number;
  zIndex: number;
}

/**
 * Mobile-first 60fps 26-flower radial watercolor bloom canopy:
 * - Zero filter: drop-shadow and zero backdrop-blur (pure GPU transform + opacity)
 * - Compact WebP sprites (~10–20 KB each) pre-decoded before animation starts
 * - 4 unmistakable staggered waves so the bloom clearly unfolds outward from the envelope center
 */
function buildBloomNodes(): BloomNode[] {
  const nodes: BloomNode[] = [];
  let id = 0;

  const spriteAt = (n: number) =>
    BLOOM_FLOWER_SPRITES[n % BLOOM_FLOWER_SPRITES.length];

  // Wave 1 (240ms–780ms): 4 core center blossoms erupting right out of the opened envelope
  const core: Array<[number, number, number]> = [
    [0, 0, 1.12],
    [-11, -9, 1.05],
    [12, -8, 1.08],
    [2, 11, 1.06],
  ];
  core.forEach(([x, y, s], i) => {
    nodes.push({
      id: id++,
      src: spriteAt(i),
      tx: `${x}vw`,
      ty: `${y}vh`,
      size: "clamp(195px, 34vmax, 390px)",
      scaleEnd: s,
      rStart: i % 2 === 0 ? -28 : 28,
      rEnd: i % 2 === 0 ? 6 : -8,
      delayMs: 240 + i * 75,
      durMs: 760,
      zIndex: 24 + i,
    });
  });

  // Wave 2 (520ms–1220ms): 8 inner ring blossoms expanding the bouquet cloud
  for (let i = 0; i < 8; i++) {
    const angle = (i / 8) * Math.PI * 2 + 0.3;
    const rx = 24 + (i % 2) * 5;
    const ry = 23 + ((i + 1) % 2) * 5;
    nodes.push({
      id: id++,
      src: spriteAt(i + 2),
      tx: `${Math.round(Math.cos(angle) * rx)}vw`,
      ty: `${Math.round(Math.sin(angle) * ry)}vh`,
      size: "clamp(215px, 37vmax, 430px)",
      scaleEnd: 1.06 + (i % 2) * 0.08,
      rStart: i % 2 === 0 ? -34 : 34,
      rEnd: ((i * 19) % 36) - 18,
      delayMs: 520 + i * 65,
      durMs: 880,
      zIndex: 14 + (i % 6),
    });
  }

  // Wave 3 (840ms–1660ms): 8 outer ring blossoms sweeping cleanly to screen edges
  for (let i = 0; i < 8; i++) {
    const angle = (i / 8) * Math.PI * 2 + 0.08;
    const rx = 42 + (i % 2) * 5;
    const ry = 40 + ((i + 1) % 2) * 6;
    nodes.push({
      id: id++,
      src: spriteAt(i + 4),
      tx: `${Math.round(Math.cos(angle) * rx)}vw`,
      ty: `${Math.round(Math.sin(angle) * ry)}vh`,
      size: "clamp(235px, 41vmax, 470px)",
      scaleEnd: 1.14 + (i % 2) * 0.08,
      rStart: i % 2 === 0 ? 36 : -36,
      rEnd: ((i * 23) % 42) - 21,
      delayMs: 840 + i * 60,
      durMs: 920,
      zIndex: 6 + (i % 4),
    });
  }

  // Wave 4 (1120ms–1920ms): 6 perimeter corner seals (100% edge-to-edge coverage on mobile & desktop)
  const corners: Array<[number, number, number]> = [
    [-44, -42, 1.24],
    [44, -42, 1.24],
    [-44, 42, 1.24],
    [44, 42, 1.24],
    [0, -45, 1.22],
    [0, 45, 1.22],
  ];
  corners.forEach(([x, y, s], i) => {
    nodes.push({
      id: id++,
      src: spriteAt(i + 1),
      tx: `${x}vw`,
      ty: `${y}vh`,
      size: "clamp(245px, 43vmax, 500px)",
      scaleEnd: s,
      rStart: i % 2 === 0 ? -24 : 24,
      rEnd: ((i * 15) % 30) - 15,
      delayMs: 1120 + i * 55,
      durMs: 860,
      zIndex: 2 + (i % 3),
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
      className={`fixed inset-0 z-50 cursor-pointer overflow-hidden select-none transition-all duration-700 ease-out will-change-[opacity,transform] ${
        dissolving
          ? "pointer-events-none scale-105 opacity-0"
          : "scale-100 opacity-100"
      }`}
    >
      {/* Soft warm ivory-blush mist behind the expanding bouquet */}
      <div
        aria-hidden="true"
        className="bloom-mist-bg pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(246, 239, 225, 0.94) 0%, rgba(244, 224, 220, 0.9) 60%, rgba(235, 204, 204, 0.84) 100%)",
        }}
      />

      {/* Full-viewport radial watercolor flower tapestry (pure GPU transform + opacity) */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative h-full w-full"
        style={{ contain: "layout style paint" }}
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
              decoding="async"
              style={style}
              className="bloom-petal-sprite pointer-events-none absolute left-1/2 top-1/2 object-contain"
            />
          );
        })}
      </div>

      {/* Solid high-contrast scrim prompt (WCAG AAA, zero GPU backdrop-blur readback) */}
      <div className="bloom-prompt-fade pointer-events-none absolute inset-x-0 bottom-12 z-40 flex flex-col items-center px-6 text-center sm:bottom-16">
        <span className="rounded-full border border-[#f5e3c3]/50 bg-[#4a141a]/92 px-6 py-2.5 font-editorial text-xl italic tracking-wide text-white shadow-[0_8px_20px_rgba(32,6,10,0.45)] sm:text-2xl">
          Ketuk untuk membuka
        </span>
      </div>
    </div>
  );
}
