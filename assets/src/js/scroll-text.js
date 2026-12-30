/**
 * Scroll-scrubbed word-by-word opacity reveal powered by GSAP ScrollTrigger.
 * Elements remain fully readable at opacity 1 if GSAP is unavailable or reduced motion is on.
 */
export function initScrollTextReveal() {
  const containers = document.querySelectorAll("[data-scroll-reveal-text]");
  if (!containers.length) return;

  const prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefersReduced || !window.gsap || !window.ScrollTrigger) {
    return;
  }

  window.gsap.registerPlugin(window.ScrollTrigger);

  containers.forEach((container) => {
    const paragraphs = container.querySelectorAll("p");
    if (!paragraphs.length) return;

    const words = [];
    paragraphs.forEach((p) => {
      const text = p.textContent ? p.textContent.replace(/\s+/g, " ").trim() : "";
      if (!text) return;
      p.textContent = "";
      text.split(" ").forEach((word, index, arr) => {
        const span = document.createElement("span");
        span.className = "scroll-word";
        span.textContent = word;
        p.appendChild(span);
        words.push(span);
        if (index < arr.length - 1) {
          p.appendChild(document.createTextNode(" "));
        }
      });
    });

    if (!words.length) return;

    const section = container.closest("section") || container;

    window.gsap.fromTo(
      words,
      { opacity: 0.16 },
      {
        opacity: 1,
        ease: "none",
        stagger: 0.06,
        scrollTrigger: {
          trigger: section,
          start: "top 75%",
          end: "bottom 72%",
          scrub: 0.45,
        },
      }
    );
  });
}
