# SEO Audit: tanishq.work

Audit date: 2026-07-11
Primary URL: https://tanishq.work/
Business type: Personal brand / student founder portfolio / interactive portfolio app

## Executive Summary

Current SEO Health Score: **77/100**

The site has unusually strong raw material for a personal brand: a clear name entity, a real profile, substantial project and skills copy, a public LinkedIn reference, and a memorable interactive experience. The main weakness was technical discoverability: the site was relying on a client-rendered app shell, lacked crawler files, and initially exposed a custom-domain TLS mismatch. The TLS certificate has now been provisioned and the crawl files and metadata have been added.

### Score breakdown

| Category | Score | Notes |
| --- | ---: | --- |
| Technical SEO | 18/22 | HTTPS, canonical, robots, sitemap, Netlify SPA fallback, and HSTS now work. Security headers and static rendering remain opportunities. |
| Content quality | 17/23 | Strong first-person profile and project detail; no dedicated case-study URLs or external editorial proof layer yet. |
| On-page SEO | 17/20 | Clear title, description, H1/H2 structure, internal game link, and semantic fallback. |
| Schema | 9/10 | Person, ProfilePage, and WebSite graph added; validate in Google Rich Results and Schema Markup Validator. |
| Performance | 5/10 | PageSpeed API was quota-limited. Build shows a 273 KB main JS bundle, a 546 KB lazy GRID chunk, and large PNG assets. |
| AI search readiness | 8/10 | `llms.txt`, noscript summary, explicit project language, and source links added. Entity corroboration is still thin. |
| Images | 3/5 | Important images have alt text and social metadata; PNG weight and a non-standard 4:1 social image remain. |

## Crawlability And Indexability

### Passed after the fix

- `https://tanishq.work/` returns `200` over HTTPS.
- The custom-domain certificate is now valid and HSTS is present.
- `https://tanishq.work/robots.txt` returns a real robots file.
- `https://tanishq.work/sitemap.xml` returns valid XML with the canonical homepage.
- `https://tanishq.work/game` returns `200` through the Netlify SPA fallback.
- Canonical URL points to `https://tanishq.work/`.
- The app includes a crawler-readable `noscript` profile summary rather than leaving non-JavaScript agents with only an empty root node.

### Remaining risks

- The primary experience is still React-rendered. The noscript fallback helps, but prerendered HTML would be more reliable for every crawler and AI indexing system.
- `/game` is an interactive state of the same application, not a separate indexable project page. The canonical remains the profile homepage, which is correct for avoiding duplicate content but limits discovery of project-specific queries.
- Google Search Console and analytics access were not available, so actual indexing, query impressions, CTR, and Core Web Vitals field data are unknown.

## On-Page SEO

The revised homepage now uses:

- Title: `Tanishq Aggarwal | Student Founder & Product Builder`
- Description focused on the name entity, products, programs, interfaces, and health-tech work.
- One clear H1 on the rendered profile page.
- H2 sections for Profile, Interests, Skills, Collaborations, Impact, Building, and Proof.
- An internal `Play the portfolio` link to the `/game` experience.
- Absolute Open Graph and Twitter image URLs.

The content is strong for branded searches around Tanishq Aggarwal. The next ranking opportunity is not stuffing more keywords into this page; it is creating distinct, useful pages for each serious project and linking them from the profile.

## Content And Search Intent

The site serves three useful intents:

1. **Navigational:** someone searches for Tanishq Aggarwal.
2. **Informational:** someone wants to understand Topperly, Project GRID, Aestrum, or Oroscan.
3. **Evaluation:** a recruiter, admissions reader, collaborator, or partner wants evidence of how Tanishq thinks and builds.

The strongest current advantage is specificity: the profile talks about student learning systems, program architecture, judging flows, Scratch/game-dev thinking, interface craft, and health-tech prototyping. Avoid replacing this with generic phrases such as “passionate innovator” or “cutting-edge solutions.”

## Structured Data

The homepage now publishes a JSON-LD graph containing:

- `Person` for Tanishq Aggarwal
- `ProfilePage` for the public dossier
- `WebSite` for the domain
- LinkedIn as a sameAs identity reference

The graph should be checked in Google Rich Results Test and Schema Markup Validator after the next crawl. Do not add awards, employer, partner, or impact schema unless the claim is directly supported by a public source.

## Performance And Images

The PageSpeed Insights API was unavailable because its public quota was exhausted, so no lab CWV score is claimed here. Local production build evidence shows:

- Main JS: approximately 273 KB minified, 86 KB gzip.
- Lazy GRID/Three.js chunk: approximately 546 KB minified, 139 KB gzip.
- Headshot: approximately 1 MB PNG.
- GRID background: approximately 1.9 MB PNG.

Recommended next move: create WebP/AVIF derivatives for the headshot, social banner, and large room art; keep PNG only where pixel fidelity requires it; preload only the homepage hero image; lazy-load project/game art until its station is opened.

## Links And Authority

No backlink or Search Console dataset was available. For a personal brand, the most valuable links are not bulk directory links. Build a small, credible entity network:

- LinkedIn profile links to `tanishq.work`.
- Each project’s official page or organization page links back to the relevant project section.
- Project GRID / Aurora references link to the specific project page, not only the homepage.
- A few high-context posts explain one real build decision and link to the matching case study.

## AI Search Readiness

The site now has:

- A concise `public/llms.txt` summary.
- A static profile summary for agents that do not execute JavaScript.
- Explicit project names and descriptions.
- Public reference links for Project GRID / Aurora.
- A consistent Person entity across title, schema, profile copy, and LinkedIn.

AI systems will still trust the profile more when the same facts are corroborated on public project pages and when each project has a dedicated, quotable page.

## Video-Informed Principles

The referenced Ahrefs course is [Complete SEO Course for Beginners: Learn to Rank #1 in Google](https://www.youtube.com/watch?v=xsVTqzratPs). YouTube exposed the title, description, and chapter structure, but no public caption track was available, so this is not presented as a verbatim transcript.

The course's chapter framework maps to this site as follows:

- Keyword research becomes name-entity and project-intent research, not a generic “portfolio” keyword chase.
- Search intent means separating “Tanishq Aggarwal,” “Topperly,” “Project GRID,” and “student founder portfolio” pages.
- On-page SEO means one answer per page with a clear title, H1, description, internal links, and useful body copy.
- Link building means earning corroborating links from LinkedIn, project organizations, school/community contexts, and thoughtful build write-ups.
- Technical SEO means fixing HTTPS, crawl files, canonicals, JavaScript rendering, image weight, and Core Web Vitals.

## Limitations

- No public Search Console, GA4, CrUX, Moz, Bing Webmaster, or backlink data was connected.
- PageSpeed API returned a quota-exceeded response.
- No word-for-word transcript was available through YouTube's public caption endpoints; only metadata and chapter structure were used.
- Visual SEO review was limited to the live HTML and local asset/build evidence; full mobile Lighthouse capture remains a follow-up.
