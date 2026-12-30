import { initSmoothScroll } from "./smooth-scroll.js";
import { initHeader } from "./header.js";
import { initMobileMenu } from "./mobile-menu.js";
import { initHeroSlider } from "./hero-slider.js";
import { initScrollReveal } from "./scroll-reveal.js";
import { initCounters } from "./counters.js";
import { initMarquee } from "./marquee.js";
import { initProjectFilter } from "./project-filter.js";
import { initAccordions } from "./accordion.js";
import { initEnquiryForms } from "./form.js";
import { initBackToTop } from "./back-to-top.js";
import { initCardGlow } from "./card-glow.js";
import { initMegaMenu } from "./mega-menu.js";
import { initLightbox } from "./lightbox.js";
import { initHoneycomb } from "./honeycomb.js";
import { initScrollTextReveal } from "./scroll-text.js";
import { initTitleSkew } from "./title-skew.js";
import { initScrollSpy } from "./scrollspy.js";

function bootstrap() {
  const lenis = initSmoothScroll();
  initHeader();
  initMobileMenu();
  initHeroSlider();
  initMarquee();
  initScrollReveal();
  initCounters();
  initProjectFilter();
  initAccordions();
  initEnquiryForms();
  initCardGlow();
  initMegaMenu();
  initLightbox();
  initHoneycomb();
  initScrollTextReveal();
  initTitleSkew();
  initScrollSpy(lenis);
  initBackToTop(lenis);

  // Set current year automatically where marked
  document.querySelectorAll("[data-year]").forEach((el) => {
    el.textContent = String(new Date().getFullYear());
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", bootstrap);
} else {
  bootstrap();
}
