/**
 * Neptun Electrical Services — Central site configuration.
 *
 * CMS CONNECTION:
 * Update `FORM_ENDPOINT` below to point at your WordPress / CMS form handler
 * (for example: "https://yourdomain.com/wp-json/neptun/v1/enquiry").
 * Leave it empty ("") to keep static preview mode, which validates inputs
 * and redirects straight to `thank-you.html`.
 */
export const NEPTUN_CONFIG = {
  FORM_ENDPOINT: "",
  THANK_YOU_PAGE: "thank-you.html",
  MAX_FILE_BYTES: 5 * 1024 * 1024, // 5 MB
  ALLOWED_FILE_TYPES: [
    "application/pdf",
    "image/jpeg",
    "image/png",
    "image/webp",
    "application/acad",
    "application/x-dwg",
  ],
  ALLOWED_EXTENSIONS: [".pdf", ".jpg", ".jpeg", ".png", ".webp", ".dwg"],
};
