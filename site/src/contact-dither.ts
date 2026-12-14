/** Bande tramée du pied de page : des points violets de plus en plus denses vers le bas. */
export function paintBand(c: HTMLCanvasElement) {
  const paint = () => {
    const CELL = 3;
    const r = c.getBoundingClientRect();
    const w = Math.ceil(r.width / CELL), h = Math.ceil(r.height / CELL);
    if (!w || !h) return;
    c.width = w; c.height = h;
    const ctx = c.getContext("2d")!;
    const img = ctx.createImageData(w, h);
    const B = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const ny = y / (h - 1);
      const wave = 0.5 + 0.5 * Math.sin(x / w * Math.PI * 2.2 + 0.8) * 0.5 + 0.18 * Math.sin(x * 0.07);
      const v = Math.pow(ny, 1.8) * (0.55 + 0.7 * wave);
      const t = (B[(y & 3) * 4 + (x & 3)] + 0.5) / 16;
      const i = (y * w + x) * 4;
      if (v > t) {
        const hot = x / w > 0.62 && v > 0.62;
        img.data[i] = hot ? 227 : 131; img.data[i + 1] = hot ? 79 : 48; img.data[i + 2] = hot ? 219 : 255; img.data[i + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
  };
  new ResizeObserver(paint).observe(c);
}

/** Dôme tramé du contact, version fond blanc : l'arc d'orbite de la v2, en violet et rose. */
export function paintDome(c: HTMLCanvasElement) {
  const paint = () => {
    const CELL = 3;
    const r = c.getBoundingClientRect();
    const w = Math.ceil(r.width / CELL), h = Math.ceil(r.height / CELL);
    if (!w || !h) return;
    c.width = w; c.height = h;
    const ctx = c.getContext("2d")!;
    const img = ctx.createImageData(w, h);
    const B = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
    const mobile = r.width < 900;
    const k = mobile ? 0.7 : 1;
    const cx = w * (mobile ? 0.7 : 0.97), cy = h * (mobile ? 1.05 : 1.5), rx = w * (mobile ? 0.8 : 0.44), ry = h * (mobile ? 1.05 : 1.3);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const dx = (x - cx) / rx, dy = (y - cy) / ry;
      const dist = Math.sqrt(dx * dx + dy * dy);
      let v = Math.max(0, 1 - dist) * 1.1 * k;
      v += Math.exp(-Math.pow((dist - 1) * 40, 2)) * 0.9;
      const t = (B[(y & 3) * 4 + (x & 3)] + 0.5) / 16;
      const i = (y * w + x) * 4;
      if (v > t * 1.2) {
        const hot = v > 0.9;
        img.data[i] = hot ? 227 : 131; img.data[i + 1] = hot ? 79 : 48; img.data[i + 2] = hot ? 219 : 255; img.data[i + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
  };
  new ResizeObserver(paint).observe(c);
}
