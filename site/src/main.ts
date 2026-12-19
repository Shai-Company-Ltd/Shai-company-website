import "@fontsource-variable/geist";
import "@fontsource-variable/geist-mono";
import "./style.css";
import { apps, entities, childrenOf, contactEmail, siteLegal, appLegal, type AppEntry } from "./content";
import { mountHero } from "./hero";
import { mountHolding } from "./holding";
import { paintBand, paintDome } from "./contact-dither";

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

// Sites publics (réponse 200 vérifiée le 14 décembre 2026)
const footerApps = [
  { name: "NotiaNote", href: "https://notianote.fr" },
  { name: "Left to Live", href: "https://apps.apple.com/fr/app/left-to-live/id6793693539" },
  { name: "Bitixe", href: "https://bitixe.com" },
  { name: "Fuel Tracker", href: "https://fueltracker.fr" },
  { name: "ProbaGoal", href: "https://probagoal.com" },
];

const logoOf = (id: string) => apps.find((a) => a.id === id)?.logo ?? (entities as Record<string, { logo?: string }>)[id]?.logo;
const nameOf = (id: string) => apps.find((a) => a.id === id)?.short ?? apps.find((a) => a.id === id)?.name ?? (entities as Record<string, { name: string }>)[id].name;

/** Un nœud du schéma et, à sa droite, la colonne de ses enfants (récursif). */
const treeItem = (id: string, depth: number): string => {
  const kids = childrenOf(id);
  const logo = logoOf(id);
  const note = (entities as Record<string, { kind: string; note?: string }>)[id];
  const status = id === "ou" && note ? `<span class="node-kind">${esc(note.kind)}</span>` : "";
  const label = depth === 0
    ? `<span class="node-name">${esc(nameOf(id))}</span>`
    : `${logo ? `<img src="${logo}" alt="" loading="lazy">` : ""}<span class="node-name">${esc(nameOf(id))}</span>${status}`;
  const cls = depth === 0 ? "node--root" : depth === 1 ? "node--mid" : "node--app" + (kids.length ? " node--group" : "");
  return `<div class="item d${depth}"><div class="slot"><button class="node ${cls}" type="button" data-node="${id}">${label}</button></div>${
    kids.length ? `<div class="kids">${kids.map((k) => treeItem(k, depth + 1)).join("")}</div>` : ""}</div>`;
};


const hostOf = (href: string) => new URL(href).hostname.replace(/^www\./, "");

/** Domaine affiché : le site propre de l’app si un lien y mène, sinon le premier lien vérifié. */
const domainCta = (a: AppEntry) => a.ctas.find((c) => !hostOf(c.href).includes("apple.com")) ?? a.ctas[0];

const ext = `target="_blank" rel="noopener"`;

const pfRow = (a: AppEntry, sub: boolean) => {
  const d = domainCta(a);
  return `<li class="pf-row${sub ? " pf-row--sub" : ""}">
      ${sub ? "" : `<img class="pf-logo" src="${a.logo}" alt="" loading="lazy" decoding="async">`}
      <div class="pf-main">
        <h4><a href="${d.href}" ${ext}>${esc(a.name)}</a></h4>
        <p class="pf-line">${esc(a.line)}</p>
        <p class="pf-detail">${esc(a.detail)}</p>
      </div>
      <p class="pf-status">${esc(a.status)}</p>
      <div class="pf-links">
${hostOf(d.href).includes("apple.com") ? "" : `<a class="pf-domain" href="${d.href}" ${ext}>${esc(hostOf(d.href))}</a>`}
        <p class="pf-ctas">${a.ctas.map((c) => `<a href="${c.href}" ${ext}>${esc(c.label)}<span aria-hidden="true"> ↗</span></a>`).join("")}</p>
      </div>
    </li>`;
};

const nn = entities.notianote;
const nnKids = apps.filter((a) => a.parent === "notianote");
const nnGroup = `<li class="pf-group">
      <div class="pf-row pf-row--head">
        <img class="pf-logo" src="${nn.logo}" alt="" loading="lazy" decoding="async">
        <div class="pf-main">
          <h4>${esc(nn.name)}</h4>
          <p class="pf-line">${esc(nn.facts[0])}</p>
        </div>
      </div>
      <ul class="pf-sub">${nnKids.map((a) => pfRow(a, true)).join("")}</ul>
    </li>`;

const pfEntity = (id: "sas" | "ou" | "ndf") => {
  const e = entities[id];
  const items = id === "sas"
    ? nnGroup + apps.filter((a) => a.parent === "sas").map((a) => pfRow(a, false)).join("")
    : apps.filter((a) => a.parent === id).map((a) => pfRow(a, false)).join("");
  return `<div class="pf-entity">
      <header class="pf-entity-head">
        <h3>${esc(e.name)}</h3>
        ${id === "sas" ? "" : `<p>${esc(e.kind)}</p>`}${e.note ? `<p>${esc(e.note)}</p>` : ""}
      </header>
      <ul class="pf-list">${items}</ul>
    </div>`;
};

