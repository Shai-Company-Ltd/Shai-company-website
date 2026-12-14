/** Trame fixe derrière le contact : un arc d’orbite tramé, peint une fois. */
export function paintContact(c: HTMLCanvasElement) {
  const paint = () => {
    const CELL = 3;
    const r = c.getBoundingClientRect();
    const w = Math.ceil(r.width / CELL), h = Math.ceil(r.height / CELL);
    if (!w || !h) return;
    c.width = w; c.height = h;
    const ctx = c.getContext("2d")!;
    const img = ctx.createImageData(w, h);
    const B = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
    const cx = w * 0.82, cy = h * 1.25, rx = w * 0.62, ry = h * 1.05;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const dx = (x - cx) / rx, dy = (y - cy) / ry;
      const d = Math.sqrt(dx * dx + dy * dy);
      let v = Math.max(0, 1 - d) * 1.1;
      v += Math.exp(-Math.pow((d - 1) * 40, 2)) * 0.9;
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
