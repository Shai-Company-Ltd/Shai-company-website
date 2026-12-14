/**
 * Logo d’app en trame : au repos, une trame de Bayer d’une seule encre ;
 * au survol, les points prennent la vraie couleur du logo dans un ordre
 * aléatoire, puis le logo net apparaît.
 */

const BAYER = [
  0, 32, 8, 40, 2, 34, 10, 42, 48, 16, 56, 24, 50, 18, 58, 26,
  12, 44, 4, 36, 14, 46, 6, 38, 60, 28, 52, 20, 62, 30, 54, 22,
  3, 35, 11, 43, 1, 33, 9, 41, 51, 19, 59, 27, 49, 17, 57, 25,
  15, 47, 7, 39, 13, 45, 5, 37, 63, 31, 55, 23, 61, 29, 53, 21,
].map((v) => (v + 0.5) / 64);

const reduce = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

export type DitherLogo = { setActive(on: boolean): void };

export function ditherLogo(canvas: HTMLCanvasElement, src: string, ink = "#5a32e8", grid = 72): DitherLogo {
  const ctx = canvas.getContext("2d")!;
  const N = grid;
  canvas.width = N;
  canvas.height = N;
  let px: Uint8ClampedArray | null = null;
  const order = new Float32Array(N * N).map(() => Math.random());
  let p = 0;
  let target = 0;
  let raf = 0;
  const inkRGB = hexToRgb(ink);

  const img = new Image();
  img.decoding = "async";
  img.onload = () => {
    const off = document.createElement("canvas");
    off.width = N;
    off.height = N;
    const o = off.getContext("2d")!;
    o.drawImage(img, 0, 0, N, N);
    px = o.getImageData(0, 0, N, N).data;
    draw();
  };
  img.src = src;

  function draw() {
    if (!px) return;
    const out = ctx.createImageData(N, N);
    const d = out.data;
    for (let y = 0; y < N; y++) {
      for (let x = 0; x < N; x++) {
        const i = (y * N + x) * 4;
        const a = px[i + 3] / 255;
        if (a < 0.08) continue;
        const r = px[i], g = px[i + 1], b = px[i + 2];
        if (order[y * N + x] < p) {
          d[i] = r; d[i + 1] = g; d[i + 2] = b; d[i + 3] = 255 * a;
          continue;
        }
        const dark = 1 - (0.299 * r + 0.587 * g + 0.114 * b) / 255;
        const t = BAYER[(y & 7) * 8 + (x & 7)];
        if (a * (0.2 + 0.8 * dark) > t) {
          d[i] = inkRGB[0]; d[i + 1] = inkRGB[1]; d[i + 2] = inkRGB[2]; d[i + 3] = 255;
        } else if (a * 0.8 > t) {
          d[i] = 205; d[i + 1] = 192; d[i + 2] = 255; d[i + 3] = 255;
        }
      }
    }
    ctx.putImageData(out, 0, 0);
  }

  function step() {
    const speed = target > p ? 0.045 : 0.07;
    p += Math.sign(target - p) * Math.min(Math.abs(target - p), speed);
    draw();
    canvas.parentElement?.style.setProperty("--resolve", String(p >= 0.999 ? 1 : 0));
    if (p !== target) raf = requestAnimationFrame(step);
  }

  return {
    setActive(on) {
      target = on ? 1 : 0;
      cancelAnimationFrame(raf);
      if (reduce()) { p = target; draw(); canvas.parentElement?.style.setProperty("--resolve", String(target)); return; }
      raf = requestAnimationFrame(step);
    },
  };
}

function hexToRgb(h: string): [number, number, number] {
  const n = parseInt(h.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
