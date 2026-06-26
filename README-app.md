# ELARA — Next.js Storefront

A production-ready Next.js (App Router) implementation of the ELARA luxury-handbag
storefront, built on the **ELARA Design System** (see [`readme.md`](./readme.md) for the
full brand + token specification).

> **Carry the Quiet.** Florence-made. No excess.

## Stack

- **Next.js 15** (App Router, React 19, TypeScript)
- **next/font** — Cormorant Garamond + DM Sans, self-optimized (no CDN, no layout shift)
- **next/image** — AVIF/WebP, responsive `srcset`, lazy loading
- Design tokens from `tokens/*.css`, consolidated into `app/globals.css`

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
```

## Production

```bash
npm run build      # optimized build (8 static routes)
npm start          # serve the production build
```

## Project structure

```
app/
  layout.tsx            Root layout — fonts, metadata, skip link
  page.tsx              Home page (composes the sections)
  globals.css           Design tokens + base + responsive + reduced-motion
  robots.ts             /robots.txt
  sitemap.ts            /sitemap.xml
  icon.svg              Favicon (ELARA wordmark)
  opengraph-image.tsx   1200×630 OG/Twitter card (statically generated)
  components/
    NavBar, Hero, Marquee, Collections, ProductCard,
    Philosophy, Craft, Newsletter, Footer
    Button, Input            (core DS components)
    products.ts, tokens.ts   (data + shared style tokens)
public/products/        Product imagery
```

## Deploying to Vercel

1. Push this repository to GitHub/GitLab/Bitbucket.
2. Import the project at [vercel.com/new](https://vercel.com/new) — the framework
   (Next.js) and build settings are detected automatically. No env vars required.
3. Before going live, update the canonical site URL in three places (currently
   `https://elara.example.com`): `app/layout.tsx`, `app/robots.ts`, `app/sitemap.ts`.

Any Node host works too: run `npm run build` then `npm start` (defaults to port 3000,
override with `PORT`).

## Production polish included

- **SEO** — title template, description, keywords, Open Graph + Twitter cards, robots, sitemap.
- **Performance** — self-hosted fonts (`display: swap`), optimized responsive images with
  reserved aspect-ratio (no CLS), hero image marked `priority`.
- **Accessibility** — skip-to-content link, keyboard focus rings, `aria-label`s on links,
  labelled form input with `aria-live` submit feedback, descriptive image alt text.
- **Motion** — `prefers-reduced-motion` disables the marquee and smooth-scroll.
- **Responsive** — verified breakpoints at 900px and 640px.

## Notes

- Cart/search/links are placeholder anchors — wire them to real routes when commerce is added.
- No official ELARA logo was provided; a CSS/SVG wordmark stands in throughout.
