# Neptun Electrical Services — Static Website

Production-ready static website built with **HTML**, **Tailwind CSS v4**, and **vanilla JavaScript** (bundled with esbuild). Light theme only. Every page opens directly in a browser (`file://`) with no server required.

## Ready to Go Live — Do You Need to Build?

**No build step is required to deploy right now.** Both compiled production files are already freshly built and up to date:

- `assets/css/style.css` — minified Tailwind CSS v4 stylesheet
- `assets/js/theme.js` — minified classic JS bundle (includes all feature modules)

You can upload the contents of `Neptun-Electrical/` directly to any static host (Vercel, Netlify, cPanel, S3, GitHub Pages, etc.). You can omit `node_modules/` and `assets/src/` from the live upload if desired.

**Only run `npm run build` again** if you edit anything inside `assets/src/` (styles, JS modules, or `FORM_ENDPOINT` in `assets/src/js/config.js`).

## Pages (21 HTML Files)

- Core: `index.html`, `about.html`, `services.html`, `projects.html`, `contact.html`, `privacy-policy.html`, `thank-you.html`, `404.html`
- Service Detail Pages (13):
  - `electrical-installation.html`, `electrical-maintenance-amc.html`
  - `fire-alarm-detection.html`, `vesda-system.html`, `fire-hydrant-system.html`, `gas-suppression.html`
  - `public-address-system.html`, `cctv-surveillance.html`, `access-control.html`, `gas-flame-detection.html`
  - `panel-manufacturing.html`, `transformer-substation.html`, `automation-instrumentation.html`

## Folder Structure

```text
Neptun-Electrical/
├── *.html                   (21 static pages)
├── README.md
├── package.json / package-lock.json
├── .prettierrc.json / .prettierignore
└── assets/
    ├── css/style.css        (compiled Tailwind CSS v4)
    ├── js/theme.js          (compiled JS bundle)
    ├── js/vendor/           (gsap, ScrollTrigger, lenis)
    ├── img/
    │   ├── *.webp           (service & editorial photography)
    │   ├── logo-mark.svg / logo-mark-light.svg
    │   ├── logo-horizontal.svg / logo-horizontal-light.svg (spare lockups)
    │   ├── favicon.svg / apple-touch-icon.png
    │   ├── hero/            (4 exclusive widescreen hero banners)
    │   ├── clients/         (client logos for marquee)
    │   └── partners/        (partner logos)
    └── src/
        ├── bundle.mjs       (esbuild bundler -> assets/js/theme.js)
        ├── css/tailwind.css (@theme design tokens & components)
        └── js/              (app.js + modular feature files)
```

## Design System

Matched directly to the **Neptun** logo and **Veltora Interiors** typography system:

| Token | Value | Role |
| --- | --- | --- |
| `--color-navy` | `#0C2A3C` | Primary dark (footer, dark bands, active borders) |
| `--color-navy-deep` | `#081E2B` | Deepest dark / overlays / hero glass |
| `--color-navy-muted` | `#14304A` | Secondary dark surface |
| `--color-teal` | `#2FB4C4` | Primary brand accent (CTAs, highlights, dots) |
| `--color-teal-hover` | `#25A0AF` | Accent hover state |
| `--color-mist` | `#F2F7F9` | Soft alternating section & card surface |
| `--color-mist-dark` | `#E3EEF2` | Deeper mist surface |
| `--color-ink` | `#091C28` | Primary heading / dark ink |
| `--color-slate-body` | `#61717E` | Body & metadata ink |
| `--color-border-soft` | `#D8E4E9` | Hairlines & subtle borders |

- **Headings (`--font-heading`)**: `Bricolage Grotesque` (optical sizing enabled)
- **Body / UI (`--font-sans`)**: `Public Sans`
- **Editorial Italic Accent (`--font-serif`)**: `Newsreader` (loaded for `font-serif italic`)

## Key Interactive Modules (`assets/src/js/`)

