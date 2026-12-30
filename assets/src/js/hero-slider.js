import { playSkewSlide } from "./title-skew.js";

/**
 * Full-width Hero Slider with crossfade, Ken Burns zoom, skew-slide title reveal,
 * glassmorphic service tab bar with live progress, floating next-slide preview,
 * keyboard nav, pause-on-hover and touch swipe.
 */
export function initHeroSlider() {
  const slider = document.querySelector("[data-hero-slider]");
  if (!slider) return;

  const slides = Array.from(slider.querySelectorAll("[data-hero-slide]"));
  const dots = Array.from(slider.querySelectorAll("[data-hero-dot]"));
  const prevBtn = slider.querySelector("[data-hero-prev]");
  const nextBtn = slider.querySelector("[data-hero-next]");
  const counterEl = slider.querySelector("[data-hero-current]");
  const previewCard = slider.querySelector("[data-hero-preview]");
  const previewImg = slider.querySelector("[data-hero-preview-img]");
  const previewLabel = slider.querySelector("[data-hero-preview-label]");
  const previewTitle = slider.querySelector("[data-hero-preview-title]");

  if (slides.length <= 1) return;

  const prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const intervalMs = parseInt(slider.getAttribute("data-autoplay") || "6500", 10);

  let current = 0;
  let timer = null;
  let isPaused = false;

  const pad = (n) => String(n + 1).padStart(2, "0");

  const updatePreview = (activeIdx) => {
    if (!previewCard) return;
    const nextIdx = (activeIdx + 1) % slides.length;
    const nextSlide = slides[nextIdx];
    const src = nextSlide.getAttribute("data-thumb") || nextSlide.querySelector("img")?.src || "";
    const tag = nextSlide.getAttribute("data-tag") || "";
    const title = nextSlide.getAttribute("data-short-title") || "";

    if (previewImg && src) previewImg.src = src;
    if (previewLabel) previewLabel.textContent = tag;
    if (previewTitle) previewTitle.textContent = title;
    previewCard.setAttribute("data-next-index", String(nextIdx));
  };

  const setActive = (nextIndex) => {
    const target = (nextIndex + slides.length) % slides.length;
    current = target;

    slides.forEach((slide, idx) => {
      const active = idx === target;
      slide.classList.toggle("is-active", active);
      slide.setAttribute("aria-hidden", String(!active));
      slide.querySelectorAll("a, button").forEach((el) => {
        el.setAttribute("tabindex", active ? "0" : "-1");
      });

      if (active) {
        const img = slide.querySelector(".hero-slide__img");
        if (img && !prefersReduced) {
          img.style.animation = "none";
          void img.offsetWidth;
          img.style.animation = "";
        }
        const heading = slide.querySelector(".hero-slide__content h1, .hero-slide__content h2");
        if (heading) playSkewSlide(heading, { replay: true });
      }
    });

    dots.forEach((dot, idx) => {
      const active = idx === target;
      dot.classList.toggle("is-active", active);
      dot.setAttribute("aria-selected", String(active));

      const bar = dot.querySelector(".hero-tab__progress, .hero-dot__progress");
      if (bar) {
        bar.style.animation = "none";
        void bar.offsetWidth;
        bar.style.animation =
          active && !isPaused && !prefersReduced
            ? `hero-progress ${intervalMs}ms linear forwards`
            : "none";
      }
    });

    if (counterEl) counterEl.textContent = pad(target);
    updatePreview(target);
  };

  const stopTimer = () => {
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
  };

  const startTimer = () => {
    stopTimer();
    if (prefersReduced || isPaused) return;
    timer = setInterval(() => setActive(current + 1), intervalMs);
  };

  const goTo = (index) => {
    setActive(index);
    startTimer();
  };

  if (prevBtn) prevBtn.addEventListener("click", () => goTo(current - 1));
  if (nextBtn) nextBtn.addEventListener("click", () => goTo(current + 1));

  if (previewCard) {
    previewCard.addEventListener("click", () => {
      const nextIdx = parseInt(previewCard.getAttribute("data-next-index") || "0", 10);
      goTo(nextIdx);
    });
  }

  dots.forEach((dot, idx) => {
    dot.addEventListener("click", () => goTo(idx));
  });

  const pause = () => {
    isPaused = true;
    stopTimer();
    slider.classList.add("is-paused");
  };

  const resume = () => {
    isPaused = false;
    slider.classList.remove("is-paused");
    setActive(current);
    startTimer();
  };

  slider.addEventListener("mouseenter", pause);
  slider.addEventListener("mouseleave", resume);
  slider.addEventListener("focusin", pause);
  slider.addEventListener("focusout", (e) => {
    if (!slider.contains(e.relatedTarget)) resume();
  });

  slider.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      goTo(current - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      goTo(current + 1);
    }
  });

  let touchStartX = 0;
  let touchEndX = 0;
  slider.addEventListener(
    "touchstart",
    (e) => {
      touchStartX = e.changedTouches[0].screenX;
    },
    { passive: true }
  );
  slider.addEventListener(
    "touchend",
    (e) => {
      touchEndX = e.changedTouches[0].screenX;
      const delta = touchEndX - touchStartX;
      if (Math.abs(delta) > 48) {
        goTo(delta < 0 ? current + 1 : current - 1);
      }
    },
    { passive: true }
  );

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      stopTimer();
    } else if (!isPaused) {
      startTimer();
    }
  });

  setActive(0);
  startTimer();
}
