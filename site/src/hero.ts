/**
 * Fond du haut de page en WebGL : le S de Shai Company et une grande orbite,
 * tramés par une matrice de Bayer 8×8 dans la palette du logo.
 * Le pointeur éclaire et déforme la trame, le défilement la dissout.
 */

const VERT = `
attribute vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`;

const FRAG = `
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uMouse;
uniform float uMouseOn;
uniform float uForm;
uniform float uScroll;
uniform float uWide;
uniform sampler2D uLogo;
uniform float uLogoAspect;

float bayer2(vec2 a) { a = floor(a); return fract(dot(a, vec2(0.5, a.y * 0.75))); }
float bayer4(vec2 a) { return bayer2(0.5 * a) * 0.25 + bayer2(a); }
float bayer8(vec2 a) { return bayer4(0.5 * a) * 0.25 + bayer2(a); }

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 4; i++) { v += a * noise(p); p *= 2.03; a *= 0.5; }
  return v;
}

float ellipseLine(vec2 q, vec2 ab, float w) {
  float d = abs(length(q / ab) - 1.0) * min(ab.x, ab.y);
  return smoothstep(w, 0.0, d);
}

vec3 nearest(vec3 c) {
  vec3 P[6];
  P[0] = vec3(0.027, 0.020, 0.090);
  P[1] = vec3(0.078, 0.059, 0.329);
  P[2] = vec3(0.235, 0.200, 0.900);
  P[3] = vec3(0.514, 0.188, 1.000);
  P[4] = vec3(0.890, 0.310, 0.860);
  P[5] = vec3(0.945, 0.929, 1.000);
  vec3 best = P[0];
  float bd = 1e9;
  for (int i = 0; i < 6; i++) {
    vec3 d = c - P[i];
    float dd = dot(d, d);
    if (dd < bd) { bd = dd; best = P[i]; }
  }
  return best;
}

void main() {
  vec2 frag = gl_FragCoord.xy;
  float m = min(uRes.x, uRes.y);
  vec2 p = (frag - 0.5 * uRes) / m;
  vec2 mouse = (uMouse - 0.5 * uRes) / m;
  float t = uTime;

  float md = length(p - mouse);
  float lamp = exp(-md * md * 14.0) * uMouseOn;

  // Fond : nuit bleu marine qui respire lentement
  float f = fbm(p * 1.6 + vec2(t * 0.02, -t * 0.015));
  vec3 col = mix(vec3(0.03, 0.02, 0.10), vec3(0.09, 0.07, 0.36), smoothstep(0.35, 0.95, f) * 0.85);

  // Grande orbite qui traverse la page
  float rot = 0.32 + 0.04 * sin(t * 0.07);
  mat2 R = mat2(cos(rot), -sin(rot), sin(rot), cos(rot));
  vec2 c = vec2(uWide > 0.5 ? 0.38 : 0.02, uWide > 0.5 ? 0.02 : 0.36);
  vec2 q = R * (p - c);
  vec2 ab = vec2(uWide > 0.5 ? 1.15 : 0.62, uWide > 0.5 ? 0.30 : 0.18);
  float orbit = ellipseLine(q, ab, 0.006);
  float ang = t * 0.12 + 1.2;
  vec2 moon = vec2(cos(ang), sin(ang)) * ab;
  float moonD = length(q - moon);
  float moonDisc = smoothstep(0.034, 0.028, moonD);
  float moonShade = clamp(1.0 - length(q - moon - vec2(-0.01, 0.012)) / 0.034, 0.0, 1.0);
  col = mix(col, vec3(0.45, 0.25, 1.0), orbit * 0.7 * uForm);

  // Le logo : se forme au chargement, se déforme sous le pointeur
  float lw = uWide > 0.5 ? 1.02 : 0.78;
  vec2 lc = c;
  vec2 warp = vec2(fbm(p * 3.0 + t * 0.2), fbm(p * 3.0 - t * 0.2 + 7.3)) - 0.5;
  vec2 lp = p + warp * (0.9 * (1.0 - uForm) + 0.05 * lamp);
  vec2 luv = (lp - lc) / vec2(lw, lw / uLogoAspect) + 0.5;
  luv.y = 1.0 - luv.y;
  vec4 logo = vec4(0.0);
  if (luv.x > 0.0 && luv.x < 1.0 && luv.y > 0.0 && luv.y < 1.0) logo = texture2D(uLogo, luv);
  float grain = noise(frag * 0.35);
  float appear = smoothstep(grain - 0.1, grain + 0.1, uForm * 1.2 - 0.1);
  float vanish = smoothstep(grain - 0.15, grain + 0.15, uScroll * 1.4);
  float a = logo.a * appear * (1.0 - vanish);
  col = mix(col, logo.rgb * (1.0 + lamp * 0.5), a);

  // Lune de l'orbite par-dessus le logo
  col = mix(col, mix(vec3(0.35, 0.16, 0.85), vec3(0.98, 0.7, 1.0), moonShade), moonDisc * uForm);

  // Lampe du pointeur
  col += vec3(0.30, 0.16, 0.62) * lamp * 0.55;

  // Trame : seuil de Bayer, puis couleur la plus proche de la palette
  float b = bayer8(frag) - 0.5;
  float spread = 0.22 + 0.10 * lamp;
  vec3 dc = nearest(col + b * spread);
  gl_FragColor = vec4(dc, 1.0);
}
`;

