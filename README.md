# SEIEN 静園 | Courtyard Teahouse

> Three quiet architectural courtyards in Kurotani Bay built for flannel-drip coffee, stone-milled Uji tea, seasonal wagashi, and unhurried conversation.

**Live Site:** [https://ltd2005the1st-source.github.io/seien-house/](https://ltd2005the1st-source.github.io/seien-house/)

![SEIEN Kurotani Bay Courtyard](./public/og-image.jpg)

---

## Overview

SEIEN is a fictional Japanese architectural hospitality concept set across Kurotani Bay. Built with zero UI frameworks on top of TypeScript, Vite, GSAP, and Lenis, the site pairs editorial typography with tactile motion across three distinct courtyard houses:

| Yard | District | Role | Hours |
| --- | --- | --- | --- |
| **Seien Kawabata** | Canal Quarter | Roastery & Cedar Yard | 07:30-18:00 |
| **Seien Kirigaoka** | North Ridge | Tea Pavilion & Moss Cloister | 09:00-19:00 |
| **Seien Tetsudo** | Foundry Arcade | Kissaten & Dusk Listening Yard | 08:00-23:00 |

## Features

- **Multi-view SPA routing** with animated threshold curtains covering `/`, `/house/:slug`, `/drink/:slug`, `/craft/:slug`, `/journal/:slug`, `/index` (masonry + list photo archive), and `/about` (artisans, stewardship, and careers).
- **Interactive Kurotani Bay Map** with custom light and dark architectural base cartography, walking-circuit pins, and live yard dossiers.
- **Choreographed scroll & pointer motion** powered by Lenis smooth scrolling and GSAP ScrollTrigger: pointer-reactive hero canvas, pinned horizontal pour showcase, word-split roastery spotlight, sticky daily ritual stack, pre-mounted crossfading craft previews, and shared-element FLIP morphing dialogs.
- **Tactile physical buttons** with quick color easing, upward hover lift, solid non-blurred resting shadows, and `prefers-reduced-motion` fallbacks.
- **Light & Dark Themes** built on Mist Granite (`#EEF1EF`), Kurotani Basalt (`#0F1412`), and Ceremonial Moss (`#2F6B4F` / `#57A77F`) design tokens with self-hosted **Syne** and **Hanken Grotesk** typography.
- **Interactive utilities** including a live global search modal, seat and tasting reservation drawer, enquiry form with accessible validation, nocturnal backdrop footer with a live Kurotani Bay clock, and idle background preloading for all 41 WebP plates.

## Tech Stack

- **Language & Bundler:** TypeScript 5.6, Vite 6
- **Animation & Scroll:** GSAP 3 (`ScrollTrigger`), Lenis
- **Typography:** Self-hosted `@fontsource/syne` & `@fontsource/hanken-grotesk`
- **Deployment:** GitHub Actions + GitHub Pages (`.github/workflows/deploy.yml`)

## Project Structure

```text
.
├── .github/workflows/deploy.yml  # Automated GitHub Pages build & deploy
├── index.html                    # Persistent header, footer, drawers, and modals
├── public/
│   ├── og-image.jpg              # Social preview plate
│   └── photos/                   # 41 curated WebP plates + light/dark map tiles
├── src/
│   ├── main.ts                   # App bootstrap, overlays, search, forms, preloader
│   ├── router.ts                 # History API SPA router & route curtain transitions
│   ├── motion.ts                 # Lenis, GSAP reveals, cursor, card micro-tilt, scroll lock
│   ├── morphDialog.ts            # Shared-element FLIP detail dialog
│   ├── heroCanvas.ts             # Pointer-reactive hero atmospheric canvas
│   ├── data.ts                   # Houses, drinks, crafts, journal, gatherings, artisans
│   ├── pages/
│   │   ├── home.ts               # 11-section home experience
│   │   └── details.ts            # House, drink, craft, journal, catalog & about views
│   └── styles/
│       ├── tokens.css            # Light/dark color, typography, shape & motion tokens
│       ├── base.css              # Base layout, buttons, header, drawers, modals & footer
│       └── sections.css          # Section layouts, map, accordions & detail pages
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Local Development

Requires **Node.js 20+** (built with Node 22 in CI).

```bash
# Install dependencies
npm install

# Start the local dev server (http://localhost:4173)
npm run dev

# Type-check and build for production
npm run build

# Preview the production build locally
npm run preview
```

## Deployment

Every push to `main` triggers [.github/workflows/deploy.yml](.github/workflows/deploy.yml), which builds the site with `VITE_BASE_PATH="/seien-house/"`, copies `dist/index.html` to `dist/404.html` for SPA fallback routing, and publishes to GitHub Pages.
