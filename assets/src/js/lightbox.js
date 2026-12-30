/**
 * Inline multi-image card carousels + minimal fullscreen Lightbox modal.
 * Works directly over file:// with zero external dependencies.
 */
export function initLightbox() {
  const modal = document.querySelector("[data-lightbox]");
  const carousels = document.querySelectorAll("[data-card-carousel]");

  const pad = (n) => String(n).padStart(2, "0");

  // Parse "src|Label,src|Label" entries safely
  const parseSlides = (raw) =>
    (raw || "")
      .split(",")
      .map((entry) => entry.trim())
      .filter(Boolean)
      .map((entry) => {
        const parts = entry.split("|");
        return {
          src: (parts[0] || "").trim(),
          label: (parts[1] || "").trim(),
        };
      });

  // Lightbox state
  let modalSlides = [];
  let modalIndex = 0;
  let modalProject = "";
  let lastFocused = null;

  const imgEl = modal?.querySelector("[data-lightbox-img]");
  const labelEl = modal?.querySelector("[data-lightbox-label]");
  const counterEl = modal?.querySelector("[data-lightbox-counter]");
  const prevBtn = modal?.querySelector("[data-lightbox-prev]");
  const nextBtn = modal?.querySelector("[data-lightbox-next]");
  const closeBtns = modal?.querySelectorAll("[data-lightbox-close]") || [];

  const renderModal = () => {
    if (!modal || !modalSlides.length) return;
    const item = modalSlides[modalIndex];
    if (imgEl) {
      imgEl.src = item.src;
      imgEl.alt = item.label ? `${modalProject} — ${item.label}` : modalProject;
    }
    if (labelEl) {
      labelEl.textContent = item.label
        ? `${item.label.toUpperCase()} · ${modalProject.toUpperCase()}`
        : modalProject.toUpperCase();
    }
    if (counterEl) {
      counterEl.textContent = `${pad(modalIndex + 1)} / ${pad(modalSlides.length)}`;
    }
    const multi = modalSlides.length > 1;
    if (prevBtn) prevBtn.hidden = !multi;
    if (nextBtn) nextBtn.hidden = !multi;
  };

  const openModal = (slides, startIdx, projectTitle) => {
    if (!modal || !slides.length) return;
    modalSlides = slides;
    modalIndex = (startIdx + slides.length) % slides.length;
    modalProject = projectTitle || "";
    lastFocused = document.activeElement;

    renderModal();
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    const closeBtn = modal.querySelector("[data-lightbox-close]");
    if (closeBtn) closeBtn.focus({ preventScroll: true });
  };

  const closeModal = () => {
    if (!modal) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocused && typeof lastFocused.focus === "function") {
      lastFocused.focus({ preventScroll: true });
    }
  };

  // Init inline card carousels
  carousels.forEach((box) => {
    const slides = parseSlides(box.getAttribute("data-slides"));
    if (!slides.length) return;

    const projectTitle = box.getAttribute("data-project-title") || "";
    const mainImg = box.querySelector("[data-carousel-img]");
    const countEl = box.querySelector("[data-carousel-counter]");
    const capEl = box.querySelector("[data-carousel-label]");
    const dotsWrap = box.querySelector("[data-carousel-dots]");
    const cPrev = box.querySelector("[data-carousel-prev]");
    const cNext = box.querySelector("[data-carousel-next]");
    const openBtns = box.querySelectorAll("[data-carousel-open]");

    let idx = 0;

    // Build dots
    const dotBtns = [];
    if (dotsWrap) {
      dotsWrap.innerHTML = "";
      slides.forEach((s, i) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = `proj-carousel__dot${i === 0 ? " is-active" : ""}`;
        b.setAttribute("aria-label", `Show image ${i + 1} of ${slides.length}`);
        b.addEventListener("click", (e) => {
          e.stopPropagation();
          show(i);
        });
        dotsWrap.appendChild(b);
        dotBtns.push(b);
      });
    }

    const show = (next) => {
      idx = (next + slides.length) % slides.length;
      if (mainImg) {
        mainImg.src = slides[idx].src;
        mainImg.alt = slides[idx].label ? `${projectTitle} — ${slides[idx].label}` : projectTitle;
      }
      if (countEl) countEl.textContent = `${pad(idx + 1)} / ${pad(slides.length)}`;
      if (capEl) capEl.textContent = slides[idx].label.toUpperCase();
      dotBtns.forEach((d, i) => d.classList.toggle("is-active", i === idx));
    };

    if (cPrev) {
      cPrev.addEventListener("click", (e) => {
        e.stopPropagation();
        show(idx - 1);
      });
    }
    if (cNext) {
      cNext.addEventListener("click", (e) => {
        e.stopPropagation();
        show(idx + 1);
      });
    }
    openBtns.forEach((btn) => {
      btn.addEventListener("click", () => openModal(slides, idx, projectTitle));
    });

    // Touch swipe on inline card
    let sx = 0;
    box.addEventListener(
      "touchstart",
      (e) => {
        sx = e.changedTouches[0].screenX;
      },
      { passive: true }
    );
    box.addEventListener(
      "touchend",
      (e) => {
        if (slides.length <= 1) return;
        const delta = e.changedTouches[0].screenX - sx;
        if (Math.abs(delta) > 40) show(delta < 0 ? idx + 1 : idx - 1);
      },
      { passive: true }
    );

    show(0);
  });

  // Modal controls
  closeBtns.forEach((b) => b.addEventListener("click", closeModal));
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal || e.target.hasAttribute("data-lightbox-backdrop")) {
        closeModal();
      }
    });
  }
  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      modalIndex = (modalIndex - 1 + modalSlides.length) % modalSlides.length;
      renderModal();
    });
  }
  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      modalIndex = (modalIndex + 1) % modalSlides.length;
      renderModal();
    });
  }

  document.addEventListener("keydown", (event) => {
    if (!modal || !modal.classList.contains("is-open")) return;
    if (event.key === "Escape") closeModal();
    if (event.key === "ArrowLeft" && modalSlides.length > 1) {
      modalIndex = (modalIndex - 1 + modalSlides.length) % modalSlides.length;
      renderModal();
    }
    if (event.key === "ArrowRight" && modalSlides.length > 1) {
      modalIndex = (modalIndex + 1) % modalSlides.length;
      renderModal();
    }
  });

  if (modal) {
    let msx = 0;
    modal.addEventListener(
      "touchstart",
      (e) => {
        msx = e.changedTouches[0].screenX;
      },
      { passive: true }
    );
    modal.addEventListener(
      "touchend",
      (e) => {
        if (modalSlides.length <= 1) return;
        const delta = e.changedTouches[0].screenX - msx;
        if (Math.abs(delta) > 48) {
          modalIndex =
            (modalIndex + (delta < 0 ? 1 : -1) + modalSlides.length) % modalSlides.length;
          renderModal();
        }
      },
      { passive: true }
    );
  }
}
