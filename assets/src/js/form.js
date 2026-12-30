import { NEPTUN_CONFIG } from "./config.js";

/**
 * Enquiry form pre-selection, conditional "Other" service text input,
 * client-side validation, spam honeypot & CMS submission hook.
 */
export function initEnquiryForms() {
  const forms = document.querySelectorAll("[data-enquiry-form]");
  if (!forms.length) return;

  const urlParams = new URLSearchParams(window.location.search);
  const queryService = urlParams.get("service");

  forms.forEach((form) => {
    const serviceSelect = form.querySelector('select[name="service"]');
    const otherWrap = form.querySelector("[data-other-service-wrap]");
    const otherInput = form.querySelector('input[name="other_service"]');
    const preselect = form.getAttribute("data-preselect-service") || queryService;

    if (serviceSelect && preselect) {
      const target = preselect.trim().toLowerCase();
      Array.from(serviceSelect.options).forEach((opt) => {
        if (opt.value.toLowerCase() === target || opt.text.toLowerCase() === target) {
          serviceSelect.value = opt.value;
        }
      });
    }

    const statusEl = form.querySelector("[data-form-status]");
    const submitBtn = form.querySelector('button[type="submit"]');

    const setFieldError = (field, message) => {
      if (!field) return;
      const errEl = form.querySelector(`[data-error-for="${field.name}"]`);
      field.setAttribute("aria-invalid", message ? "true" : "false");
      if (errEl) {
        errEl.textContent = message || "";
        errEl.classList.toggle("hidden", !message);
      }
    };

    const syncOtherVisibility = () => {
      if (!serviceSelect || !otherWrap) return;
      const isOther = serviceSelect.value === "Other";
      otherWrap.classList.toggle("hidden", !isOther);
      if (otherInput) {
        otherInput.required = isOther;
        if (!isOther) {
          otherInput.value = "";
          setFieldError(otherInput, "");
        }
      }
    };

    if (serviceSelect) {
      syncOtherVisibility();
      serviceSelect.addEventListener("change", () => {
        syncOtherVisibility();
        if (serviceSelect.value === "Other" && otherInput) {
          otherInput.focus();
        }
      });
    }

    const validateField = (field) => {
      const val = (field.value || "").trim();
      const name = field.name;

      if (name === "name") {
        if (!val) return "Please enter your full name.";
        if (val.length < 2) return "Name must be at least 2 characters.";
      }

      if (name === "mobile") {
        if (!val) return "Please enter your mobile number.";
        const digits = val.replace(/\D/g, "");
        if (digits.length < 8 || digits.length > 15) {
          return "Please enter a valid mobile number (8–15 digits).";
        }
      }

      if (name === "email" && val) {
        const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRe.test(val)) return "Please enter a valid email address.";
      }

      if (name === "city") {
        if (!val) return "Please enter your city.";
      }

      if (name === "service") {
        if (!val) return "Please choose the service you need.";
      }

      if (name === "other_service") {
        if (serviceSelect && serviceSelect.value === "Other") {
          if (!val) return "Please specify the service you need.";
          if (val.length < 3) return "Please enter at least 3 characters.";
        }
      }

      if (name === "details") {
        if (!val) return "Please share brief details of your requirement.";
        if (val.length < 10) return "Please provide at least 10 characters.";
      }

      if (name === "consent") {
        if (!field.checked) return "Please accept the Privacy Policy to proceed.";
      }

      if (name === "attachment" && field.files && field.files.length > 0) {
        const file = field.files[0];
        if (file.size > NEPTUN_CONFIG.MAX_FILE_BYTES) {
          return "Attachment must be smaller than 5 MB.";
        }
        const lower = file.name.toLowerCase();
        const extOk = NEPTUN_CONFIG.ALLOWED_EXTENSIONS.some((ext) => lower.endsWith(ext));
        if (!extOk) {
          return "Allowed file types: PDF, JPG, PNG, WebP or DWG.";
        }
      }

      return "";
    };

    const fields = form.querySelectorAll("input, select, textarea");
    fields.forEach((field) => {
      if (field.name === "website") return; // honeypot
      const eventName =
        field.type === "checkbox" || field.type === "file" || field.tagName === "SELECT"
          ? "change"
          : "blur";
      field.addEventListener(eventName, () => {
        setFieldError(field, validateField(field));
      });
    });

    const showStatus = (message, isError = false) => {
      if (!statusEl) return;
      statusEl.textContent = message;
      statusEl.classList.remove(
        "hidden",
        "bg-red-50",
        "text-red-800",
        "border-red-200",
        "bg-mist",
        "text-ink",
        "border-border-soft"
      );
      if (isError) {
        statusEl.classList.add("bg-red-50", "text-red-800", "border-red-200");
      } else {
        statusEl.classList.add("bg-mist", "text-ink", "border-border-soft");
      }
    };

    form.addEventListener("submit", async (event) => {
      event.preventDefault();

      // Honeypot check — silently ignore automated bots
      const honeypot = form.querySelector('input[name="website"]');
      if (honeypot && honeypot.value.trim() !== "") {
        return;
      }

      let firstInvalid = null;
      fields.forEach((field) => {
        if (field.name === "website") return;
        const msg = validateField(field);
        setFieldError(field, msg);
        if (msg && !firstInvalid) firstInvalid = field;
      });

      if (firstInvalid) {
        showStatus("Please fix the highlighted fields before sending.", true);
        firstInvalid.focus();
        return;
      }

      const endpoint = (NEPTUN_CONFIG.FORM_ENDPOINT || "").trim();
      const formAction = (form.getAttribute("data-endpoint") || endpoint).trim();

      if (!formAction) {
        // Static mode: redirect straight to thank-you.html
        let serviceVal = serviceSelect ? serviceSelect.value : "";
        if (serviceVal === "Other" && otherInput && otherInput.value.trim()) {
          serviceVal = otherInput.value.trim();
        }
        const target = serviceVal
          ? `${NEPTUN_CONFIG.THANK_YOU_PAGE}?service=${encodeURIComponent(serviceVal)}`
          : NEPTUN_CONFIG.THANK_YOU_PAGE;
        window.location.href = target;
        return;
      }

      const originalLabel = submitBtn ? submitBtn.textContent : "";
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Sending...";
      }

      try {
        const res = await fetch(formAction, {
          method: "POST",
          body: new FormData(form),
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        window.location.href = NEPTUN_CONFIG.THANK_YOU_PAGE;
      } catch (err) {
        showStatus(
          "We could not submit your enquiry right now. Please call us directly or try again shortly.",
          true
        );
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = originalLabel;
        }
      }
    });
  });
}
