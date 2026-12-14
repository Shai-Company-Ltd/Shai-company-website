import { BAYER8 } from "./palette";

const VERT = `#version 300 es
layout(location=0) in vec2 a;
void main(){ gl_Position = vec4(a, 0.0, 1.0); }
`;

const FRAG = `#version 300 es
precision highp float;
uniform vec2 uRes;
uniform vec2 uMouse;
uniform float uTime;
uniform float uScroll;
out vec4 o;
const vec3 PAPER = vec3(${(231 / 255).toFixed(4)}, ${(225 / 255).toFixed(4)}, ${(212 / 255).toFixed(4)});
const vec3 INK = vec3(${(28 / 255).toFixed(4)}, ${(25 / 255).toFixed(4)}, ${(21 / 255).toFixed(4)});
const vec3 SPOT = vec3(${(196 / 255).toFixed(4)}, ${(72 / 255).toFixed(4)}, ${(50 / 255).toFixed(4)});
float bayer(ivec2 p){
  int m[64] = int[64](${BAYER8.join(",")});
  ivec2 c = ivec2(p.x & 7, p.y & 7);
  return float(m[c.y * 8 + c.x]) / 64.0;
}
void main(){
  vec2 pix = gl_FragCoord.xy;
  vec2 uv = pix / uRes;
  uv.y = 1.0 - uv.y;
  float t = uTime;
  vec2 p = uv + vec2(uScroll * 0.08, uScroll * 0.42);
  vec2 m = vec2(uMouse.x, 1.0 - uMouse.y);
  vec2 c1 = vec2(0.22 + 0.06 * sin(t * 0.21), 0.62 + 0.05 * cos(t * 0.17));
  vec2 c2 = vec2(0.78 + 0.05 * cos(t * 0.15), 0.42 + 0.07 * sin(t * 0.19));
  vec2 c3 = vec2(0.5 + 0.08 * sin(t * 0.11 + 1.4), 0.22 + 0.04 * cos(t * 0.13));
  float f = 0.06;
  f += exp(-dot(p - c1, p - c1) * 9.0) * 0.48;
  f += exp(-dot(p - c2, p - c2) * 7.0) * 0.36;
  f += exp(-dot(p - c3, p - c3) * 11.0) * 0.28;
  float md = distance(uv, m);
  f += exp(-md * md * 16.0) * 0.62;
  f += 0.1 * sin(p.x * 7.0 + t * 0.35 + uScroll * 2.4);
  f += 0.07 * sin(p.y * 9.0 - t * 0.22);
  f += 0.1 * sin((p.x * 1.4 + p.y) * 5.0 + uScroll * 3.0);
  f += 0.12 * (1.0 - uv.y) * (0.35 + uv.x);
  float grain = fract(sin(dot(pix, vec2(127.1, 311.7))) * 43758.5453);
  f += (grain - 0.5) * 0.05;
  f = clamp(f, 0.0, 0.9);
  float thr = bayer(ivec2(pix));
  float thr2 = bayer(ivec2(pix) + ivec2(3, 5));
  float inkOn = step(thr, f);
  float spotOn = inkOn * step(0.62, f) * step(thr2, f - 0.5);
  vec3 col = mix(PAPER, INK, inkOn);
  col = mix(col, SPOT, spotOn);
  o = vec4(col, 1.0);
}
`;

type GLState = {
  gl: WebGL2RenderingContext;
  program: WebGLProgram;
  uRes: WebGLUniformLocation;
  uMouse: WebGLUniformLocation;
  uTime: WebGLUniformLocation;
  uScroll: WebGLUniformLocation;
};

export type HeroHandle = {
  setPointer: (x: number, y: number) => void;
  setScroll: (amount: number) => void;
  resize: () => void;
  draw: () => void;
  start: () => void;
  stop: () => void;
  dispose: () => void;
};

export function mountHero(canvas: HTMLCanvasElement, reduced: boolean): HeroHandle | null {
  const gl = canvas.getContext("webgl2", {
    alpha: false,
    antialias: false,
    depth: false,
    stencil: false,
    powerPreference: "low-power",
  });
  if (!gl) return null;
  const state = link(gl);
  if (!state) return null;

  const mouse = { x: 0.68, y: 0.38 };
  const target = { x: 0.68, y: 0.38 };
  let scroll = 0;
  let time = 0.4;
  let raf = 0;
  let running = false;
  let last = 0;
  let lastDraw = 0;

  const resize = () => {
    const cell = window.innerWidth < 720 ? 3 : 2;
    const w = Math.max(2, Math.floor(canvas.clientWidth / cell));
    const h = Math.max(2, Math.floor(canvas.clientHeight / cell));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
    }
  };

  const draw = () => {
    resize();
    gl.useProgram(state.program);
    gl.uniform2f(state.uRes, canvas.width, canvas.height);
    gl.uniform2f(state.uMouse, mouse.x, mouse.y);
    gl.uniform1f(state.uTime, time);
    gl.uniform1f(state.uScroll, scroll);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  const tick = (now: number) => {
    if (!running) return;
    raf = requestAnimationFrame(tick);
    if (now - lastDraw < 1000 / 30) return;
    const dt = last ? Math.min(0.05, (now - last) / 1000) : 0.016;
    last = now;
    lastDraw = now;
    time += dt;
    mouse.x += (target.x - mouse.x) * 0.12;
    mouse.y += (target.y - mouse.y) * 0.12;
    draw();
  };

  return {
    setPointer(x, y) {
      target.x = x;
      target.y = y;
      if (reduced) {
        mouse.x = x;
        mouse.y = y;
        draw();
      }
    },
    setScroll(amount) {
      scroll = amount;
      if (reduced) draw();
    },
    resize() {
      resize();
      draw();
    },
    draw,
    start() {
      if (reduced || running) return;
      running = true;
      last = 0;
      raf = requestAnimationFrame(tick);
    },
    stop() {
      running = false;
      cancelAnimationFrame(raf);
    },
    dispose() {
      running = false;
      cancelAnimationFrame(raf);
      gl.deleteProgram(state.program);
    },
  };
}

function link(gl: WebGL2RenderingContext): GLState | null {
  const vs = compile(gl, gl.VERTEX_SHADER, VERT);
  const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG);
  if (!vs || !fs) return null;
  const program = gl.createProgram();
  if (!program) return null;
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.bindAttribLocation(program, 0, "a");
  gl.linkProgram(program);
  gl.deleteShader(vs);
  gl.deleteShader(fs);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.error(gl.getProgramInfoLog(program));
    gl.deleteProgram(program);
    return null;
  }
  const vao = gl.createVertexArray();
  if (!vao) return null;
  gl.bindVertexArray(vao);
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const uRes = gl.getUniformLocation(program, "uRes");
  const uMouse = gl.getUniformLocation(program, "uMouse");
  const uTime = gl.getUniformLocation(program, "uTime");
  const uScroll = gl.getUniformLocation(program, "uScroll");
  if (!uRes || !uMouse || !uTime || !uScroll) return null;
  return { gl, program, uRes, uMouse, uTime, uScroll };
}

function compile(gl: WebGL2RenderingContext, type: number, source: string): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    console.error(gl.getShaderInfoLog(shader));
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}
