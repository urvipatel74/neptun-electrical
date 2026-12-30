/**
 * Scrollspy table-of-contents navigation & reading progress bar.
 * Activates the section currently in view and smooth-scrolls below the sticky header.
 */
export function initScrollSpy(lenis = null) {
  const nav = document.querySelector("[data-scrollspy-nav]");
  if (!nav) return;

  const links = Array.from(nav.querySelectorAll('a[href^="#"]'));
  if (!links.length) return;

  const sections = links
    .map((link) => {
      const id = (link.getAttribute("href") || "").slice(1);
      const target = id ? document.getElementById(id) : null;
      return target ? { id, link, target } : null;
    })
    .filter(Boolean);

  if (!sections.length) return;

  const headerOffset = 132;

  const setActive = (activeId) => {
    sections.forEach(({ id, link }) => {
      const isActive = id === activeId;
      link.classList.toggle("is-active", isActive);
      if (isActive) {
        link.setAttribute("aria-current", "true");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  };

  let ticking = false;
  const update = () => {
    ticking = false;
    const scrollY = window.scrollY || window.pageYOffset;
    const nearBottom =
      window.innerHeight + scrollY >= document.documentElement.scrollHeight - 24;

    let current = sections[0].id;
    if (nearBottom) {
      current = sections[sections.length - 1].id;
    } else {
      for (let i = 0; i < sections.length; i += 1) {
        const rect = sections[i].target.getBoundingClientRect();
        if (rect.top <= headerOffset) {
          current = sections[i].id;
        }
      }
    }
    setActive(current);
  };

  const requestUpdate = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  };

  links.forEach((link) => {
    link.addEventListener("click", (event) => {
      const id = (link.getAttribute("href") || "").slice(1);
      const target = id ? document.getElementById(id) : null;
      if (!target) return;
      event.preventDefault();
      setActive(id);
      if (lenis && typeof lenis.scrollTo === "function") {
        lenis.scrollTo(target, { offset: -108, duration: 0.75 });
      } else {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      if (history.replaceState) {
        history.replaceState(null, "", `#${id}`);
      }
    });
  });

  window.addEventListener("scroll", requestUpdate, { passive: true });
  window.addEventListener("resize", requestUpdate, { passive: true });
  update();
}
