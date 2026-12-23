/**
 * Rangée horizontale des apps, sans épinglage : le défilement de la page n'est
 * jamais bloqué. On la fait avancer au doigt, à la souris (glisser), au
 * pavé tactile, au clavier ou avec les flèches.
 * L'app la plus proche du centre de la rangée, ou survolée, passe en couleur.
 */
export function mountShowcase(section: HTMLElement) {
  const track = section.querySelector<HTMLElement>("[data-track]")!;
  const bar = section.querySelector<HTMLElement>("[data-progress]")!;
  const prev = section.querySelector<HTMLButtonElement>("[data-prev]")!;
  const next = section.querySelector<HTMLButtonElement>("[data-next]")!;
  const cards = [...track.querySelectorAll<HTMLElement>(".app")];
  let hovered: HTMLElement | null = null;
  let active: HTMLElement | null = null;

  const setActive = (el: HTMLElement | null) => {
    if (el === active) return;
    active?.dispatchEvent(new Event("app:inactive"));
    active?.classList.remove("is-active");
    active = el;
    active?.classList.add("is-active");
    active?.dispatchEvent(new Event("app:active"));
  };

  function update() {
    const max = track.scrollWidth - track.clientWidth;
    bar.style.transform = `scaleX(${max > 0 ? Math.max(0.04, track.scrollLeft / max) : 1})`;
    prev.disabled = track.scrollLeft < 4;
    next.disabled = track.scrollLeft > max - 4;
    const tr = track.getBoundingClientRect();
    const mid = tr.left + tr.width / 2;
    let best: HTMLElement | null = null, bd = Infinity;
    for (const c of cards) {
      const r = c.getBoundingClientRect();
      const d = Math.abs(r.left + r.width / 2 - mid);
      if (d < bd) { bd = d; best = c; }
    }
    const vis = tr.top < innerHeight * 0.75 && tr.bottom > innerHeight * 0.25;
    setActive(hovered ?? (vis ? best : null));
  }

  const step = () => (cards[0]?.getBoundingClientRect().width ?? 320);
  const go = (dir: number) => track.scrollBy({ left: dir * step(), behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  prev.addEventListener("click", () => go(-1));
  next.addEventListener("click", () => go(1));

  cards.forEach((c) => {
    c.addEventListener("pointerenter", () => { hovered = c; update(); });
    c.addEventListener("pointerleave", () => { hovered = null; update(); });
    c.addEventListener("focusin", () => { hovered = c; update(); });
    c.addEventListener("focusout", () => { hovered = null; update(); });
  });

  // Glisser à la souris
  let drag: { x: number; left: number; moved: boolean } | null = null;
  track.addEventListener("pointerdown", (e) => {
    if (e.pointerType !== "mouse" || e.button !== 0 || (e.target as HTMLElement).closest("a,button")) return;
    drag = { x: e.clientX, left: track.scrollLeft, moved: false };
  });
  addEventListener("pointermove", (e) => {
    if (!drag) return;
    const dx = e.clientX - drag.x;
    if (!drag.moved && Math.abs(dx) > 4) { drag.moved = true; track.classList.add("is-dragging"); }
    if (drag.moved) track.scrollLeft = drag.left - dx;
  });
  const end = () => {
    if (!drag) return;
    track.classList.remove("is-dragging");
    drag = null;
  };
  addEventListener("pointerup", end);
  addEventListener("pointercancel", end);

  track.addEventListener("scroll", update, { passive: true });
  addEventListener("scroll", update, { passive: true });
  addEventListener("resize", update);
  update();
}