- `smooth-scroll.js` — Lenis smooth scrolling
- `hero-slider.js` — 4-slide full-width homepage banner with skew-slide title replay
- `mobile-menu.js` — Single-source-of-truth full-width mobile drawer (built dynamically from desktop `nav.nav-dock`, including all 13 services accordion, fade open/close, staggered links)
- `mega-menu.js` — Desktop Services visual mega-menu
- `honeycomb.js` — Interactive Industries We Serve honeycomb triptych (defaults to `Commercial & IT`)
- `title-skew.js` — Skew-slide headline entrance + post-skew `.home-title-hl` marker draw animation
- `scroll-reveal.js` — Per-card `IntersectionObserver` scroll entrance
- `scroll-text.js` — Scroll-scrubbed word-by-word opacity reveal (`about.html`)
- `scrollspy.js` — Sticky Table of Contents Scrollspy (`privacy-policy.html`)
- `lightbox.js` & `project-filter.js` — Project gallery multi-image carousel, lightbox & filters
- `accordion.js`, `card-glow.js`, `counters.js`, `marquee.js`, `form.js`, `back-to-top.js`

## Local Development & Build Commands

```bash
npm install          # only needed to rebuild or format assets
npm run build        # compiles both CSS and JS
npm run build:css    # compiles assets/src/css/tailwind.css -> assets/css/style.css
npm run build:js     # bundles assets/src/js/app.js -> assets/js/theme.js
npm run watch:css    # watches Tailwind CSS during development
npm run format       # formats HTML, CSS and JS with Prettier
```

## CMS Form Connection

All enquiry forms share a single endpoint constant in `assets/src/js/config.js`:

```js
export const NEPTUN_CONFIG = {
  FORM_ENDPOINT: "", // e.g. "https://yourdomain.com/wp-json/neptun/v1/enquiry"
};
```

When `FORM_ENDPOINT` is empty, submitting a valid form redirects to `thank-you.html`. After setting `FORM_ENDPOINT`, run `npm run build:js` before uploading.

## Pre-Launch Checklist

- [ ] Replace `info@neptunelectrical.example` with your real company email across all pages
- [ ] Replace `#` placeholder URLs on LinkedIn, Instagram, and YouTube footer social icons
- [ ] Connect `FORM_ENDPOINT` in `assets/src/js/config.js` (then run `npm run build:js`)
- [ ] Confirm brand copy consistency (`Electrical Services` vs logo subtitle `ELECTRICAL SERVICE LLP`)
- [ ] Optional: add **Shree Labh Solution** logo image to `assets/img/partners/` and swap the wordmark slot
- [ ] Confirm written permission/trademark usage for third-party logos in `assets/img/clients/` (`adani.svg`, `amul.svg`, `meghmani.png`, `raks-pharma.png`, `zydus.png`) and `assets/img/partners/` (`fire-projects.png`, `leon-enterprise.png`)
- [ ] Replace sample project entries, stats (`15+`, `320+`, `140+`), and client quotes with approved records if needed

## Asset Inventory

- **Hero Banners (`assets/img/hero/`)**: `banner-electrical.webp`, `banner-fire.webp`, `banner-vesda.webp`, `banner-security.webp`
- **Brand Icons (`assets/img/`)**: `logo-mark.svg`, `logo-mark-light.svg`, `favicon.svg`, `apple-touch-icon.png` (plus spare horizontal lockups `logo-horizontal.svg`, `logo-horizontal-light.svg`)
- **Service & Editorial Photos (`assets/img/`)**: `hero-site.webp`, `counter-bg.webp`, `electrical-installation.webp`, `electrical-maintenance.webp`, `fire-alarm.webp`, `vesda-server.webp`, `fire-hydrant.webp`, `gas-suppression.webp`, `public-address.webp`, `cctv-security.webp`, `access-control.webp`, `gas-flame.webp`
- **Clients (`assets/img/clients/`)**: `raks-pharma.png`, `amul.svg`, `adani.svg`, `meghmani.png`, `zydus.png`
- **Partners (`assets/img/partners/`)**: `fire-projects.png`, `leon-enterprise.png`
