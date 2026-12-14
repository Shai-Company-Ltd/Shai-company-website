import { apps, entities } from "./content";

const SVGNS = "http://www.w3.org/2000/svg";

const parentOf = (id: string): string | null => {
  if (id === "holding") return null;
  if (id === "sas" || id === "ndf") return "holding";
  const a = apps.find((x) => x.id === id);
  return a ? a.entity : null;
};

const chain = (id: string) => {
  const out: string[] = [];
  let cur: string | null = id;
  while (cur) { out.unshift(cur); cur = parentOf(cur); }
  return out;
};

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

/** Schéma en cartes alignées, reliées par des traits droits à angle droit. */
export function mountHolding(tree: HTMLElement) {
  const svg = tree.querySelector<SVGSVGElement>(".tree-lines")!;
  const panel = tree.querySelector<HTMLElement>("[data-panel]")!;
  const nodes = new Map<string, HTMLElement>();
  tree.querySelectorAll<HTMLElement>("[data-node]").forEach((n) => nodes.set(n.dataset.node!, n));
  const paths = new Map<string, SVGPathElement>();
  let selected = "holding";

  function layout() {
    const box = tree.getBoundingClientRect();
    svg.setAttribute("viewBox", `0 0 ${box.width} ${box.height}`);
    svg.replaceChildren();
    paths.clear();
    const wide = box.width >= 900;
    const R = (el: HTMLElement) => {
      const r = el.getBoundingClientRect();
      return { l: r.left - box.left, r: r.right - box.left, t: r.top - box.top, b: r.bottom - box.top, cy: r.top + r.height / 2 - box.top };
    };
    let depthIdx = 0;
    for (const [id, el] of nodes) {
      const pid = parentOf(id);
      if (!pid) continue;
      const a = R(nodes.get(pid)!), b = R(el);
      let d: string;
      if (wide) {
        const mx = Math.round((a.r + b.l) / 2) + 0.5;
        d = `M${Math.round(a.r)},${Math.round(a.cy) + 0.5} H${mx} V${Math.round(b.cy) + 0.5} H${Math.round(b.l)}`;
      } else {
        const sx = Math.round(a.l) + 16.5;
        d = `M${sx},${Math.round(a.b)} V${Math.round(b.cy) + 0.5} H${Math.round(b.l)}`;
      }
      const p = document.createElementNS(SVGNS, "path");
      p.setAttribute("d", d);
      p.setAttribute("pathLength", "1");
      p.style.setProperty("--depth", String(chain(id).length - 2));
      p.style.setProperty("--i", String(depthIdx++));
      svg.appendChild(p);
      paths.set(id, p);
    }
    select(selected);
  }

  function select(id: string) {
    selected = id;
    const c = chain(id);
    for (const [nid, el] of nodes) {
      el.classList.toggle("is-on", c.includes(nid));
      el.classList.toggle("is-selected", nid === id);
      el.setAttribute("aria-pressed", String(nid === id));
    }
    tree.classList.toggle("has-selection", id !== "holding");
    for (const [pid, p] of paths) {
      const on = c.includes(pid);
      p.classList.toggle("on", on);
      if (on) svg.appendChild(p);
    }
    renderPanel(id);
  }

  function renderPanel(id: string) {
    const ent = (entities as Record<string, (typeof entities)["holding"]>)[id];
    const app = apps.find((a) => a.id === id);
    const trail = chain(id).map((n) => (entities as Record<string, { name: string }>)[n]?.name ?? apps.find((a) => a.id === n)?.name ?? n);
    let body = "";
    if (ent) {
      const kids = id === "holding" ? "" : "";
      body = `<p class="panel-kind">${esc(ent.kind)}</p><h3>${esc(ent.name)}</h3>
        <ul>${ent.facts.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>${kids}`;
    } else if (app) {
      body = `<p class="panel-kind">${esc(app.status)}</p><h3>${esc(app.name)}</h3>
        <ul><li>${esc(app.line)}</li><li>${esc(app.detail)}</li></ul>
        ${app.href ? `<a class="link" href="${app.href}" target="_blank" rel="noopener">${esc(app.hrefLabel ?? "")} ↗</a>` : ""}`;
    }
    panel.innerHTML = `${trail.length > 1 ? `<p class="panel-trail">${trail.map(esc).join(" <span>/</span> ")}</p>` : ""}${body}`;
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
