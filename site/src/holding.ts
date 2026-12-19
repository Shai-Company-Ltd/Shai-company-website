import { apps, entities, parentOf } from "./content";
import type { Lang } from "./i18n";

const NS = "http://www.w3.org/2000/svg";
const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

function chain(id: string): string[] {
  const out: string[] = [];
  for (let cur: string | null = id; cur; cur = parentOf(cur)) out.unshift(cur);
  return out;
}

export type HoldingController = {
  refresh(lang: Lang): void;
};

export function mountHolding(tree: HTMLElement, initialLang: Lang): HoldingController {
  const svg = tree.querySelector<SVGSVGElement>(".tree-lines")!;
  const panel = tree.querySelector<HTMLElement>("[data-panel]")!;

  let lang: Lang = initialLang;
  let nodes = new Map<string, HTMLElement>();
  let paths: SVGPathElement[] = [];
  let selected = "holding";

  function collectNodes() {
    nodes = new Map<string, HTMLElement>();
    tree.querySelectorAll<HTMLElement>("[data-node]").forEach((n) => nodes.set(n.dataset.node!, n));
  }

  function layout() {
    collectNodes();
    const box = tree.getBoundingClientRect();
    const wide = innerWidth >= 1020;
    svg.setAttribute("viewBox", `0 0 ${box.width} ${box.height}`);
    svg.innerHTML = "";
    paths = [];

    for (const [id, child] of nodes) {
      const pid = parentOf(id);
      if (!pid) continue;
      const parent = nodes.get(pid);
      if (!parent) continue;
      const a = parent.getBoundingClientRect();
      const b = child.getBoundingClientRect();
      let d: string;
      if (wide) {
        const x1 = a.right - box.left + 12, y1 = a.top + a.height / 2 - box.top;
        const x2 = b.left - box.left - 12, y2 = b.top + b.height / 2 - box.top;
        const cx = x1 + (x2 - x1) * 0.5;
        d = `M ${x1} ${y1} C ${cx} ${y1}, ${cx} ${y2}, ${x2} ${y2}`;
      } else {
        // Tronc vertical aligné sous le parent, coin arrondi vers chaque enfant
        const x1 = a.left - box.left + 10, y1 = a.bottom - box.top + 6;
        const x2 = b.left - box.left - 10, y2 = b.top + b.height / 2 - box.top;
        const r = Math.min(10, Math.max(0, y2 - y1), Math.max(0, x2 - x1));
        d = `M ${x1} ${y1} V ${y2 - r} Q ${x1} ${y2} ${x1 + r} ${y2} H ${x2}`;
      }
      const p = document.createElementNS(NS, "path");
      p.setAttribute("d", d);
      p.setAttribute("pathLength", "1");
      p.dataset.from = pid;
      p.dataset.to = id;
      p.style.setProperty("--depth", String(chain(id).length - 2));
      svg.appendChild(p);
      paths.push(p);
    }
    select(selected);
  }

  function select(id: string) {
    selected = id;
    const onSet = new Set(chain(id));
    tree.classList.toggle("has-selection", id !== "holding");
    for (const [nid, el] of nodes) {
      el.classList.toggle("is-on", onSet.has(nid));
      el.classList.toggle("is-selected", nid === id);
      el.setAttribute("aria-pressed", String(nid === id));
    }
    for (const p of paths) {
      const on = onSet.has(p.dataset.from!) && onSet.has(p.dataset.to!);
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
      const kids = (id === "notianote" ? apps.filter((a) => a.parent === "notianote") : [])
        .filter((a) => a.ctas.length > 0)
        .map((a) => ({ label: a.short ?? a.name, href: a.ctas[0].href }));
      body = `${id === "holding" ? "" : `<p class="panel-kind">${esc(ent.kind[lang])}</p>`}<h3>${esc(ent.name)}</h3>${ent.note ? `<p class="panel-note">${esc(ent.note[lang])}</p>` : ""}
        <ul>${ent.facts[lang].map((f) => `<li>${esc(f)}</li>`).join("")}</ul>${links(kids)}`;
    } else if (app) {
      body = `<p class="panel-kind">${esc(app.status[lang])}</p><h3>${esc(app.name)}</h3>
        <ul><li>${esc(app.line[lang])}</li><li>${esc(app.detail[lang])}</li></ul>${links(app.ctas.map((c) => ({ label: c.label[lang], href: c.href })))}`;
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

  return {
    refresh(nextLang: Lang) {
      lang = nextLang;
      layout();
    },
  };
}
