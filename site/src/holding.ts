import { apps, entities } from "./content";

const SVGNS = "http://www.w3.org/2000/svg";
const reduce = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

const parentOf = (id: string): string | null => {
  if (id === "holding") return null;
  if (id === "sas" || id === "groupe") return "holding";
  if (id === "participation") return "sas";
  const a = apps.find((x) => x.id === id);
  return a ? (a.entity === "sas" ? "sas" : "groupe") : null;
};

const chain = (id: string) => {
  const out: string[] = [];
  let cur: string | null = id;
  while (cur) { out.unshift(cur); cur = parentOf(cur); }
  return out;
};

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

export function mountHolding(tree: HTMLElement) {
  const svg = tree.querySelector<SVGSVGElement>(".tree-lines")!;
  const panel = tree.querySelector<HTMLElement>("[data-panel]")!;
  const nodes = new Map<string, HTMLElement>();
  tree.querySelectorAll<HTMLElement>("[data-node]").forEach((n) => nodes.set(n.dataset.node!, n));
  const paths = new Map<string, SVGPathElement>();
  const moon = document.createElementNS(SVGNS, "circle");
  moon.setAttribute("r", "5");
  moon.setAttribute("class", "tree-moon");
  let selected = "holding";
  let moonRaf = 0;

  function layout() {
    const box = tree.getBoundingClientRect();
    svg.setAttribute("viewBox", `0 0 ${box.width} ${box.height}`);
    svg.replaceChildren();
    paths.clear();
    const wide = box.width >= 900;
    for (const [id, el] of nodes) {
      const pid = parentOf(id);
      if (!pid) continue;
      const pe = nodes.get(pid)!;
      const a = pe.getBoundingClientRect(), b = el.getBoundingClientRect();
      let d: string;
      if (wide) {
        const x1 = a.right - box.left, y1 = a.top + a.height / 2 - box.top;
        const x2 = b.left - box.left, y2 = b.top + b.height / 2 - box.top;
        const mx = (x1 + x2) / 2;
        d = `M${x1},${y1} C${mx},${y1} ${mx},${y2} ${x2},${y2}`;
      } else {
        const x1 = a.left - box.left + 14, y1 = a.bottom - box.top;
        const x2 = b.left - box.left, y2 = b.top + b.height / 2 - box.top;
        d = `M${x1},${y1} L${x1},${y2 - 8} Q${x1},${y2} ${x1 + 8},${y2} L${x2},${y2}`;
      }
      const p = document.createElementNS(SVGNS, "path");
      p.setAttribute("d", d);
      p.setAttribute("pathLength", "1");
      p.style.setProperty("--depth", String(chain(id).length - 2));
      svg.appendChild(p);
      paths.set(id, p);
    }
    svg.appendChild(moon);
    select(selected, false);
  }

  function select(id: string, animate = true) {
    selected = id;
    const c = chain(id);
    for (const [nid, el] of nodes) {
      el.classList.toggle("is-on", c.includes(nid));
      el.classList.toggle("is-selected", nid === id);
      el.setAttribute("aria-pressed", String(nid === id));
    }
    tree.classList.toggle("has-selection", id !== "holding");
    for (const [pid, p] of paths) p.classList.toggle("on", c.includes(pid));
    renderPanel(id);
    runMoon(c, animate);
  }

  function runMoon(c: string[], animate: boolean) {
    cancelAnimationFrame(moonRaf);
    const segs = c.slice(1).map((id) => paths.get(id)).filter((p): p is SVGPathElement => !!p);
    if (!segs.length) {
      const r = nodes.get("holding")!.getBoundingClientRect(), box = tree.getBoundingClientRect();
      const wide = box.width >= 900;
      moon.setAttribute("cx", String(wide ? r.right - box.left : r.left - box.left + 14));
      moon.setAttribute("cy", String(wide ? r.top + r.height / 2 - box.top : r.bottom - box.top));
      return;
    }
    const lens = segs.map((p) => p.getTotalLength());
    const total = lens.reduce((s, l) => s + l, 0);
    const put = (dist: number) => {
      let i = 0;
      while (i < segs.length - 1 && dist > lens[i]) { dist -= lens[i]; i++; }
      const pt = segs[i].getPointAtLength(Math.min(dist, lens[i]));
      moon.setAttribute("cx", String(pt.x));
      moon.setAttribute("cy", String(pt.y));
    };
    if (!animate || reduce()) { put(total); return; }
    const t0 = performance.now(), dur = 380 + total * 0.6;
    const tick = (now: number) => {
      const k = Math.min(1, (now - t0) / dur);
      put(total * (1 - Math.pow(1 - k, 3)));
      if (k < 1) moonRaf = requestAnimationFrame(tick);
    };
    moonRaf = requestAnimationFrame(tick);
  }

  function renderPanel(id: string) {
    const ent = (entities as Record<string, (typeof entities)["holding"]>)[id];
    const app = apps.find((a) => a.id === id);
    const trail = chain(id).map((n) => {
      const e = (entities as Record<string, { name: string }>)[n];
      return e ? e.name : n === "groupe" ? "Applications du groupe" : apps.find((a) => a.id === n)?.name ?? n;
    });
    let body = "";
    if (ent) {
      body = `<p class="panel-kind">${esc(ent.kind)}</p><h3>${esc(ent.name)}</h3>
        <ul>${ent.facts.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>
        <p class="panel-src">Source : ${esc(ent.source)}</p>`;
    } else if (id === "groupe") {
      const list = apps.filter((a) => a.entity === "groupe").map((a) => a.name).join(", ");
      body = `<p class="panel-kind">Édition</p><h3>Applications du groupe</h3>
        <ul><li>${esc(list)}</li><li>Éditées et gérées par Shai Company ltd.</li></ul>
        <p class="panel-src">Source : CGU de shaicompany.com</p>`;
    } else if (app) {
      body = `<p class="panel-kind">${esc(app.status)}</p><h3>${esc(app.name)}</h3>
        <ul><li>${esc(app.line)}</li><li>${esc(app.detail)}</li></ul>
        ${app.href ? `<a class="link" href="${app.href}" target="_blank" rel="noopener">${esc(app.hrefLabel ?? "")} ↗</a>` : ""}`;
    }
    panel.innerHTML = `<p class="panel-trail">${trail.map(esc).join(" <span>→</span> ")}</p>${body}`;
  }

  tree.addEventListener("click", (e) => {
    const n = (e.target as HTMLElement).closest<HTMLElement>("[data-node]");
    if (n) select(n.dataset.node!);
  });
  tree.addEventListener("pointerover", (e) => {
    if (matchMedia("(hover: none)").matches) return;
    const n = (e.target as HTMLElement).closest<HTMLElement>("[data-node]");
    if (n && n.dataset.node !== selected) select(n.dataset.node!);
  });

  new ResizeObserver(() => layout()).observe(tree);
  document.fonts?.ready.then(layout);
  layout();
}
