/**
 * Sticky header scroll elevation toggle.
 */
export function initHeader() {
  const header = document.querySelector("[data-site-header]");
  if (!header) return;

  const update = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  };

  window.addEventListener("scroll", update, { passive: true });
  update();
}
