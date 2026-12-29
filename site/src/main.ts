import "@fontsource-variable/geist";
import "@fontsource-variable/geist-mono";
import "./style.css";
import { apps, entities, childrenOf, contactEmail, siteLegal, appLegal, type AppEntry } from "./content";
import { LANGS, ui, getInitialLang, detectLangByIp, saveLang, isLang, type Lang } from "./i18n";
import { mountHero } from "./hero";
import { mountHolding } from "./holding";
import { paintBand, paintDome } from "./contact-dither";

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

const footerApps = [
  { name: "NotiaNote", href: "https://notianote.fr" },
  { name: "Left to Live", href: "https://apps.apple.com/fr/app/left-to-live/id6793693539" },
  { name: "Bitixe", href: "https://bitixe.com" },
  { name: "Fuel Tracker", href: "https://fueltracker.fr" },
  { name: "ProbaGoal", href: "https://probagoal.com" },
];

const appById = (id: string) => apps.find((a) => a.id === id);
const logoOf = (id: string) => appById(id)?.logo ?? (entities as Record<string, { logo?: string }>)[id]?.logo;
const monogramOf = (id: string) => appById(id)?.monogram;
const nameOf = (id: string) => appById(id)?.short ?? appById(id)?.name ?? (entities as Record<string, { name: string }>)[id].name;

/** Un nœud du schéma et, à sa droite, la colonne de ses enfants (récursif). */
const treeItem = (id: string, depth: number, lang: Lang): string => {
  const kids = childrenOf(id);
  const app = appById(id);
  const logo = logoOf(id);
  const mono = monogramOf(id);
  const ent = (entities as Record<string, (typeof entities)["holding"]>)[id];
  const entStatus = (id === "ou" || id === "ndf") && ent ? `<span class="node-kind">${esc(ent.kind[lang])}</span>` : "";
  const mark = logo
    ? `<img src="${logo}" alt="" loading="lazy">`
    : mono
      ? `<span class="node-ph" aria-hidden="true">${esc(mono)}</span>`
      : "";
  const text = app?.inDevelopment
    ? `<span class="node-meta"><span class="node-name">${esc(nameOf(id))}</span><span class="node-tag">${esc(ui[lang].inDevelopment)}</span></span>`
    : `<span class="node-name">${esc(nameOf(id))}</span>`;
  const label = depth === 0
    ? `<span class="node-name">${esc(nameOf(id))}</span>`
    : `${mark}${text}${entStatus}`;
  const cls = depth === 0
    ? "node--root"
    : depth === 1
      ? "node--mid"
      : "node--app" + (kids.length ? " node--group" : "") + (app?.inDevelopment ? " node--dev" : "");
  return `<div class="item d${depth}"><div class="slot"><button class="node ${cls}" type="button" data-node="${id}">${label}</button></div>${
    kids.length ? `<div class="kids">${kids.map((k) => treeItem(k, depth + 1, lang)).join("")}</div>` : ""}</div>`;
};

const hostOf = (href: string) => new URL(href).hostname.replace(/^www\./, "");
const domainCta = (a: AppEntry) => a.ctas.find((c) => !hostOf(c.href).includes("apple.com")) ?? a.ctas[0];
const ext = `target="_blank" rel="noopener"`;

const pfRow = (a: AppEntry, sub: boolean, lang: Lang) => {
  const d = domainCta(a);
  const logoHtml = sub
    ? ""
    : a.logo
      ? `<img class="pf-logo" src="${a.logo}" alt="" loading="lazy" decoding="async">`
      : `<span class="pf-logo pf-logo--text" aria-hidden="true">${esc(a.monogram ?? "")}</span>`;
  const heading = d ? `<a href="${d.href}" ${ext}>${esc(a.name)}</a>` : esc(a.name);
  const linksHtml = d
    ? `${hostOf(d.href).includes("apple.com") ? "" : `<a class="pf-domain" href="${d.href}" ${ext}>${esc(hostOf(d.href))}</a>`}
        <p class="pf-ctas">${a.ctas.map((c) => `<a href="${c.href}" ${ext}>${esc(c.label[lang])}<span aria-hidden="true"> ↗</span></a>`).join("")}</p>`
    : a.domainNote
      ? `<span class="pf-domain pf-domain--muted">${esc(a.domainNote)}</span>`
      : "";
  return `<li class="pf-row${sub ? " pf-row--sub" : ""}${a.inDevelopment ? " pf-row--dev" : ""}">
      ${logoHtml}
      <div class="pf-main">
        <h4>${heading}</h4>
        <p class="pf-line">${esc(a.line[lang])}</p>
        <p class="pf-detail">${esc(a.detail[lang])}</p>
      </div>
      <p class="pf-status">${esc(a.status[lang])}</p>
      <div class="pf-links">${linksHtml}</div>
    </li>`;
};

