/**
 * Smooth scrolling via Lenis 1.3.x across all pages, synced cleanly with GSAP ScrollTrigger.
 * Note: requires `html` NOT to have `overflow-x: clip` or `overflow-y: clip` (fixed in tailwind.css).
 */
export function initSmoothScroll() {
  const prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const LenisCtor = window.Lenis || globalThis.Lenis;

  if (prefersReduced || typeof LenisCtor !== "function") {
    return null;
  }

  const lenis = new LenisCtor({
    lerp: 0.08,
    smoothWheel: true,
    wheelMultiplier: 1.0,
    touchMultiplier: 1.25,
    infinite: false,
    autoResize: true,
  });

  lenis.start();

  if (window.gsap && window.ScrollTrigger) {
    window.gsap.registerPlugin(window.ScrollTrigger);
    lenis.on("scroll", window.ScrollTrigger.update);
    window.gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    window.gsap.ticker.lagSmoothing(0);
  } else {
    const raf = (time) => {
      lenis.raf(time);
      requestAnimationFrame(raf);
    };
    requestAnimationFrame(raf);
  }

  // Smooth same-page hash link scrolling
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (event) => {
      const href = anchor.getAttribute("href");
      if (!href || href === "#") return;
      const target = document.querySelector(href);
      if (target) {
        event.preventDefault();
        lenis.scrollTo(target, { offset: -88, duration: 1.05 });
      }
    });
  });

  // Recalculate document height once all images & fonts settle
  window.addEventListener("load", () => {
    lenis.resize();
  });

  window.neptunLenis = lenis;
  return lenis;
}
