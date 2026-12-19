import { apps, entities, parentOf } from "./content";

const SVGNS = "http://www.w3.org/2000/svg";

const chain = (id: string) => {
  const out: string[] = [];
  let cur: string | null = id;
  while (cur) { out.unshift(cur); cur = parentOf(cur); }
  return out;
};

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

/** Schéma façon v2 : libellés, logos et lignes courbes, sans point mobile. */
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
    const wide = matchMedia("(min-width: 1020px)").matches;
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
        const x1 = a.r + 12, y1 = a.cy, x2 = b.l - 12, y2 = b.cy;
        const mx = (x1 + x2) / 2;
        d = Math.abs(y1 - y2) < 1 ? `M${x1},${y1} H${x2}` : `M${x1},${y1} C${mx},${y1} ${mx},${y2} ${x2},${y2}`;
      } else {
        const sx = a.l + 10, sy = a.b + 6;
        const x2 = b.l - 10, y2 = b.cy;
        d = `M${sx},${sy} V${y2 - 10} Q${sx},${y2} ${sx + 10},${y2} H${x2}`;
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
    const links = (cs: { label: string; href: string }[]) =>
      cs.length ? `<p class="panel-links">${cs.map((c) => `<a class="link" href="${c.href}" target="_blank" rel="noopener">${esc(c.label)} ↗</a>`).join("")}</p>` : "";
    if (ent) {
      const kids = (id === "notianote" ? apps.filter((a) => a.parent === "notianote") : []).map((a) => ({ label: a.short ?? a.name, href: a.ctas[0].href }));
      body = `${id === "holding" ? "" : `<p class="panel-kind">${esc(ent.kind)}</p>`}<h3>${esc(ent.name)}</h3>${ent.note ? `<p class="panel-note">${esc(ent.note)}</p>` : ""}
        <ul>${ent.facts.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>${links(kids)}`;
    } else if (app) {
      body = `<p class="panel-kind">${esc(app.status)}</p><h3>${esc(app.name)}</h3>
        <ul><li>${esc(app.line)}</li><li>${esc(app.detail)}</li></ul>${links(app.ctas)}`;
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
