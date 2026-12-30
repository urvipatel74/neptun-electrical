/**
 * Reliable per-element IntersectionObserver fade-up reveals + lazy-image decode fade.
 * Observing every [data-reveal-item] individually ensures tall grids (services.html,
 * projects.html) animate row-by-row right as you scroll to them, never off-screen.
 * Also preserves Tailwind image opacity classes and never gets stuck at opacity: 0.
 */
export function initScrollReveal() {
  const prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Smooth fade-in for lazy-loaded images once decoded (preserves Tailwind opacity classes)
  if (!prefersReduced) {
    document.querySelectorAll('img[loading="lazy"]').forEach((img) => {
      if (img.complete && img.naturalWidth > 0) return;
      img.style.opacity = "0";
      img.style.transition = "opacity 0.45s ease";
      const onReady = () => {
        img.style.opacity = "";
        img.style.transition = "";
        if (window.ScrollTrigger && typeof window.ScrollTrigger.refresh === "function") {
          window.ScrollTrigger.refresh();
        }
      };
      img.addEventListener("load", onReady, { once: true });
      img.addEventListener("error", onReady, { once: true });
    });
  }

  if (prefersReduced || typeof IntersectionObserver !== "function") {
    return;
  }

  const animateIn = (el, delayMs = 0) => {
    if (el.dataset.revealDone === "true") return;
    el.dataset.revealDone = "true";
    el.classList.remove("reveal-wait");

    if (typeof el.animate !== "function") return;

    const anim = el.animate(
      [
        { opacity: 0, transform: "translateY(28px) scale(0.985)" },
        { opacity: 1, transform: "none" },
      ],
      {
        duration: 700,
        delay: delayMs,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
        fill: "backwards",
      }
    );
    anim.finished
      .then(() => {
        anim.cancel();
      })
      .catch(() => {});
  };

  // Single section containers — wait until cleanly inside lower viewport
  const singleIO = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const scrolledPast = entry.boundingClientRect.top < 0;
        if (!entry.isIntersecting && !scrolledPast) return;
        singleIO.unobserve(entry.target);
        const delaySec = parseFloat(entry.target.getAttribute("data-reveal-delay") || "0");
        animateIn(entry.target, scrolledPast ? 0 : Math.round(delaySec * 1000));
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
  );

  document.querySelectorAll("[data-reveal]").forEach((el) => {
    el.classList.add("reveal-wait");
    singleIO.observe(el);
  });

  // Per-card lazy observer: cards below the fold stay hidden until you scroll to their row
  const itemIO = new IntersectionObserver(
    (entries) => {
      let batchIdx = 0;
      entries.forEach((entry) => {
        const el = entry.target;
        const scrolledPast = entry.boundingClientRect.top < 0;
        if (!entry.isIntersecting && !scrolledPast) return;
        itemIO.unobserve(el);
        const delayMs = scrolledPast ? 0 : Math.min(batchIdx, 3) * 90;
        batchIdx += 1;
        animateIn(el, delayMs);
      });
    },
    { threshold: 0.14, rootMargin: "0px 0px -8% 0px" }
  );

  document.querySelectorAll("[data-reveal-item]").forEach((item) => {
    item.classList.add("reveal-wait");
    itemIO.observe(item);
  });

  // Expose lightly for filter changes (projects.html)
  window.neptunRevealElement = animateIn;
}
