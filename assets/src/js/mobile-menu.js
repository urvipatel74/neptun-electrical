/**
 * Accessible full-width mobile navigation drawer.
 * Single source of truth: builds its links and Services mega-accordion dynamically
 * from the desktop header nav (`nav.nav-dock`), with a staggered one-by-one entrance.
 */
function buildMobileNav(drawer) {
  const mount = drawer.querySelector("[data-mobile-nav]");
  const desktopNav = document.querySelector("header nav.nav-dock");
  if (!mount || !desktopNav) return [];

  const currentPath = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();
  const list = document.createElement("ul");
  list.className = "mobile-nav__list";
  const staggerEls = [];

  Array.from(desktopNav.children).forEach((node) => {
    const li = document.createElement("li");
    li.className = "mobile-nav__item";

    if (node.matches("a.nav-link")) {
      const a = document.createElement("a");
      a.href = node.getAttribute("href") || "#";
      a.className = "mobile-nav__link";
      const isCurrent = node.getAttribute("aria-current") === "page";
      if (isCurrent) {
        a.setAttribute("aria-current", "page");
        a.classList.add("is-active");
      }

      const labelWrap = document.createElement("span");
      labelWrap.className = "mobile-nav__label";
      const text = document.createElement("span");
      text.textContent = (node.textContent || "").trim();
      labelWrap.appendChild(text);

      const arrow = document.createElement("span");
      arrow.className = "mobile-nav__arrow";
      arrow.setAttribute("aria-hidden", "true");
      arrow.innerHTML =
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg>';

      a.append(labelWrap, arrow);
      li.appendChild(a);
      list.appendChild(li);
      staggerEls.push(li);
      return;
    }

    if (node.matches(".nav-item-has-menu")) {
      const triggerLink = node.querySelector(":scope > a.nav-link");
      const menuLabel = triggerLink
        ? (triggerLink.querySelector("span")?.textContent || triggerLink.textContent || "").trim()
        : "Services";
      const menuHref = triggerLink?.getAttribute("href") || "services.html";
      const megaItems = Array.from(node.querySelectorAll("[data-mega-item]"));
      const isParentActive = triggerLink?.getAttribute("aria-current") === "page";
      const isSubActive = megaItems.some(
        (m) => (m.getAttribute("href") || "").toLowerCase() === currentPath
      );

      const rowBtn = document.createElement("button");
      rowBtn.type = "button";
      rowBtn.className = `mobile-nav__link mobile-nav__accordion-btn${isParentActive || isSubActive ? " is-active" : ""}`;
      rowBtn.setAttribute("aria-expanded", "false");
      const panelId = "mobile-services-panel";
      rowBtn.setAttribute("aria-controls", panelId);

      const labelWrap = document.createElement("span");
      labelWrap.className = "mobile-nav__label";
      const text = document.createElement("span");
      text.textContent = menuLabel;
      labelWrap.appendChild(text);

      if (megaItems.length) {
        const count = document.createElement("span");
        count.className = "mobile-nav__count";
        count.textContent = String(megaItems.length);
        labelWrap.appendChild(count);
      }

      const chev = document.createElement("span");
      chev.className = "mobile-nav__chev";
      chev.setAttribute("aria-hidden", "true");
      chev.innerHTML =
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>';

      rowBtn.append(labelWrap, chev);

      const panel = document.createElement("div");
      panel.id = panelId;
      panel.className = "mobile-accordion";
      panel.setAttribute("aria-hidden", "true");

      const inner = document.createElement("div");
      inner.className = "mobile-accordion__inner";

      const subList = document.createElement("div");
      subList.className = "mobile-service-list";

      const viewAll = document.createElement("a");
      viewAll.href = menuHref;
      viewAll.className = "mobile-service-all";
      viewAll.innerHTML = `<span>View all ${menuLabel.toLowerCase()}</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>`;
      subList.appendChild(viewAll);

      megaItems.forEach((item, idx) => {
        const href = item.getAttribute("href") || "#";
        const title = item.getAttribute("data-title") || (item.textContent || "").trim();
        const cat = item.getAttribute("data-cat") || "";
        const imgSrc = item.getAttribute("data-img") || "";

        const row = document.createElement("a");
        row.href = href;
        row.className = "mobile-service-row";
        row.style.setProperty("--sub-i", String(idx));
        if (href.toLowerCase() === currentPath) {
          row.classList.add("is-current");
          row.setAttribute("aria-current", "page");
        }

        if (imgSrc) {
          const thumb = document.createElement("img");
          thumb.src = imgSrc;
          thumb.alt = "";
          thumb.width = 44;
          thumb.height = 44;
          thumb.decoding = "sync";
          thumb.className = "mobile-service-row__thumb";
          thumb.setAttribute("aria-hidden", "true");
          row.appendChild(thumb);
        }

        const meta = document.createElement("span");
        meta.className = "mobile-service-row__meta";
        const titleEl = document.createElement("span");
        titleEl.className = "mobile-service-row__title";
        titleEl.textContent = title;
        meta.appendChild(titleEl);
        if (cat) {
          const catEl = document.createElement("span");
          catEl.className = "mobile-service-row__cat";
          catEl.textContent = cat;
          meta.appendChild(catEl);
        }

        const rowArrow = document.createElement("span");
        rowArrow.className = "mobile-service-row__arrow";
        rowArrow.setAttribute("aria-hidden", "true");
        rowArrow.innerHTML =
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg>';

        row.append(meta, rowArrow);
        subList.appendChild(row);
      });

      inner.appendChild(subList);
      panel.appendChild(inner);

      rowBtn.addEventListener("click", () => {
        const expanded = rowBtn.getAttribute("aria-expanded") === "true";
        rowBtn.setAttribute("aria-expanded", String(!expanded));
        panel.setAttribute("aria-hidden", String(expanded));
        panel.classList.toggle("is-open", !expanded);
        rowBtn.classList.toggle("is-expanded", !expanded);
      });

      li.append(rowBtn, panel);
      list.appendChild(li);
      staggerEls.push(li);
    }
  });

  mount.replaceChildren(list);

  const footer = drawer.querySelector("[data-mobile-footer]");
  if (footer) staggerEls.push(footer);

  staggerEls.forEach((el, idx) => {
    el.style.setProperty("--item-i", String(idx));
  });

  return staggerEls;
}

