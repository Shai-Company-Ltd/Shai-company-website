/**
 * Vitrine horizontale des apps. Sur grand écran, la section reste épinglée et
 * le défilement vertical fait glisser la rangée ; on peut aussi la tirer.
 * Sur mobile, défilement horizontal natif avec aimantation.
 */
export function mountShowcase(section: HTMLElement) {
  const pin = section.querySelector<HTMLElement>("[data-pin]")!;
  const track = section.querySelector<HTMLElement>("[data-track]")!;
  const bar = section.querySelector<HTMLElement>("[data-progress]")!;
  const cards = [...track.querySelectorAll<HTMLElement>(".app")];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const wideQ = matchMedia("(min-width: 900px)");
  let pinned = false;
  let maxX = 0;
  let x = 0, tx = 0;
  let raf = 0;
  let active: HTMLElement | null = null;

  const setActive = (el: HTMLElement | null) => {
    if (el === active) return;
    active?.dispatchEvent(new Event("app:inactive"));
    active?.classList.remove("is-active");
    active = el;
    active?.classList.add("is-active");
    active?.dispatchEvent(new Event("app:active"));
  };

  function measure() {
    pinned = wideQ.matches && !reduce.matches;
    section.classList.toggle("is-pinned", pinned);
    track.style.transform = "";
    if (pinned) {
      maxX = Math.max(0, track.scrollWidth - innerWidth);
      section.style.height = `${innerHeight + maxX}px`;
    } else {
      section.style.height = "";
    }
    update();
  }

  function centerCard() {
    const mid = innerWidth / 2;
    let best: HTMLElement | null = null, bd = Infinity;
    for (const c of cards) {
      const r = c.getBoundingClientRect();
      const d = Math.abs(r.left + r.width / 2 - mid);
      if (d < bd) { bd = d; best = c; }
    }
    const sr = section.getBoundingClientRect();
    setActive(sr.top < innerHeight * 0.6 && sr.bottom > innerHeight * 0.4 ? best : null);
  }

  function update() {
    if (pinned) {
      const top = section.getBoundingClientRect().top;
      tx = Math.min(maxX, Math.max(0, -top));
      bar.style.transform = `scaleX(${maxX ? tx / maxX : 0})`;
      if (!raf) raf = requestAnimationFrame(loop);
    } else {
      const m = track.scrollWidth - track.clientWidth;
      bar.style.transform = `scaleX(${m > 0 ? track.scrollLeft / m : 0})`;
      centerCard();
    }
  }

  function loop() {
    x += (tx - x) * 0.14;
    if (Math.abs(tx - x) < 0.3) x = tx;
    track.style.transform = `translate3d(${-x}px,0,0)`;
    centerCard();
    raf = x !== tx ? requestAnimationFrame(loop) : 0;
  }

  // Tirer la rangée à la souris : déplace le défilement de la page
  let drag: { x: number; y: number } | null = null;
  track.addEventListener("pointerdown", (e) => {
    if (!pinned || e.pointerType !== "mouse" || (e.target as HTMLElement).closest("a")) return;
    drag = { x: e.clientX, y: scrollY };
    track.setPointerCapture(e.pointerId);
    track.classList.add("is-dragging");
  });
  track.addEventListener("pointermove", (e) => {
    if (!drag) return;
    scrollTo({ top: drag.y - (e.clientX - drag.x) * 1.4, behavior: "instant" as ScrollBehavior });
  });
  const end = () => { drag = null; track.classList.remove("is-dragging"); };
  track.addEventListener("pointerup", end);
  track.addEventListener("pointercancel", end);

  addEventListener("scroll", update, { passive: true });
  track.addEventListener("scroll", update, { passive: true });
  addEventListener("resize", measure);
  wideQ.addEventListener("change", measure);
  reduce.addEventListener("change", measure);
  void pin;
  measure();
}
