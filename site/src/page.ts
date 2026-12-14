import { appLegal, apps, contactEmail, siteLegal, type AppEntry } from "./content";
import { mountHero, type HeroHandle } from "./hero";
import logoUrl from "../../maintenance/images/logo.png";
import { paintLogo } from "./logo";
import { paintPlate, type Pointer, type Screen } from "./plates";

const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function mountPage(root: HTMLElement): void {
  root.innerHTML = markup();
  const cleanups: Array<() => void> = [];

  bindMenu(root);
  bindFlash(root);
  bindNavSpy(root);
  const hero = bindHero(root, cleanups);
  const plates = bindPlates(root);
  bindLogo(root);
  cleanups.push(plates.disconnect, () => hero?.dispose());

  window.addEventListener("beforeunload", () => {
    for (const fn of cleanups) fn();
  });
}

function markup(): string {
  const first = apps[0]!;
  return `
    <a class="skip" href="#contenu">Aller au contenu</a>
    <header class="nav">
      <a class="brand" href="#accueil">
        <canvas class="brand-mark" id="nav-logo" width="72" height="44" aria-hidden="true"></canvas>
        <span>Shai Company</span>
      </a>
      <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="sommaire">Sommaire</button>
      <nav id="sommaire" class="nav-links" aria-label="Sections">
        <a href="#apps">Les apps</a>
        <a href="#propos">À propos</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>
    <main id="contenu">
      <section class="hero" id="accueil" aria-label="Introduction">
        <canvas class="hero-canvas" id="hero-canvas" aria-hidden="true"></canvas>
        <p class="edge-label">Trame ordonnée · Bayer 8×8</p>
        <div class="hero-inner wrap">
          <div class="hero-grid">
            <div class="slab hero-copy">
              <p class="kicker"><i class="swatch" aria-hidden="true"></i>01 — Atelier</p>
              <h1>Shai<br />Company</h1>
              <p class="lede">Shaï construit des applications&nbsp;: développement, cybersécurité, intelligence artificielle et analyse de marché.</p>
              <dl class="specs">
                <div><dt>Auteur</dt><dd>Shaï, développeur lycéen</dd></div>
                <div><dt>Encres</dt><dd>Papier, noire, directe</dd></div>
                <div><dt>Pointeur</dt><dd id="motion-note">${reduced ? "Trame fixe" : "Éclaire le champ"}</dd></div>
              </dl>
              <a class="btn" href="#apps">Voir les applications</a>
            </div>
            <figure class="slab logo-slab">
              <canvas class="plate logo-plate" id="hero-logo" aria-hidden="true"></canvas>
              <figcaption>Logo S, diffusion d’erreur. Marque de Shai Company.</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section class="section" id="apps">
        <div class="wrap">
          <header class="section-head">
            <div>
              <p class="kicker"><i class="swatch" aria-hidden="true"></i>02 — Planches</p>
              <h2>Les apps</h2>
            </div>
            <div class="switch-block">
              <p id="switch-label">Trame des planches</p>
              <div class="switch" role="radiogroup" aria-labelledby="switch-label">
                <button type="button" role="radio" aria-checked="true" data-screen="bayer">Bayer</button>
                <button type="button" role="radio" aria-checked="false" data-screen="halftone">Simili</button>
                <button type="button" role="radio" aria-checked="false" data-screen="lines">Traits</button>
              </div>
            </div>
          </header>
          <p class="intro">Sept applications. Choisissez une planche pour l’ouvrir. Le motif est une trame graphique, pas une capture d’écran.</p>
          <p class="hint">Flèches pour parcourir la grille.</p>
          <div class="app-grid" role="listbox" aria-label="Applications" aria-controls="detail">
            ${apps
              .map(
                (app) => `
              <button class="card" type="button" role="option" id="app-${app.id}" data-app="${app.id}" aria-selected="${app.id === first.id ? "true" : "false"}" tabindex="${app.id === first.id ? "0" : "-1"}">
                <span class="card-plate"><canvas class="plate" data-plate="${app.id}" aria-hidden="true"></canvas></span>
                <span class="card-body">
                  <span class="card-index">${app.index}</span>
                  <span class="card-name">${esc(app.name)}</span>
                  <span class="card-host">${esc(app.hrefLabel ?? "Shai Company")}</span>
                </span>
              </button>`,
              )
              .join("")}
          </div>
          <article class="stage" id="detail" aria-live="polite">
            <div class="stage-plate"><canvas class="plate" id="detail-plate" aria-hidden="true"></canvas></div>
            <div class="stage-copy" id="detail-copy">${detailHtml(first)}</div>
          </article>
        </div>
      </section>

      <section class="section" id="propos">
        <div class="wrap">
          <header class="section-head">
            <div>
              <p class="kicker"><i class="swatch" aria-hidden="true"></i>03 — Atelier</p>
              <h2>À propos</h2>
            </div>
          </header>
          <div class="about-grid">
            <figure class="slab about-logo">
              <canvas class="plate logo-plate" id="about-logo" aria-label="Logo de Shai Company, rendu en trame" role="img"></canvas>
              <figcaption>Même logo que la marque actuelle, imprimé en deux encres par diffusion d’erreur.</figcaption>
            </figure>
            <div class="about-copy">
              <p>Shai Company est l’atelier de Shaï, développeur lycéen en France. Le travail consiste à concevoir et à publier des applications, sur quatre terrains&nbsp;: le développement, la cybersécurité, l’intelligence artificielle et l’analyse de marché.</p>
              <ol class="values">
                <li>
                  <span class="value-index">01</span>
                  <div>
                    <h3>Publier</h3>
                    <p>Mettre des applications à disposition, et donner leur adresse quand elle est connue.</p>
                  </div>
                </li>
                <li>
                  <span class="value-index">02</span>
                  <div>
                    <h3>Plusieurs métiers</h3>
                    <p>Développement, cybersécurité, intelligence artificielle et analyse de marché, dans le même atelier.</p>
                  </div>
                </li>
                <li>
                  <span class="value-index">03</span>
                  <div>
                    <h3>Un auteur</h3>
                    <p>L’atelier est tenu par Shaï. Le site dit ce qui est connu, et laisse le reste en blanc.</p>
                  </div>
                </li>
              </ol>
            </div>
          </div>
        </div>
      </section>

      <section class="contact" id="contact">
        <div class="wrap">
          <p class="kicker kicker-light"><i class="swatch swatch-light" aria-hidden="true"></i>04 — Courrier</p>
          <h2>Contact</h2>
          <div class="contact-plate"><canvas class="plate" id="contact-plate" aria-hidden="true"></canvas></div>
          <p class="contact-lead">Pour joindre Shai Company.</p>
          <a class="email" href="mailto:${contactEmail}">${contactEmail}</a>
          <p class="contact-note">Le lien ouvre votre logiciel de courrier. Ce site n’envoie pas de formulaire.</p>
        </div>
      </section>
    </main>
    <footer class="footer">
      <div class="wrap footer-grid">
        <div>
          <p class="footer-name">Shai Company</p>
          <p class="muted">Shaï, développeur lycéen.</p>
          <ul class="ink-key" aria-label="Encres">
            <li><i class="chip chip-paper"></i> Papier</li>
            <li><i class="chip chip-ink"></i> Noire</li>
            <li><i class="chip chip-spot"></i> Directe</li>
          </ul>
        </div>
        <div>
          <h2>Site</h2>
          <ul class="legal-list">
            ${siteLegal
              .map(
                (link) =>
                  `<li><a href="${link.href}"${link.href === "/cgu" ? ' title="Conditions générales d’utilisation"' : ""}>${esc(link.label)}</a></li>`,
              )
              .join("")}
          </ul>
        </div>
        <div>
          <h2>Applications</h2>
          <ul class="legal-list">
            ${appLegal
              .map(
                (group) =>
                  `<li><span>${esc(group.name)}</span> ${group.links
                    .map((link) => `<a href="${link.href}">${esc(link.label)}</a>`)
                    .join(" ")}</li>`,
              )
              .join("")}
          </ul>
        </div>
      </div>
    </footer>
  `;
}

