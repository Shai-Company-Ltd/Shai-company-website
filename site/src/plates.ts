import { INK, PAPER, SPOT, bayerThreshold } from "./palette";

export type Shape = "rules" | "ticks" | "rings" | "slope" | "discs" | "cells" | "arc" | "radiate";

export type Screen = "bayer" | "halftone" | "lines";

export type Pointer = { x: number; y: number };

const COLORS = [PAPER, INK, SPOT] as const;

function clamp01(v: number): number {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

function hash(x: number, y: number): number {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return n - Math.floor(n);
}

/** Champ de luminance avant tramage. Les formes sont des motifs, pas des captures. */
export function field(shape: Shape, x: number, y: number, w: number, h: number, pointer: Pointer | null): number {
  const u = (x + 0.5) / w;
  const v = (y + 0.5) / h;
  const nx = u * 2 - 1;
  const ny = v * 2 - 1;
  let f = 0.16;

  switch (shape) {
    case "rules":
      f = 0.26 + 0.2 * Math.sin(v * Math.PI * 11) + 0.16 * (1 - v) + 0.07 * Math.sin(u * 18);
      break;
    case "ticks":
      f = 0.18 + 0.5 * Math.abs(Math.sin(u * Math.PI * 16));
      f *= 0.62 + 0.38 * (1 - Math.abs(ny));
      f += 0.1 * (1 - v);
      break;
    case "rings": {
      const r = Math.hypot(nx * 1.05, ny);
      f = 0.22 + 0.42 * (0.5 + 0.5 * Math.sin(r * 30));
      f *= 1.05 - Math.min(0.85, r * 0.45);
      break;
    }
    case "slope":
      f = 0.12 + 0.78 * (u * 0.62 + v * 0.38) + 0.05 * Math.sin((u + v) * 34);
      break;
    case "discs": {
      const a = Math.exp(-((u - 0.36) ** 2 + (v - 0.46) ** 2) * 11);
      const b = Math.exp(-((u - 0.66) ** 2 + (v - 0.58) ** 2) * 13);
      f = 0.1 + a * 0.9 + b * 0.72;
      break;
    }
    case "cells": {
      const gx = Math.abs(((u * 8) % 1) - 0.5);
      const gy = Math.abs(((v * 6) % 1) - 0.5);
      const box = gx < 0.3 && gy < 0.3 ? 1 : 0;
      f = 0.16 + box * (0.28 + 0.42 * (0.5 + 0.5 * Math.sin(u * 14 + v * 9)));
      break;
    }
    case "arc": {
      const r = Math.hypot(nx, ny + 0.2);
      const ang = Math.atan2(ny + 0.2, nx);
      const inArc = ang > -2.5 && ang < -0.55;
      f = 0.14 + (inArc ? 0.7 * Math.exp(-((r - 0.7) ** 2) * 46) : 0) + 0.1 * (1 - v);
      break;
    }
    case "radiate": {
      const r = Math.hypot(nx * 1.15, ny * 2.2);
      const ring = 0.5 + 0.5 * Math.cos(r * 18 - 0.4);
      f = 0.08 + ring * 0.72 * Math.exp(-r * 0.35);
      break;
    }
    default:
      break;
  }

  if (pointer) {
    const dx = u - pointer.x;
    const dy = v - pointer.y;
    f += Math.exp(-(dx * dx + dy * dy) * 16) * 0.4;
  }
  f += (hash(x, y) - 0.5) * 0.07;
  return clamp01(f);
}

function tone(screen: Screen, x: number, y: number, value: number): 0 | 1 | 2 {
  if (screen === "halftone") {
    const cell = 5;
    const lx = (x % cell) + 0.5 - cell / 2;
    const ly = (y % cell) + 0.5 - cell / 2;
    const d = Math.hypot(lx, ly) / (cell * 0.72);
    if (value > 0.72 && d < (value - 0.68) * 2.4) return 2;
    return d < value * 0.95 ? 1 : 0;
  }
  if (screen === "lines") {
    const row = y % 3;
    if (row !== 0) return 0;
    const dash = ((x + y * 2) & 7) / 8;
    if (value > 0.78 && dash > 0.62) return 2;
    return dash < value ? 1 : 0;
  }
  const thr = bayerThreshold(x, y);
  const on = value > thr;
  const thr2 = bayerThreshold(x + 3, y + 5);
  if (on && value > 0.58 && thr2 < (value - 0.5) * 1.6) return 2;
  return on ? 1 : 0;
}

export function paintPlate(
  canvas: HTMLCanvasElement,
  shape: Shape,
  screen: Screen,
  pointer: Pointer | null,
  cell = 2,
): void {
  const cssW = canvas.clientWidth;
  const cssH = canvas.clientHeight;
  if (cssW < 2 || cssH < 2) return;
  const w = Math.max(2, Math.floor(cssW / cell));
  const h = Math.max(2, Math.floor(cssH / cell));
  if (canvas.width !== w || canvas.height !== h) {
    canvas.width = w;
    canvas.height = h;
  }
  const ctx = canvas.getContext("2d", { alpha: false });
  if (!ctx) return;
  const image = ctx.createImageData(w, h);
  const data = image.data;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const level = tone(screen, x, y, field(shape, x, y, w, h, pointer));
      const rgb = COLORS[level]!;
      const i = (y * w + x) * 4;
      data[i] = rgb[0];
      data[i + 1] = rgb[1];
      data[i + 2] = rgb[2];
      data[i + 3] = 255;
    }
  }
  ctx.putImageData(image, 0, 0);
}