type Hero = { destroy(): void };

export function mountHero(canvas: HTMLCanvasElement, logoSrc: string): Hero | null {
  const maybe = canvas.getContext("webgl", { antialias: false, alpha: false, preserveDrawingBuffer: false });
  if (!maybe) return null;
  const gl: WebGLRenderingContext = maybe;

  const compile = (type: number, src: string) => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) ?? "shader");
    return s;
  };
  const prog = gl.createProgram()!;
  gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
  gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
  gl.linkProgram(prog);
  gl.useProgram(prog);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, "aPos");
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

  const u = (n: string) => gl.getUniformLocation(prog, n);
  const uRes = u("uRes"), uTime = u("uTime"), uMouse = u("uMouse"), uMouseOn = u("uMouseOn");
  const uForm = u("uForm"), uScroll = u("uScroll"), uWide = u("uWide"), uLogoAspect = u("uLogoAspect");

  const tex = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([0, 0, 0, 0]));
  for (const [k, v] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
  gl.uniform1f(uLogoAspect, 936 / 593);

  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const CELL = 3;
  let w = 0, h = 0;
  let start = performance.now();
  let loaded = false;
  let raf = 0;
  let visible = true;
  const mouse = { x: 0, y: 0, tx: 0, ty: 0, on: 0, ton: 0 };

  const img = new Image();
  img.onload = () => {
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
    loaded = true;
    start = performance.now();
    gl.uniform1f(uLogoAspect, img.naturalWidth / img.naturalHeight);
    if (reduce) frame(performance.now());
  };
  img.src = logoSrc;

  const resize = () => {
    const r = canvas.getBoundingClientRect();
    w = Math.max(1, Math.ceil(r.width / CELL));
    h = Math.max(1, Math.ceil(r.height / CELL));
    canvas.width = w;
    canvas.height = h;
    gl.viewport(0, 0, w, h);
    gl.uniform2f(uRes, w, h);
    gl.uniform1f(uWide, r.width / r.height > 1.1 ? 1 : 0);
    if (reduce) frame(performance.now());
  };

  const onMove = (e: PointerEvent) => {
    const r = canvas.getBoundingClientRect();
    mouse.tx = (e.clientX - r.left) / CELL;
    mouse.ty = (r.bottom - e.clientY) / CELL;
    mouse.ton = e.pointerType === "mouse" ? 1 : 0.7;
    if (mouse.on === 0) { mouse.x = mouse.tx; mouse.y = mouse.ty; }
    if (reduce) frame(performance.now());
  };
  const onLeave = () => { mouse.ton = 0; };

  function frame(now: number) {
    const t = (now - start) / 1000;
    const form = reduce ? (loaded ? 1 : 0) : loaded ? Math.min(1, t / 2.2) : 0;
    const eased = 1 - Math.pow(1 - form, 3);
    mouse.x += (mouse.tx - mouse.x) * 0.12;
    mouse.y += (mouse.ty - mouse.y) * 0.12;
    mouse.on += (mouse.ton - mouse.on) * 0.08;
    const r = canvas.getBoundingClientRect();
    const scroll = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height * 0.9)));
    gl.uniform1f(uTime, reduce ? 12 : now / 1000);
    gl.uniform2f(uMouse, reduce ? mouse.tx : mouse.x, reduce ? mouse.ty : mouse.y);
    gl.uniform1f(uMouseOn, reduce ? mouse.ton : mouse.on);
    gl.uniform1f(uForm, eased);
    gl.uniform1f(uScroll, reduce ? 0 : scroll);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  const loop = (now: number) => {
    if (visible) frame(now);
    raf = requestAnimationFrame(loop);
  };

  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
  io.observe(canvas);
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);
  resize();
  window.addEventListener("pointermove", onMove, { passive: true });
  document.addEventListener("pointerleave", onLeave);
  if (!reduce) raf = requestAnimationFrame(loop);

  return {
    destroy() {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    },
  };
}