function detailHtml(app: AppEntry): string {
  const link = app.href
    ? `<a class="btn" href="${esc(app.href)}" target="_blank" rel="noopener noreferrer">Ouvrir ${esc(app.hrefLabel ?? app.name)}</a>`
    : `<p class="muted">Pas d’adresse publique indiquée.</p>`;
  return `
    <p class="kicker"><span class="card-index">${app.index}</span> ${esc(app.name)}</p>
    <h3>${esc(app.name)}</h3>
    <p>${esc(app.summary)}</p>
    <p class="muted">Motif graphique tramé, pas une capture d’écran.</p>
    ${link}
  `;
}

function bindMenu(root: HTMLElement): void {
  const toggle = root.querySelector<HTMLButtonElement>(".nav-toggle");
  const nav = root.querySelector<HTMLElement>("#sommaire");
  if (!toggle || !nav) return;
  const close = () => {
    toggle.setAttribute("aria-expanded", "false");
    toggle.textContent = "Sommaire";
    nav.classList.remove("is-open");
  };
  toggle.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") !== "true";
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.textContent = open ? "Fermer" : "Sommaire";
    nav.classList.toggle("is-open", open);
  });
  nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", close));
  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape") close();
  });
}

function bindFlash(root: HTMLElement): void {
  if (reduced) return;
  root.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", () => {
      document.body.classList.add("is-refreshing");
      window.setTimeout(() => document.body.classList.remove("is-refreshing"), 200);
    });
  });
}

