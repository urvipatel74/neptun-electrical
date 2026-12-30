/**
 * Accessible FAQ accordion with silky CSS grid-row open/close transition.
 */
export function initAccordions() {
  const accordions = document.querySelectorAll("[data-accordion]");
  accordions.forEach((accordion) => {
    const triggers = accordion.querySelectorAll(".accordion-trigger");
    const allowMultiple = accordion.getAttribute("data-allow-multiple") === "true";

    const setItemState = (trigger, open) => {
      const panelId = trigger.getAttribute("aria-controls");
      const panel = panelId ? document.getElementById(panelId) : null;
      const item = trigger.closest(".faq-item") || trigger.parentElement;

      trigger.setAttribute("aria-expanded", String(open));
      if (item) item.classList.toggle("is-open", open);
      if (panel) {
        panel.setAttribute("aria-hidden", String(!open));
        panel.classList.toggle("is-open", open);
      }
    };

    triggers.forEach((trigger) => {
      const startsOpen = trigger.getAttribute("aria-expanded") === "true";
      setItemState(trigger, startsOpen);

      trigger.addEventListener("click", () => {
        const isExpanded = trigger.getAttribute("aria-expanded") === "true";
        if (!allowMultiple && !isExpanded) {
          triggers.forEach((other) => {
            if (other !== trigger) setItemState(other, false);
          });
        }
        setItemState(trigger, !isExpanded);
      });
    });
  });
}
