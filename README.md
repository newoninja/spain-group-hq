# spaingrouphq.com

The website of Spain Group Holdings, LLC, the holding company behind Stranex and my other work.

Live at [spaingrouphq.com](https://spaingrouphq.com).

## How it works

- **Static pages from one generator.** `scripts/gen-pages.mjs` writes `index.html`, `privacy.html`, `terms.html` and `404.html` from shared parts (head, nav, footer), so the four pages can never drift apart. Legal text lives in `content/`.
- **Engravings without a library.** `scripts/engrave.mjs` draws the skyline and vignettes at build time as plain SVG, in the style of a banknote engraving: outlines, horizontal hatching on the shadow side, fine verticals on the lit side. A seeded random generator keeps every build identical. Nothing is drawn at runtime.
- **A small client.** `src/main.ts` (about 70 lines, strict TypeScript) runs the full-page menu on phones and respects reduced motion. Fonts (Marcellus, Archivo) are self-hosted through Fontsource.

## Run it

```sh
npm install
npm run dev        # generate pages, then Vite on :4791
npm run build      # generate, type-check, build to dist/
npm run deploy     # build, then Firebase Hosting
```

Built by [Owen Spain](https://owenspain.com).
