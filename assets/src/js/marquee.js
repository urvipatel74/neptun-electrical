/**
 * Infinite horizontal marquee track for the service strip.
 * Duplicates children once so the CSS -50% loop is seamless.
 */
export function initMarquee() {
  const tracks = document.querySelectorAll("[data-marquee-track]");
  tracks.forEach((track) => {
    if (track.getAttribute("data-cloned") === "true") return;
    const items = Array.from(track.children);
    items.forEach((item) => {
      const clone = item.cloneNode(true);
      clone.setAttribute("aria-hidden", "true");
      clone.querySelectorAll("a").forEach((link) => link.setAttribute("tabindex", "-1"));
      track.appendChild(clone);
    });
    track.setAttribute("data-cloned", "true");
  });
}