export function initMobileMenu() {
  const toggleBtn = document.querySelector("[data-menu-toggle]");
  const drawer = document.querySelector("[data-mobile-menu]");
  const backdrop = document.querySelector("[data-menu-backdrop]");
  const closeBtns = document.querySelectorAll("[data-menu-close]");

  if (!toggleBtn || !drawer) return;

  buildMobileNav(drawer);

  let lastFocused = null;

  const setOpen = (isOpen) => {
    toggleBtn.setAttribute("aria-expanded", String(isOpen));
    drawer.setAttribute("aria-hidden", String(!isOpen));

    if (isOpen) {
      lastFocused = document.activeElement;
      drawer.classList.add("is-open");
      if (backdrop) {
        backdrop.classList.remove("opacity-0", "pointer-events-none");
        backdrop.classList.add("opacity-100");
      }
      document.body.style.overflow = "hidden";
      const closeBtn = drawer.querySelector("[data-menu-close]");
      if (closeBtn) closeBtn.focus({ preventScroll: true });
    } else {
      drawer.classList.remove("is-open");
      if (backdrop) {
        backdrop.classList.add("opacity-0", "pointer-events-none");
        backdrop.classList.remove("opacity-100");
      }
      document.body.style.overflow = "";
      if (lastFocused && typeof lastFocused.focus === "function") {
        lastFocused.focus({ preventScroll: true });
      }
    }
  };

  toggleBtn.addEventListener("click", () => {
    const expanded = toggleBtn.getAttribute("aria-expanded") === "true";
    setOpen(!expanded);
  });

  closeBtns.forEach((btn) => btn.addEventListener("click", () => setOpen(false)));
  if (backdrop) backdrop.addEventListener("click", () => setOpen(false));

  drawer.addEventListener("click", (event) => {
    const link = event.target.closest("a");
    if (link) setOpen(false);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && toggleBtn.getAttribute("aria-expanded") === "true") {
      setOpen(false);
    }
  });
}