const html = `
<a class="skip" href="#contenu">Aller au contenu</a>
<a class="brand" href="#top" data-brand aria-label="Shai Company, haut de page">
  <img src="/brand/mark-64.png" alt="" width="28" height="28"><span>Shai Company</span>
</a>

<main id="contenu">
  <section class="hero" id="top">
    <canvas class="hero-canvas" aria-hidden="true"></canvas>
    <div class="hero-fallback" aria-hidden="true"></div>
    <div class="hero-text">
      <h1>Shai Company</h1>
      <p class="lede">Groupe d’applications international : des applications du quotidien, de la vie scolaire au trading crypto.</p>
      <div class="actions">
        <a class="btn" href="#apps">Voir les applications</a>
        <a class="link" href="#structure">Voir l’organisation</a>
      </div>
    </div>
  </section>

  <section class="structure" id="structure" aria-labelledby="structure-title">
    <div class="section-head">
      <p class="eyebrow">01 · Organisation</p>
      <h2 id="structure-title">Organisation du groupe</h2>
      <p class="section-sub">Sélectionnez un élément pour voir son rattachement.</p>
    </div>
    <div class="tree" data-tree>
      <svg class="tree-lines" aria-hidden="true"></svg>
      <div class="tree-body">${treeItem("holding", 0)}</div>
      <aside class="tree-panel" aria-live="polite" data-panel></aside>
    </div>
  </section>

  <section class="apps" id="apps" aria-labelledby="apps-title">
    <div class="section-head">
      <p class="eyebrow">02 · Portefeuille</p>
      <h2 id="apps-title">Les applications du groupe</h2>
    </div>
    <div class="portfolio">
      ${pfEntity("sas")}
      ${pfEntity("ou")}
      ${pfEntity("ndf")}
    </div>
  </section>

  <section class="contact" id="contact" aria-labelledby="contact-title">
    <canvas class="contact-dome" aria-hidden="true"></canvas>
    <div class="contact-inner">
      <p class="eyebrow">03 · Contact</p>
      <h2 id="contact-title">Une question sur une application ou sur le groupe</h2>
      <a class="mail" href="mailto:${contactEmail}">${contactEmail}</a>
      <address class="contact-addr">8 bis Rue Abel, 75012 Paris</address>
    </div>
  </section>
</main>

<footer class="footer">
  <div class="footer-top">
    <div class="footer-lead">
      <img src="/brand/mark-64.png" alt="" width="40" height="40">
      <p class="footer-name">Shai Company</p>
      <p class="footer-tag">Groupe d’applications international.</p>
      <address class="footer-addr">8 bis Rue Abel<br>75012 Paris</address>
      <a class="footer-mail" href="mailto:${contactEmail}">${contactEmail}</a>
    </div>
    <nav class="footer-cols" aria-label="Liens du pied de page">
      <div><p>Shai Company</p>${siteLegal.map((l) => `<a href="${l.href}">${l.label}</a>`).join("")}</div>
      <div><p>Applications</p>${footerApps.map((a) => `<a href="${a.href}" target="_blank" rel="noopener">${esc(a.name)}</a>`).join("")}</div>
      <div class="footer-legal"><p>Mentions par application</p>${appLegal.map((g) => `<div class="legal-row"><span>${esc(g.name)}</span><span>${g.links.map((l) => `<a href="${l.href}">${l.label}</a>`).join("")}</span></div>`).join("")}</div>
    </nav>
  </div>
  <canvas class="footer-band" aria-hidden="true"></canvas>
</footer>
`;

const root = document.querySelector<HTMLElement>("#app")!;
root.innerHTML = html;

const heroCanvas = root.querySelector<HTMLCanvasElement>(".hero-canvas")!;
let hero = null;
try { hero = mountHero(heroCanvas, "/brand/shai-s-core.png", "/brand/shai-s-body.png"); } catch (e) { console.warn(e); }
if (!hero) root.querySelector(".hero")!.classList.add("is-static");

mountHolding(root.querySelector<HTMLElement>("[data-tree]")!);
paintBand(root.querySelector<HTMLCanvasElement>(".footer-band")!);
paintDome(root.querySelector<HTMLCanvasElement>(".contact-dome")!);

// Entrées au défilement
const io = new IntersectionObserver((entries) => {
  for (const e of entries) if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
}, { threshold: 0.2 });
root.querySelectorAll(".section-head, .tree, .portfolio, .contact-inner").forEach((el) => io.observe(el));

// Le nom en haut disparaît dès qu'on descend
const brand = root.querySelector<HTMLElement>("[data-brand]")!;
const onScroll = () => brand.classList.toggle("is-hidden", scrollY > 40);
addEventListener("scroll", onScroll, { passive: true });
onScroll();