function bindNavSpy(root: HTMLElement): void {
  const links = [...root.querySelectorAll<HTMLAnchorElement>(".nav-links a")];
  const sections = links
    .map((link) => document.querySelector<HTMLElement>(link.getAttribute("href") ?? ""))
    .filter((node): node is HTMLElement => Boolean(node));
  if (sections.length === 0) return;
  const spy = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!visible) return;
      for (const link of links) {
        const on = link.getAttribute("href") === `#${visible.target.id}`;
        if (on) link.setAttribute("aria-current", "true");
        else link.removeAttribute("aria-current");
      }
    },
    { rootMargin: "-40% 0px -45% 0px", threshold: [0.1, 0.4] },
  );
  sections.forEach((section) => spy.observe(section));
}

function bindHero(root: HTMLElement, cleanups: Array<() => void>): HeroHandle | null {
  const canvas = root.querySelector<HTMLCanvasElement>("#hero-canvas");
  const section = root.querySelector<HTMLElement>(".hero");
  if (!canvas || !section) return null;
  const hero = mountHero(canvas, reduced);
  if (!hero) {
    section.classList.add("hero-fallback");
    return null;
  }
  const applyScroll = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    hero.setScroll(max > 0 ? window.scrollY / max : 0);
  };
  let seen = true;
  const onMove = (event: PointerEvent) => {
    const rect = canvas.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) {
      return;
    }
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    hero.setPointer(Math.min(1, Math.max(0, x)), Math.min(1, Math.max(0, y)));
  };
  window.addEventListener("pointermove", onMove, { passive: true });
  window.addEventListener("scroll", applyScroll, { passive: true });
  const onResize = () => hero.resize();
  window.addEventListener("resize", onResize);
  const io = new IntersectionObserver(([entry]) => {
    seen = Boolean(entry?.isIntersecting);
    if (seen && !document.hidden) hero.start();
    else hero.stop();
    if (reduced && seen) hero.draw();
  });
  io.observe(section);
  const onVis = () => {
    if (document.hidden || !seen) hero.stop();
    else hero.start();
  };
  document.addEventListener("visibilitychange", onVis);
  applyScroll();
  hero.resize();
  if (!reduced) hero.start();
  else hero.draw();
  cleanups.push(() => {
    window.removeEventListener("pointermove", onMove);
    window.removeEventListener("scroll", applyScroll);
    window.removeEventListener("resize", onResize);
    document.removeEventListener("visibilitychange", onVis);
    io.disconnect();
  });
  return hero;
}

