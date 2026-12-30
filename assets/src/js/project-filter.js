/**
 * Project / gallery category filter.
 */
export function initProjectFilter() {
  const filterGroups = document.querySelectorAll("[data-filter-group]");
  filterGroups.forEach((group) => {
    const groupName = group.getAttribute("data-filter-group");
    const buttons = group.querySelectorAll("[data-filter]");
    const items = document.querySelectorAll(`[data-filter-items="${groupName}"] [data-category]`);
    const countEl = document.querySelector(`[data-filter-count="${groupName}"]`);

    if (!buttons.length || !items.length) return;

    const applyFilter = (value) => {
      let visible = 0;
      items.forEach((item) => {
        const categories = (item.getAttribute("data-category") || "")
          .split(",")
          .map((c) => c.trim().toLowerCase());
        const show = value === "all" || categories.includes(value.toLowerCase());
        item.hidden = !show;
        item.style.display = show ? "" : "none";
        if (show) {
          visible += 1;
          if (
            item.classList.contains("reveal-wait") &&
            typeof window.neptunRevealElement === "function"
          ) {
            window.neptunRevealElement(item, Math.min(visible - 1, 5) * 60);
          }
        }
      });

      buttons.forEach((btn) => {
        const active = btn.getAttribute("data-filter") === value;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", String(active));
      });

      if (countEl) {
        countEl.textContent = `${visible} project${visible === 1 ? "" : "s"}`;
      }
    };

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        applyFilter(btn.getAttribute("data-filter") || "all");
      });
    });

    const initial =
      group.querySelector("[data-filter].is-active")?.getAttribute("data-filter") || "all";
    applyFilter(initial);
  });
}