const renderPortfolio = (lang: Lang) => {
  const nn = entities.notianote;
  const nnKids = apps.filter((a) => a.parent === "notianote");
  const nnGroup = `<li class="pf-group">
      <div class="pf-row pf-row--head">
        <img class="pf-logo" src="${nn.logo}" alt="" loading="lazy" decoding="async">
        <div class="pf-main">
          <h4>${esc(nn.name)}</h4>
          <p class="pf-line">${esc(nn.facts[lang][0])}</p>
        </div>
      </div>
      <ul class="pf-sub">${nnKids.map((a) => pfRow(a, true, lang)).join("")}</ul>
    </li>`;

  const pfEntity = (id: "sas" | "ou" | "ndf") => {
    const e = entities[id];
    const items = id === "sas"
      ? nnGroup + apps.filter((a) => a.parent === "sas").map((a) => pfRow(a, false, lang)).join("")
      : apps.filter((a) => a.parent === id).map((a) => pfRow(a, false, lang)).join("");
    return `<div class="pf-entity">
      <header class="pf-entity-head">
        <h3>${esc(e.name)}</h3>
        ${id === "sas" ? "" : `<p>${esc(e.kind[lang])}</p>`}${e.note ? `<p>${esc(e.note[lang])}</p>` : ""}
      </header>
      <ul class="pf-list">${items}</ul>
    </div>`;
  };

  return pfEntity("sas") + pfEntity("ou") + pfEntity("ndf");
};

const renderFooterCols = (lang: Lang) => {
  const t = ui[lang];
  return `
    <div><p>Shai Company</p>${siteLegal.map((l) => `<a href="${l.href}">${esc(t[l.key])}</a>`).join("")}</div>
    <div><p>${esc(t.footerApps)}</p>${footerApps.map((a) => `<a href="${a.href}" target="_blank" rel="noopener">${esc(a.name)}</a>`).join("")}</div>
    <div class="footer-legal"><p>${esc(t.footerAppLegal)}</p>${appLegal.map((g) => `<div class="legal-row"><span>${esc(g.name)}</span><span>${g.links.map((l) => `<a href="${l.href}">${esc(t[l.key])}</a>`).join("")}</span></div>`).join("")}</div>
  `;
};

const langSwitchHtml = (cls: string) =>
  `<div class="lang-switch ${cls}" role="group" data-lang-group>${LANGS.map((code, i) =>
    `${i > 0 ? `<span class="lang-sep" aria-hidden="true">·</span>` : ""}<button type="button" data-set-lang="${code}">${code.toUpperCase()}</button>`
  ).join("")}</div>`;

const init = getInitialLang();
let currentLang: Lang = init.lang;
let manualOverride = false;

const root = document.querySelector<HTMLElement>("#app")!;
root.innerHTML = `
<a class="skip" href="#contenu" data-t="skip"></a>
<a class="brand" href="#top" data-brand>
  <img src="/brand/mark-64.png" alt="" width="28" height="28"><span>Shai Company</span>
</a>
${langSwitchHtml("lang-top")}

<main id="contenu">
  <section class="hero" id="top">
    <canvas class="hero-canvas" aria-hidden="true"></canvas>
    <div class="hero-fallback" aria-hidden="true"></div>
    <div class="hero-text">
      <h1>Shai Company</h1>
      <p class="lede" data-t="heroLede"></p>
      <div class="actions">
        <a class="btn" href="#apps" data-t="heroBtnApps"></a>
        <a class="link" href="#structure" data-t="heroLinkStructure"></a>
      </div>
    </div>
  </section>

  <section class="structure" id="structure" aria-labelledby="structure-title">
    <div class="section-head">
      <p class="eyebrow" data-t="orgEyebrow"></p>
      <h2 id="structure-title" data-t="orgTitle"></h2>
      <p class="section-sub" data-t="orgSub"></p>
    </div>
    <div class="tree" data-tree>
      <svg class="tree-lines" aria-hidden="true"></svg>
      <div class="tree-body" data-tree-body></div>
      <aside class="tree-panel" aria-live="polite" data-panel></aside>
    </div>
  </section>

  <section class="apps" id="apps" aria-labelledby="apps-title">
    <div class="section-head">
      <p class="eyebrow" data-t="pfEyebrow"></p>
      <h2 id="apps-title" data-t="pfTitle"></h2>
    </div>
    <div class="portfolio" data-portfolio></div>
  </section>

  <section class="contact" id="contact" aria-labelledby="contact-title">
    <canvas class="contact-dome" aria-hidden="true"></canvas>
    <div class="contact-inner">
      <p class="eyebrow" data-t="contactEyebrow"></p>
      <h2 id="contact-title" data-t="contactTitle"></h2>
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
      <p class="footer-tag" data-t="footerTag"></p>
      <address class="footer-addr">8 bis Rue Abel<br>75012 Paris</address>
      <a class="footer-mail" href="mailto:${contactEmail}">${contactEmail}</a>
      ${langSwitchHtml("lang-footer")}
    </div>
    <nav class="footer-cols" data-footer-cols></nav>
  </div>
  <canvas class="footer-band" aria-hidden="true"></canvas>
</footer>
`;

