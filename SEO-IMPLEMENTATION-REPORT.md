# Tanishq.work SEO Implementation Report

The portfolio now separates two jobs cleanly:

1. Prerendered editorial pages make Tanishq Aggarwal, the projects, source boundaries, images, and first-person thinking legible to people and crawlers.
2. The pixel game remains the memorable interactive experience and is excluded from indexing so it does not compete with the canonical profile.

## Canonical route set

- `/`
- `/about/tanishq-aggarwal/`
- `/projects/topperly/`
- `/projects/project-grid/`
- `/projects/aestrum/`
- `/projects/oroscan/`
- `/notes/`
- Four individual build-note routes

All indexable routes return meaningful HTML before JavaScript, contain one H1,
publish unique metadata, and use the same Person entity identifier.

## Claim policy

Public facts link to their source. Privately documented roles and awards are
labelled as private proof without exposing the documents. Unsupported reach
figures were removed from primary indexed claims. Oroscan remains explicitly
described as an early prototype with no diagnosis or clinical-efficacy claim.

## Image system

The original professional headshot is the canonical identity asset. Responsive
portrait variants cover Google's recommended 1:1, 4:3, and 16:9 shapes. Project
pages use compressed case-study copies under `/assets/seo/`, while game source
art remains outside the searchable image set. XMP metadata records attribution,
rights, descriptions, and algorithmic-media status where applicable.

## Verification

`npm run lint`, `npm run build`, and `npm run check:seo` pass. Local Lighthouse
reported 100 for Performance, Accessibility, Best Practices, and SEO, with LCP
1.7 seconds, CLS 0, and Total Blocking Time 0 ms.

Search Console, Bing Webmaster Tools, external profile updates, and privacy
analytics require account ownership. The exact setup and monthly review loop are
documented in `SEO-OPERATIONS.md`.
