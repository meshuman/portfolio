# Suman Baral — portfolio (frontend)

Static site built with [Astro](https://astro.build). Pre-rendered HTML (good for SEO/AI crawlers), near-zero client JS.

## Commands
| | |
|---|---|
| `npm run dev` | dev server at http://localhost:4321 |
| `npm run build` | type-check + build to `dist/` |
| `npm run preview` | serve the build |

## Structure
- `src/styles/global.css` — design tokens (colours, fonts, spacing) and all component styles
- `src/layouts/BaseLayout.astro` — head/SEO, canonical, Open Graph, JSON-LD, header/footer
- `src/components/` — Header, Footer, Breadcrumbs, CtaBand, PageHero, HeroArt, FormThanks
- `src/data/site.ts` — nav, stats, ventures, timeline, trainings, projects, FAQ (edit content here)
- `src/data/schema.ts` — Person / WebSite / Service JSON-LD
- `src/content/insights/*.md` — blog posts (frontmatter schema in `src/content.config.ts`)
- `src/pages/` — one file per route in the sitemap doc
- `src/pages/robots.txt.ts`, `llms.txt.ts`, `llms-full.txt.ts`, `rss.xml.ts` — generated at build from `src/data/site.ts` and the insights collection, so SEO/AEO/GEO files never need hand-editing. `sitemap-index.xml` is also generated.
- `public/` — favicon and images.

## Deploy on Cloudflare
The site is fully static (`dist/`). Two ways to host it:

**A. Connect the GitHub repo (recommended, auto-deploys on every push)**
1. Cloudflare dashboard → Workers & Pages → Create → Import a repository → pick this repo.
2. Build command: `npm run build` · Build output directory: `dist` (Pages) or leave the default if using Workers (the `wrangler.jsonc` already points at `./dist`).
3. Environment variable: `NODE_VERSION` = `24` (an `.nvmrc` is also included).
4. Add the custom domain `sumanbaral.com` under Custom domains.

**B. Deploy from your computer**
```
npm install
npx wrangler login
npm run deploy
```

`public/_headers` sets security headers and long-term caching. Page URLs have no trailing slash (`/about`), matching the canonical tags and sitemap.

## Before launch
- Domain is `sumanbaral.com` (set in `astro.config.mjs` and `SITE.url`; everything else follows).
- Forms open the visitor's email app or WhatsApp with the message prefilled (no backend needed).
- The QR code on the About page points to `https://sumanbaral.com/card`, so it works once the domain is live.
- Privacy and Terms are final as published; revisit them when the site starts collecting new data.
- Confirm you may show the client logos and the Satark screenshot.
- Add more articles as `.md` files in `src/content/insights/`.

## Image credits
The rotating globe (`src/components/art/Globe.astro`) is drawn live with d3-geo from Natural Earth land data (public domain, via `world-atlas`). Client logos in `public/images/logos/` are the organisations' own marks: confirm you may display them before launch. The map, dashboard, network and timeline graphics in `src/components/art/` are original SVGs in the brand palette. The two hero portraits are the owner's own photos.

The Government of Nepal emblem (`public/images/logos/gov-nepal.svg`) is Wikimedia Commons "Emblem of Nepal.svg" by Biplab Anand, licensed CC BY-SA 4.0. Keep that credit if you publish it. Confirm you may show the RIMES and other client logos before launch.
