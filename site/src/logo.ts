import { INK, PAPER, SPOT } from "./palette";

/**
 * Traduit le logo couleur (maintenance/images/logo.png) en planche deux encres :
 * diffusion d’erreur de Floyd-Steinberg, fond noir ou transparent retiré.
 * Les hautes lumières passent à l’encre directe.
 */
export function paintLogo(canvas: HTMLCanvasElement, image: HTMLImageElement, cell = 2): void {
  const cssW = canvas.clientWidth;
  const cssH = canvas.clientHeight;
  if (cssW < 2 || cssH < 2) return;
  const w = Math.max(8, Math.floor(cssW / cell));
  const h = Math.max(8, Math.floor(cssH / cell));
  canvas.width = w;
  canvas.height = h;

  const src = document.createElement("canvas");
  src.width = w;
  src.height = h;
  const sctx = src.getContext("2d", { willReadFrequently: true });
  if (!sctx) return;
  sctx.clearRect(0, 0, w, h);
  const scale = Math.min(w / image.naturalWidth, h / image.naturalHeight) * 0.9;
  const dw = image.naturalWidth * scale;
  const dh = image.naturalHeight * scale;
  sctx.drawImage(image, (w - dw) / 2, (h - dh) / 2, dw, dh);
  const pixels = sctx.getImageData(0, 0, w, h).data;

  const density = new Float32Array(w * h);
  const highlight = new Float32Array(w * h);
  for (let i = 0; i < w * h; i++) {
    const r = pixels[i * 4]! / 255;
    const g = pixels[i * 4 + 1]! / 255;
    const b = pixels[i * 4 + 2]! / 255;
    const a = pixels[i * 4 + 3]! / 255;
    const max = Math.max(r, g, b);
    const y = (0.2126 * r + 0.7152 * g + 0.0722 * b) * a;
    if (a < 0.12 || max < 0.07) continue;
    const shade = Math.min(1, y * 1.25);
    density[i] = 0.58 + 0.42 * shade;
    highlight[i] = Math.max(0, (y - 0.62) / 0.38);
  }

  const ink = diffuse(density, w, h);
  const spot = diffuse(highlight, w, h);
  const ctx = canvas.getContext("2d", { alpha: false });
  if (!ctx) return;
  const out = ctx.createImageData(w, h);
  const data = out.data;
  for (let i = 0; i < w * h; i++) {
    const rgb = ink[i] && spot[i] ? SPOT : ink[i] ? INK : PAPER;
    data[i * 4] = rgb[0];
    data[i * 4 + 1] = rgb[1];
    data[i * 4 + 2] = rgb[2];
    data[i * 4 + 3] = 255;
  }
  ctx.putImageData(out, 0, 0);
}

/** Floyd-Steinberg en balayage serpentin. 0 ou 1. */
function diffuse(src: Float32Array, w: number, h: number): Uint8Array {
  const buf = Float32Array.from(src);
  const out = new Uint8Array(w * h);
  for (let y = 0; y < h; y++) {
    const leftToRight = y % 2 === 0;
    const x0 = leftToRight ? 0 : w - 1;
    const x1 = leftToRight ? w : -1;
    const step = leftToRight ? 1 : -1;
    for (let x = x0; x !== x1; x += step) {
      const i = y * w + x;
      const v = buf[i]!;
      const q = v >= 0.5 ? 1 : 0;
      out[i] = q;
      const e = v - q;
      const xn = x + step;
      if (xn >= 0 && xn < w) buf[i + step]! += e * (7 / 16);
      if (y + 1 < h) {
        buf[i + w]! += e * (5 / 16);
        if (xn >= 0 && xn < w) buf[i + w + step]! += e * (1 / 16);
        const xp = x - step;
        if (xp >= 0 && xp < w) buf[i + w - step]! += e * (3 / 16);
      }
    }
  }
  return out;
}