function bindPlates(root: HTMLElement): { disconnect: () => void } {
  let screen: Screen = "bayer";
  const pointers = new Map<string, Pointer | null>();
  let detailPointer: Pointer | null = null;
  let selected = apps[0]!.id;

  const cardCanvas = (id: string) => root.querySelector<HTMLCanvasElement>(`canvas[data-plate="${id}"]`);
  const detailCanvas = root.querySelector<HTMLCanvasElement>("#detail-plate");
  const contactCanvas = root.querySelector<HTMLCanvasElement>("#contact-plate");
  const copy = root.querySelector<HTMLElement>("#detail-copy");
  const grid = root.querySelector<HTMLElement>(".app-grid");

  const paintOne = (id: string) => {
    const canvas = cardCanvas(id);
    const app = apps.find((item) => item.id === id);
    if (!canvas || !app) return;
    paintPlate(canvas, app.shape, screen, pointers.get(id) ?? null);
  };
  const paintDetail = () => {
    const app = apps.find((item) => item.id === selected);
    if (!detailCanvas || !app) return;
    paintPlate(detailCanvas, app.shape, screen, detailPointer, 2);
  };
  const paintContact = () => {
    if (!contactCanvas) return;
    paintPlate(contactCanvas, "radiate", screen, null, 3);
  };
  const paintAll = () => {
    for (const app of apps) paintOne(app.id);
    paintDetail();
    paintContact();
  };

  const select = (id: string, focus: boolean) => {
    selected = id;
    detailPointer = null;
    for (const app of apps) {
      const card = root.querySelector<HTMLButtonElement>(`#app-${app.id}`);
      if (!card) continue;
      const on = app.id === id;
      card.setAttribute("aria-selected", on ? "true" : "false");
      card.tabIndex = on ? 0 : -1;
      if (on && focus) card.focus();
    }
    const app = apps.find((item) => item.id === id);
    if (app && copy) {
      copy.innerHTML = detailHtml(app);
      if (!reduced) {
        copy.classList.remove("is-swapping");
        void copy.offsetWidth;
        copy.classList.add("is-swapping");
      }
    }
    paintDetail();
    if (window.innerWidth < 800) {
      root.querySelector("#detail")?.scrollIntoView({
        behavior: reduced ? "auto" : "smooth",
        block: "start",
      });
    }
  };

  grid?.addEventListener("click", (event) => {
    const card = (event.target as HTMLElement).closest<HTMLButtonElement>("[data-app]");
    if (!card) return;
    select(card.dataset.app ?? selected, false);
  });

  grid?.addEventListener("keydown", (event) => {
    const cols = gridColumns(grid);
    const index = apps.findIndex((app) => app.id === selected);
    let next = index;
    if (event.key === "ArrowRight") next = Math.min(apps.length - 1, index + 1);
    else if (event.key === "ArrowLeft") next = Math.max(0, index - 1);
    else if (event.key === "ArrowDown") next = Math.min(apps.length - 1, index + cols);
    else if (event.key === "ArrowUp") next = Math.max(0, index - cols);
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = apps.length - 1;
    else return;
    event.preventDefault();
    select(apps[next]!.id, true);
  });

  for (const app of apps) {
    const canvas = cardCanvas(app.id);
    const card = canvas?.closest(".card");
    if (!canvas || !card) continue;
    card.addEventListener("pointermove", (event) => {
      if (reduced) return;
      pointers.set(app.id, relativePointer(canvas, event as PointerEvent));
      paintOne(app.id);
    });
    card.addEventListener("pointerleave", () => {
      pointers.set(app.id, null);
      paintOne(app.id);
    });
  }

  detailCanvas?.addEventListener("pointermove", (event) => {
    if (reduced) return;
    detailPointer = relativePointer(detailCanvas, event);
    paintDetail();
  });
  detailCanvas?.addEventListener("pointerleave", () => {
    detailPointer = null;
    paintDetail();
  });

  const radios = [...root.querySelectorAll<HTMLButtonElement>(".switch button")];
  const setScreen = (next: Screen, focusIndex: number) => {
    screen = next;
    radios.forEach((radio, index) => {
      const on = index === focusIndex;
      radio.setAttribute("aria-checked", on ? "true" : "false");
      radio.tabIndex = on ? 0 : -1;
    });
    paintAll();
  };
  radios.forEach((radio, index) => {
    radio.tabIndex = index === 0 ? 0 : -1;
    radio.addEventListener("click", () => setScreen((radio.dataset.screen as Screen) ?? "bayer", index));
    radio.addEventListener("keydown", (event) => {
      let next = index;
      if (event.key === "ArrowRight" || event.key === "ArrowDown") next = (index + 1) % radios.length;
      else if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = (index - 1 + radios.length) % radios.length;
      else return;
      event.preventDefault();
      const target = radios[next]!;
      setScreen((target.dataset.screen as Screen) ?? "bayer", next);
      target.focus();
    });
  });

  const observed: HTMLElement[] = [];
  root.querySelectorAll<HTMLCanvasElement>("canvas.plate").forEach((canvas) => {
    const host = canvas.parentElement;
    if (host) observed.push(host);
  });
  const ro = new ResizeObserver(() => paintAll());
  observed.forEach((node) => ro.observe(node));
  requestAnimationFrame(paintAll);
  return { disconnect: () => ro.disconnect() };
}

function bindLogo(root: HTMLElement): void {
  const targets = [
    root.querySelector<HTMLCanvasElement>("#nav-logo"),
    root.querySelector<HTMLCanvasElement>("#hero-logo"),
    root.querySelector<HTMLCanvasElement>("#about-logo"),
  ].filter((node): node is HTMLCanvasElement => Boolean(node));
  const image = new Image();
  image.decoding = "async";
  const paint = () => {
    for (const canvas of targets) {
      const cell = canvas.id === "nav-logo" ? 1 : 2;
      paintLogo(canvas, image, cell);
    }
  };
  image.onload = () => paint();
  image.src = logoUrl;
  const ro = new ResizeObserver(() => {
    if (image.complete && image.naturalWidth > 0) paint();
  });
  targets.forEach((canvas) => {
    if (canvas.parentElement) ro.observe(canvas.parentElement);
  });
}

function relativePointer(canvas: HTMLCanvasElement, event: PointerEvent): Pointer {
  const rect = canvas.getBoundingClientRect();
  return {
    x: Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width)),
    y: Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height)),
  };
}

function gridColumns(grid: HTMLElement): number {
  return getComputedStyle(grid).gridTemplateColumns.split(" ").filter(Boolean).length || 1;
}

function esc(value: string): string {
  return value.replace(/[&<>"']/g, (char) => {
    switch (char) {
      case "&":
        return "&amp;";
      case "<":
        return "&lt;";
      case ">":
        return "&gt;";
      case '"':
        return "&quot;";
      default:
        return "&#39;";
    }
  });
}
