/**
 * Interactive Services mega-menu live image & detail preview.
 * Updates the right-hand featured card when hovering or focusing any service link.
 */
export function initMegaMenu() {
  const menus = document.querySelectorAll("[data-mega-menu]");
  if (!menus.length) return;

  menus.forEach((menu) => {
    const items = menu.querySelectorAll("[data-mega-item]");
    const previewImg = menu.querySelector("[data-mega-img]");
    const previewCat = menu.querySelector("[data-mega-cat]");
    const previewTitle = menu.querySelector("[data-mega-title]");
    const previewDesc = menu.querySelector("[data-mega-desc]");
    const previewLink = menu.querySelector("[data-mega-link]");

    const updatePreview = (item) => {
      items.forEach((el) => el.classList.toggle("is-active", el === item));
      const img = item.getAttribute("data-img");
      const cat = item.getAttribute("data-cat");
      const title = item.getAttribute("data-title");
      const desc = item.getAttribute("data-desc");
      const href = item.getAttribute("href");

      if (previewImg && img) {
        previewImg.src = img;
        previewImg.alt = title || "";
      }
      if (previewCat && cat) previewCat.textContent = cat;
      if (previewTitle && title) previewTitle.textContent = title;
      if (previewDesc && desc) previewDesc.textContent = desc;
      if (previewLink && href) previewLink.href = href;
    };

    items.forEach((item) => {
      item.addEventListener("mouseenter", () => updatePreview(item));
      item.addEventListener("focus", () => updatePreview(item));
    });
  });
}
