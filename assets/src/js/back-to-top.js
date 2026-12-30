/**
 * Back-to-top floating back-to-top button.
 */
export function initBackToTop(lenis) {
  const buttons = document.querySelectorAll("[data-back-to-top]");
  if (!buttons.length) return;

  const updateVisibility = () => {
    const show = window.scrollY > 360;
    buttons.forEach((btn) => {
      if (btn.hasAttribute("data-always-visible")) return;
      btn.classList.toggle("is-visible", show);
    });
  };

  window.addEventListener("scroll", updateVisibility, { passive: true });
  updateVisibility();

  buttons.forEach((btn) => {
    btn.addEventListener("click", (event) => {
      event.preventDefault();
      if (lenis && typeof lenis.scrollTo === "function") {
        lenis.scrollTo(0, { duration: 1.0 });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });
  });
}
