/**
 * Interactive Industries We Serve Honeycomb Triptych.
 * Syncs left/right sector cards (`[data-sector-card]`) with center SVG hexagons (`[data-hex-cell]`)
 * by matching `data-sector-id`. Zero layout shift, works with mouse, touch and keyboard.
 */
export function initHoneycomb() {
  const wraps = document.querySelectorAll("[data-honeycomb]");
  if (!wraps.length) return;

  wraps.forEach((wrap) => {
    const cells = Array.from(wrap.querySelectorAll("[data-hex-cell]"));
    const cards = Array.from(wrap.querySelectorAll("[data-sector-card]"));
    if (!cells.length && !cards.length) return;

    const activate = (sectorId) => {
      cells.forEach((c) => {
        const active = c.getAttribute("data-sector-id") === sectorId;
        c.classList.toggle("is-active", active);
        c.setAttribute("aria-pressed", String(active));
      });
      cards.forEach((card) => {
        const active = card.getAttribute("data-sector-id") === sectorId;
        card.classList.toggle("is-active", active);
        card.setAttribute("aria-pressed", String(active));
      });
    };

    [...cells, ...cards].forEach((el) => {
      const id = el.getAttribute("data-sector-id");
      if (!id) return;
      ["mouseenter", "focus", "click"].forEach((evt) => {
        el.addEventListener(evt, () => activate(id));
      });
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          activate(id);
        }
      });
    });

    const firstId =
      cards.find((c) => c.classList.contains("is-active"))?.getAttribute("data-sector-id") ||
      cards[0]?.getAttribute("data-sector-id") ||
      cells[0]?.getAttribute("data-sector-id");
    if (firstId) activate(firstId);
  });
}
