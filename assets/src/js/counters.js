/**
 * Animated counters.
 * Preserves [square bracket] placeholders untouched until real numbers are supplied
 * via `data-target` (e.g. data-target="15" data-suffix="+").
 */
export function initCounters() {
  const counters = document.querySelectorAll("[data-counter]");
  if (!counters.length) return;

  const prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const animate = (el) => {
    const rawTarget = el.getAttribute("data-target");
    if (!rawTarget || isNaN(Number(rawTarget))) {
      // Placeholder text like "[years]" stays untouched
      return;
    }

    const target = Number(rawTarget);
    const suffix = el.getAttribute("data-suffix") || "";
    const prefix = el.getAttribute("data-prefix") || "";

    if (prefersReduced) {
      el.textContent = `${prefix}${target.toLocaleString()}${suffix}`;
      return;
    }

    const duration = 1200;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(target * eased);
      el.textContent = `${prefix}${current.toLocaleString()}${suffix}`;
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };

    requestAnimationFrame(step);
  };

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animate(entry.target);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.35 }
    );
    counters.forEach((el) => observer.observe(el));
  } else {
    counters.forEach(animate);
  }
}
