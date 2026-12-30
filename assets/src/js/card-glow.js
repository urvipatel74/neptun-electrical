/**
 * Mouse-tracking radial glow inside interactive cards.
 * Updates CSS custom properties `--mx` and `--my` relative to each card.
 */
export function initCardGlow() {
  const cards = document.querySelectorAll("[data-glow-card]");
  if (!cards.length) return;

  const prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer =
    window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  if (prefersReduced || !finePointer) return;

  cards.forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      const rect = card.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      card.style.setProperty("--mx", `${x}px`);
      card.style.setProperty("--my", `${y}px`);
    });
  });
}
