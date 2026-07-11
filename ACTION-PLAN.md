# SEO Action Plan: tanishq.work

## P0: Keep indexability healthy

- [x] Fix custom-domain TLS provisioning.
- [x] Add `robots.txt` with a sitemap declaration.
- [x] Add `sitemap.xml` for the canonical homepage.
- [x] Add canonical, robots, social metadata, and absolute image URLs.
- [x] Add a Netlify SPA fallback so `/game` does not 404.
- [x] Add a crawler-readable profile fallback for non-JavaScript agents.
- [ ] Add `https://tanishq.work/sitemap.xml` to Google Search Console and request indexing for the homepage.

## P1: Build pages that can rank

- [ ] Create `/projects/topperly/` with a unique title, problem, role, product decisions, proof links, and screenshots.
- [ ] Create `/projects/project-grid/` with a clear explanation of the program, Aurora path, your role, and public references.
- [ ] Create `/projects/aestrum/` with the design-system and product-interface story.
- [ ] Create `/projects/oroscan/` with careful health-tech language and no unsupported medical claims.
- [ ] Link every project page from the homepage and the interactive game station.
- [ ] Give each project page one search intent instead of repeating the homepage copy.

## P1: Improve entity authority

- [ ] Add `tanishq.work` to the LinkedIn profile and relevant public project profiles.
- [ ] Publish one build note per project that explains a real decision, tradeoff, or result.
- [ ] Ask official collaborators to link to the relevant project page when appropriate.
- [ ] Keep name, role, project names, and descriptions identical across public profiles.

## P2: Improve speed and shareability

- [ ] Export headshot, banner, and room background as WebP/AVIF derivatives.
- [ ] Create a 1200 x 630 social preview image; the current banner is 1584 x 396 and is too wide for standard link cards.
- [ ] Add responsive image sizes and lazy loading for non-hero project art.
- [ ] Consider loading the Three.js GRID chunk only after the visitor opens the GRID station.
- [ ] Add a small security-header policy: `X-Content-Type-Options`, `Referrer-Policy`, and a carefully tested CSP.

## Measurement loop

- [ ] Connect Google Search Console.
- [ ] Track branded queries, project queries, clicks, impressions, and CTR monthly.
- [ ] Run PageSpeed Insights after quota access is available.
- [ ] Re-audit after project pages ship and compare index coverage, query impressions, and backlinks.
