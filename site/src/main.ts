import "@fontsource-variable/geist";
import "@fontsource-variable/geist-mono";
import "./style.css";
import { apps, entities, contactEmail, siteLegal, appLegal, type AppEntry } from "./content";
import { mountHero } from "./hero";
import { ditherLogo } from "./dither-logo";
import { mountHolding } from "./holding";
import { mountShowcase } from "./showcase";

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

const appMark = (a: AppEntry) =>
  a.logo
    ? `<span class="mark"><canvas aria-hidden="true"></canvas><img src="${a.logo}" alt="" loading="lazy" decoding="async"></span>`
    : `<span class="mark mark--text" aria-hidden="true"><span>${esc(a.name.slice(0, 1))}${esc(a.name.split(/(?=[A-Z])/)[1]?.slice(0, 1) ?? "")}</span></span>`;

const node = (id: string, name: string, kind: string, cls = "") =>
  `<button class="node ${cls}" type="button" data-node="${id}"><span class="node-kind">${esc(kind)}</span><span class="node-name">${esc(name)}</span></button>`;

const appNode = (a: AppEntry) =>
  `<button class="node node--app" type="button" data-node="${a.id}" data-parent="${a.entity === "sas" ? "sas" : "groupe"}">
     ${a.logo ? `<img src="${a.logo}" alt="" loading="lazy">` : `<span class="node-dot"></span>`}<span class="node-name">${esc(a.name)}</span>
   </button>`;

const html = `
<a class="skip" href="#contenu">Aller au contenu</a>
<header class="nav" data-nav>
  <a class="brand" href="#top" aria-label="Shai Company, haut de page">
    <img src="/brand/mark-64.png" alt="" width="28" height="28"><span>Shai Company</span>
  </a>
  <nav aria-label="Sections">
    <a href="#structure">Structure</a>
    <a href="#apps">Applications</a>
    <a href="#contact">Contact</a>
  </nav>
</header>

<main id="contenu">
  <section class="hero" id="top">
    <canvas class="hero-canvas" aria-hidden="true"></canvas>
    <div class="hero-fallback" aria-hidden="true"></div>
    <div class="hero-text">
      <p class="eyebrow"><span class="moon"></span>Holding · Bahamas et France</p>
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
      <p class="section-sub">Touchez une entité ou une app pour suivre son rattachement.</p>
    </div>
    <div class="tree" data-tree>
      <svg class="tree-lines" aria-hidden="true"></svg>
      <div class="col col--root">
        ${node("holding", entities.holding.name, entities.holding.kind, "node--root")}
      </div>
      <div class="col col--mid">
        ${node("sas", entities.sas.name, entities.sas.kind, "node--sas")}
        ${node("groupe", "Applications du groupe", "Édition")}
      </div>
      <div class="col col--leaf">
        <div class="leaf-group" data-group="sas">
          ${node("participation", entities.participation.name, entities.participation.kind, "node--part")}
          ${apps.filter((a) => a.entity === "sas").map(appNode).join("")}
        </div>
        <div class="leaf-group" data-group="groupe">
          ${apps.filter((a) => a.entity === "groupe").map(appNode).join("")}
        </div>
      </div>
      <aside class="tree-panel" aria-live="polite" data-panel></aside>
    </div>
  </section>

  <section class="apps" id="apps" aria-labelledby="apps-title">
    <div class="apps-pin" data-pin>
      <div class="section-head section-head--apps">
        <p class="eyebrow"><span class="moon"></span>Applications</p>
        <h2 id="apps-title">Neuf apps, un même atelier</h2>
        <p class="section-sub"><span class="progress" aria-hidden="true"><span data-progress></span></span><span class="drag-hint">Faites défiler ou glissez</span></p>
      </div>
      <div class="track" data-track>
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
    </div>
  </section>

  <section class="contact" id="contact" aria-labelledby="contact-title">
    <canvas class="contact-canvas" aria-hidden="true"></canvas>
    <div class="contact-inner">
      <p class="eyebrow"><span class="moon"></span>Contact</p>
      <h2 id="contact-title">Une question sur une app ou sur le groupe</h2>
      <a class="mail" href="mailto:${contactEmail}">${contactEmail}</a>
    </div>
  </section>
</main>

<footer class="footer">
  <div class="footer-brand">
    <img src="/brand/mark-64.png" alt="" width="24" height="24"><span>© 2026 Shai Company ltd.</span>
  </div>
  <div class="footer-cols">
    <div><p>Shai Company</p>${siteLegal.map((l) => `<a href="${l.href}">${l.label}</a>`).join("")}</div>
    ${appLegal.map((g) => `<div><p>${esc(g.name)}</p>${g.links.map((l) => `<a href="${l.href}">${l.label}</a>`).join("")}</div>`).join("")}
  </div>
</footer>
`;

const root = document.querySelector<HTMLElement>("#app")!;
root.innerHTML = html;

const heroCanvas = root.querySelector<HTMLCanvasElement>(".hero-canvas")!;
let hero = null;
try { hero = mountHero(heroCanvas, "/brand/shai-s.png"); } catch (e) { console.warn(e); }
if (!hero) root.querySelector(".hero")!.classList.add("is-static");

// Logos tramés des apps
root.querySelectorAll<HTMLElement>(".app").forEach((el) => {
  const a = apps.find((x) => x.id === el.dataset.app)!;
  const c = el.querySelector("canvas");
  if (!c || !a.logo) return;
  const d = ditherLogo(c, a.logo);
  const on = () => d.setActive(true), off = () => d.setActive(false);
  el.addEventListener("pointerenter", on);
  el.addEventListener("pointerleave", off);
  el.addEventListener("focusin", on);
  el.addEventListener("focusout", off);
  el.addEventListener("app:active", on);
  el.addEventListener("app:inactive", off);
});

mountHolding(root.querySelector<HTMLElement>("[data-tree]")!);
mountShowcase(root.querySelector<HTMLElement>(".apps")!);

// Trame du bloc contact, statique
import("./contact-dither").then((m) => m.paintContact(root.querySelector<HTMLCanvasElement>(".contact-canvas")!));

// Entrées au défilement
const io = new IntersectionObserver((entries) => {
  for (const e of entries) if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
}, { threshold: 0.2 });
root.querySelectorAll(".section-head, .tree, .contact-inner").forEach((el) => io.observe(el));

// Barre de navigation : fond dès qu’on quitte le haut
const nav = root.querySelector<HTMLElement>("[data-nav]")!;
const onScroll = () => nav.classList.toggle("is-solid", scrollY > 40);
addEventListener("scroll", onScroll, { passive: true });
onScroll();