const treeEl = root.querySelector<HTMLElement>("[data-tree]")!;
const treeBodyEl = root.querySelector<HTMLElement>("[data-tree-body]")!;
const portfolioEl = root.querySelector<HTMLElement>("[data-portfolio]")!;
const footerColsEl = root.querySelector<HTMLElement>("[data-footer-cols]")!;
const brandEl = root.querySelector<HTMLElement>("[data-brand]")!;
const langTopEl = root.querySelector<HTMLElement>(".lang-top")!;

let holdingCtrl: ReturnType<typeof mountHolding> | null = null;

function applyLang(lang: Lang) {
  currentLang = lang;
  const t = ui[lang];
  document.documentElement.lang = lang;
  document.title = t.pageTitle;
  brandEl.setAttribute("aria-label", t.brandAria);
  footerColsEl.setAttribute("aria-label", t.footerNavAria);
  root.querySelectorAll<HTMLElement>("[data-lang-group]").forEach((g) => g.setAttribute("aria-label", t.langAria));
  root.querySelectorAll<HTMLElement>("[data-t]").forEach((el) => {
    const key = el.dataset.t as keyof typeof t;
    el.textContent = t[key];
  });
  treeBodyEl.innerHTML = treeItem("holding", 0, lang);
  portfolioEl.innerHTML = renderPortfolio(lang);
  footerColsEl.innerHTML = renderFooterCols(lang);
  root.querySelectorAll<HTMLButtonElement>("[data-set-lang]").forEach((btn) => {
    const active = btn.dataset.setLang === lang;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", String(active));
  });
  if (holdingCtrl) holdingCtrl.refresh(lang);
}

applyLang(currentLang);
holdingCtrl = mountHolding(treeEl, currentLang);

root.addEventListener("click", (e) => {
  const btn = (e.target as HTMLElement).closest<HTMLButtonElement>("[data-set-lang]");
  const next = btn?.dataset.setLang;
  if (isLang(next)) {
    manualOverride = true;
    saveLang(next);
    applyLang(next);
  }
});

if (!init.explicit) {
  detectLangByIp(2000).then((detected) => {
    if (detected && detected !== currentLang && !manualOverride) {
      applyLang(detected);
    }
  });
}

const heroCanvas = root.querySelector<HTMLCanvasElement>(".hero-canvas")!;
let hero = null;
try { hero = mountHero(heroCanvas, "/brand/shai-s-core.png", "/brand/shai-s-body.png"); } catch (e) { console.warn(e); }
if (!hero) root.querySelector(".hero")!.classList.add("is-static");

paintBand(root.querySelector<HTMLCanvasElement>(".footer-band")!);
paintDome(root.querySelector<HTMLCanvasElement>(".contact-dome")!);

// Entrées au défilement
const io = new IntersectionObserver((entries) => {
  for (const e of entries) if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
}, { threshold: 0.2 });
root.querySelectorAll(".section-head, .tree, .portfolio, .contact-inner").forEach((el) => io.observe(el));

// Le nom en haut et le sélecteur de langue disparaissent dès qu'on descend
const onScroll = () => {
  const hide = scrollY > 40;
  brandEl.classList.toggle("is-hidden", hide);
  langTopEl.classList.toggle("is-hidden", hide);
};
addEventListener("scroll", onScroll, { passive: true });
onScroll();
