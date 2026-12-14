import "@fontsource-variable/geist";
import "@fontsource-variable/geist-mono";
import "./style.css";
import { apps, entities, childrenOf, contactEmail, siteLegal, appLegal, type AppEntry } from "./content";
import { mountHero } from "./hero";
import { ditherLogo } from "./dither-logo";
import { mountHolding } from "./holding";
import { mountShowcase } from "./showcase";
import { paintBand, paintDome } from "./contact-dither";

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

const appMark = (a: AppEntry) =>
  `<span class="mark"><canvas aria-hidden="true"></canvas><img src="${a.logo}" alt="" loading="lazy" decoding="async"></span>`;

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
  const label = depth === 0
    ? `<span class="node-kind">${esc(entities.holding.kind)}</span><span class="node-name">${esc(nameOf(id))}</span>`
    : `${logo ? `<img src="${logo}" alt="" loading="lazy">` : ""}<span class="node-name">${esc(nameOf(id))}</span>`;
  const cls = depth === 0 ? "node--root" : depth === 1 ? "node--mid" : "node--app" + (kids.length ? " node--group" : "");
  return `<div class="item d${depth}"><div class="slot"><button class="node ${cls}" type="button" data-node="${id}">${label}</button></div>${
    kids.length ? `<div class="kids">${kids.map((k) => treeItem(k, depth + 1)).join("")}</div>` : ""}</div>`;
};

const ctaHtml = (a: AppEntry) =>
  a.ctas.map((c, i) => `<a class="btn btn--sm${i ? " btn--ghost" : ""}" href="${c.href}" target="_blank" rel="noopener">${esc(c.label)}<span aria-hidden="true"> ↗</span></a>`).join("");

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
      <p class="lede">Des applications du quotidien, de la vie scolaire au trading crypto, conçues et éditées depuis la France.</p>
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
    <div class="section-head section-head--apps">
      <div>
        <p class="eyebrow">02 · Applications</p>
        <h2 id="apps-title">Les applications</h2>
      </div>
      <div class="apps-ctrl">
        <span class="progress" aria-hidden="true"><span data-progress></span></span>
        <button class="arrow" type="button" data-prev aria-label="Application précédente"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M15 5l-7 7 7 7"/></svg></button>
        <button class="arrow" type="button" data-next aria-label="Application suivante"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M9 5l7 7-7 7"/></svg></button>
      </div>
    </div>
    <div class="track" data-track tabindex="0" role="region" aria-label="Applications de Shai Company">
      ${apps.map((a, i) => `
        <article class="app" data-app="${a.id}" style="--tint:${a.tint}">
          <div class="app-visual">${appMark(a)}</div>
          <div class="app-body">
            <p class="app-index">${String(i + 1).padStart(2, "0")} · ${esc(a.status)}</p>
            <h3>${esc(a.name)}</h3>
            <p class="app-line">${esc(a.line)}</p>
            <p class="app-detail">${esc(a.detail)}</p>
          </div>
          <div class="app-actions">${ctaHtml(a)}</div>
        </article>`).join("")}
    </div>
  </section>

  <section class="contact" id="contact" aria-labelledby="contact-title">
    <canvas class="contact-dome" aria-hidden="true"></canvas>
    <div class="contact-inner">
      <p class="eyebrow">03 · Contact</p>
      <h2 id="contact-title">Une question sur une application ou sur le groupe</h2>
      <a class="mail" href="mailto:${contactEmail}">${contactEmail}</a>
    </div>
  </section>
</main>

<footer class="footer">
  <div class="footer-top">
    <div class="footer-lead">
      <img src="/brand/mark-64.png" alt="" width="40" height="40">
      <p class="footer-name">Shai Company</p>
      <p class="footer-tag">Holding d’applications, basée en France.</p>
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

// Logos tramés des apps : la couleur arrive quand l'app est au centre ou survolée
root.querySelectorAll<HTMLElement>(".app").forEach((el) => {
  const a = apps.find((x) => x.id === el.dataset.app)!;
  const c = el.querySelector("canvas");
  if (!c || !a.logo) return;
  const d = ditherLogo(c, a.logo);
  el.addEventListener("app:active", () => d.setActive(true));
  el.addEventListener("app:inactive", () => d.setActive(false));
});

mountHolding(root.querySelector<HTMLElement>("[data-tree]")!);
mountShowcase(root.querySelector<HTMLElement>(".apps")!);
paintBand(root.querySelector<HTMLCanvasElement>(".footer-band")!);
paintDome(root.querySelector<HTMLCanvasElement>(".contact-dome")!);

// Entrées au défilement
const io = new IntersectionObserver((entries) => {
  for (const e of entries) if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
}, { threshold: 0.2 });
root.querySelectorAll(".section-head, .tree, .contact-inner").forEach((el) => io.observe(el));

// Le nom en haut disparaît dès qu'on descend
const brand = root.querySelector<HTMLElement>("[data-brand]")!;
const onScroll = () => brand.classList.toggle("is-hidden", scrollY > 40);
addEventListener("scroll", onScroll, { passive: true });
onScroll();
