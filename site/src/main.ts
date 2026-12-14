import "@fontsource-variable/geist";
import "@fontsource-variable/geist-mono";
import "./style.css";
import { apps, entities, contactEmail, siteLegal, appLegal, type AppEntry } from "./content";
import { mountHero } from "./hero";
import { ditherLogo } from "./dither-logo";
import { mountHolding } from "./holding";
import { mountShowcase } from "./showcase";
import { paintBand } from "./contact-dither";

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

const initials = (name: string) => (name.match(/[A-Z0-9]/g) ?? [name[0]]).slice(0, 2).join("");

const appMark = (a: AppEntry) =>
  a.logo
    ? `<span class="mark"><canvas aria-hidden="true"></canvas><img src="${a.logo}" alt="" loading="lazy" decoding="async"></span>`
    : `<span class="mark mark--text" aria-hidden="true"><span>${esc(initials(a.name))}</span></span>`;

const card = (id: string, name: string, kind: string, cls: string) =>
  `<button class="node ${cls}" type="button" data-node="${id}">${kind ? `<span class="node-kind">${esc(kind)}</span>` : ""}<span class="node-name">${esc(name)}</span></button>`;

const leaf = (a: AppEntry) =>
  `<button class="node node--app" type="button" data-node="${a.id}">
     ${a.logo ? `<img src="${a.logo}" alt="" loading="lazy">` : `<span class="node-ph" aria-hidden="true">${esc(initials(a.name))}</span>`}<span class="node-name">${esc(a.name)}</span>
   </button>`;

const branch = (id: "sas" | "ndf", cls: string) => `
  <div class="branch" data-group="${id}">
    ${card(id, entities[id].name, "", cls)}
    <div class="leaves">${apps.filter((a) => a.entity === id).map(leaf).join("")}</div>
  </div>`;

const appSites = apps.filter((a) => a.href);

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
      <p class="eyebrow"><span class="moon"></span>Holding · France</p>
      <h1>Shai Company</h1>
      <p class="lede">Le groupe de Shaï Chomette-Dugat. Une holding, une société française et neuf applications, de la vie scolaire au trading crypto.</p>
      <div class="actions">
        <a class="btn" href="#apps">Voir les applications</a>
        <a class="link" href="#structure">Comment le groupe est organisé</a>
      </div>
    </div>
    <p class="hero-hint" aria-hidden="true">Bougez le pointeur sur la trame</p>
  </section>

  <section class="structure" id="structure" aria-labelledby="structure-title">
    <div class="section-head">
      <p class="eyebrow"><span class="moon"></span>Structure</p>
      <h2 id="structure-title">Une holding, une société en France, des applications</h2>
      <p class="section-sub">Survolez ou touchez une carte pour suivre son rattachement.</p>
    </div>
    <div class="tree" data-tree>
      <svg class="tree-lines" aria-hidden="true"></svg>
      <div class="t-root">${card("holding", entities.holding.name, entities.holding.kind, "node--root")}</div>
      <div class="t-branches">
        ${branch("sas", "node--mid")}
        ${branch("ndf", "node--mid")}
      </div>
      <aside class="tree-panel" aria-live="polite" data-panel></aside>
    </div>
  </section>

  <section class="apps" id="apps" aria-labelledby="apps-title">
    <div class="section-head section-head--apps">
      <div>
        <p class="eyebrow"><span class="moon"></span>Applications</p>
        <h2 id="apps-title">Neuf apps, un même atelier</h2>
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
            ${a.href ? `<a class="link" href="${a.href}" target="_blank" rel="noopener">${esc(a.hrefLabel ?? a.href)}<span aria-hidden="true"> ↗</span></a>` : `<span class="app-nolink">Adresse publique à venir</span>`}
          </div>
        </article>`).join("")}
    </div>
  </section>

  <section class="contact" id="contact" aria-labelledby="contact-title">
    <div class="contact-inner">
      <p class="eyebrow"><span class="moon"></span>Contact</p>
      <h2 id="contact-title">Une question sur une app ou sur le groupe</h2>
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
      <div><p>Applications</p>${appSites.map((a) => `<a href="${a.href}" target="_blank" rel="noopener">${esc(a.name)}</a>`).join("")}</div>
      <div class="footer-legal"><p>Mentions par application</p>${appLegal.map((g) => `<div class="legal-row"><span>${esc(g.name)}</span><span>${g.links.map((l) => `<a href="${l.href}">${l.label}</a>`).join("")}</span></div>`).join("")}</div>
    </nav>
  </div>
  <canvas class="footer-band" aria-hidden="true"></canvas>
  <div class="footer-bottom"><span>© 2026 Shai Company</span><span>shaicompany.com</span></div>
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
