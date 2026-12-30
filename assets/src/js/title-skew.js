/**
 * Skew-slide word entrance animation for main section titles, page banners & hero slides.
 * Skips card headings; preserves inline highlight spans, screen-reader text (aria-label),
 * and respects prefers-reduced-motion.
 */
function splitWordsPreserveMarkup(el) {
  if (el.dataset.skewSrc === undefined) {
    el.dataset.skewSrc = el.innerHTML;
  } else {
    el.innerHTML = el.dataset.skewSrc;
  }

  const label = el.textContent ? el.textContent.replace(/\s+/g, " ").trim() : "";
  const words = [];

  const walk = (source, target) => {
    source.childNodes.forEach((node) => {
      if (node.nodeType === Node.TEXT_NODE) {
        const text = node.textContent.replace(/\s+/g, " ");
        text.split(/( )/).forEach((part) => {
          if (!part) return;
          if (part === " ") {
            target.appendChild(document.createTextNode(" "));
            return;
          }
          const outer = document.createElement("span");
          outer.className = "skew-w";
          const inner = document.createElement("span");
          inner.className = "skew-wi";
          inner.textContent = part;
          outer.appendChild(inner);
          target.appendChild(outer);
          words.push(inner);
        });
      } else if (node.nodeName === "BR") {
        target.appendChild(document.createElement("br"));
      } else if (node.nodeType === Node.ELEMENT_NODE) {
        const clone = node.cloneNode(false);
        target.appendChild(clone);
        walk(node, clone);
      }
    });
  };

  const visual = document.createElement("span");
  visual.setAttribute("aria-hidden", "true");
  walk(el, visual);
  el.setAttribute("aria-label", label);
  el.replaceChildren(visual);
  return words;
}

export function playSkewSlide(el, { replay = false } = {}) {
  if (!el) return;
  const prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced) return;

  if (!replay && el.dataset.skewDone === "true") return;
  el.dataset.skewDone = "true";
  el.classList.remove("skew-title-wait");

  if (typeof el.getAnimations === "function") {
    el.getAnimations({ subtree: true }).forEach((a) => a.cancel());
  }

  const runId = String(Date.now() + Math.random());
  el.dataset.skewRunId = runId;

  const words = splitWordsPreserveMarkup(el);
  const highlights = Array.from(el.querySelectorAll(".home-title-hl"));
  highlights.forEach((hl) => {
    hl.classList.add("hl-ready");
    hl.classList.remove("is-drawn");
  });

  if (!words.length || typeof el.animate !== "function") {
    highlights.forEach((hl) => hl.classList.add("is-drawn"));
    return;
  }

  let lastAnim = null;
  words.forEach((wi, idx) => {
    lastAnim = wi.animate(
      [
        { opacity: 0, transform: "translateX(-0.6em) skewX(-16deg)" },
        { opacity: 1, transform: "none" },
      ],
      {
        duration: 640,
        delay: idx * 70,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
        fill: "backwards",
      }
    );
  });

  if (highlights.length) {
    const drawMarkers = () => {
      if (el.dataset.skewRunId !== runId) return;
      requestAnimationFrame(() => {
        if (el.dataset.skewRunId !== runId) return;
        highlights.forEach((hl) => hl.classList.add("is-drawn"));
      });
    };

    if (lastAnim && lastAnim.finished) {
      lastAnim.finished.then(drawMarkers, () => {});
    } else {
      const totalMs = (words.length - 1) * 70 + 640;
      window.setTimeout(drawMarkers, totalMs);
    }
  }
}

export function initTitleSkew() {
  const prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced || typeof IntersectionObserver !== "function") return;

  // Target section main titles (h2 outside cards/hero/legal) and inner page banner <h1> headings.
  // Hero slide headings are triggered directly by hero-slider.js so they replay on every slide switch.
  const candidates = document.querySelectorAll(
    "h2.section-title, main h2, main > section:first-of-type h1"
  );
  const targets = Array.from(new Set(candidates)).filter((el) => {
    if (el.hasAttribute("data-no-skew") || el.closest("[data-no-skew]")) return false;
    if (el.closest(".hero-slider")) return false;
    if (el.closest("article, blockquote")) return false;
    if (/^\d{3}$/.test((el.textContent || "").trim())) return false; // skip "404" numeral
    if (/^\d+\.\s/.test((el.textContent || "").trim())) return false; // skip numbered legal clauses
    return true;
  });

  if (!targets.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        observer.unobserve(entry.target);
        playSkewSlide(entry.target);
      });
    },
    { threshold: 0.2, rootMargin: "0px 0px -4% 0px" }
  );

  targets.forEach((el) => {
    el.classList.add("skew-title-wait");
    el.querySelectorAll(".home-title-hl").forEach((hl) => hl.classList.add("hl-ready"));
    observer.observe(el);
  });
}
