import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import {
  LAST_UPDATED,
  SITE_ORIGIN,
  absoluteUrl,
  buildSchema,
  notes,
  person,
  projects,
  routeDefinitions,
} from '../src/content/siteContent.js'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const distDir = path.join(root, 'dist')
const ssrEntry = path.join(root, 'dist-ssr', 'entry-server.js')
const template = await readFile(path.join(distDir, 'index.html'), 'utf8')
const { render } = await import(`${pathToFileURL(ssrEntry).href}?v=${Date.now()}`)

const notFoundRoute = {
  path: '/404.html',
  kind: 'not-found',
  title: `Page not found | ${person.name}`,
  description: 'Return to the official portfolio of Tanishq Aggarwal.',
  image: person.images.openGraph,
  noindex: true,
}

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;')
}

function routeImageDimensions(route) {
  if (route.kind === 'about') return { width: 1600, height: 900 }
  return { width: 1200, height: 630 }
}

function buildSeoHead(route) {
  const canonical = absoluteUrl(route.path)
  const image = absoluteUrl(route.image)
  const dimensions = routeImageDimensions(route)
  const ogType = route.kind === 'note' ? 'article' : route.kind === 'home' || route.kind === 'about' ? 'profile' : 'website'
  const robots = route.noindex
    ? 'noindex, follow, max-image-preview:large'
    : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
  const preload = route.kind === 'home'
    ? '<link rel="preload" as="image" href="/assets/seo/tanishq-aggarwal-portfolio-16x9.webp" type="image/webp" fetchpriority="high" />'
    : route.kind === 'about'
      ? '<link rel="preload" as="image" href="/assets/seo/tanishq-aggarwal-product-builder-4x3.webp" type="image/webp" fetchpriority="high" />'
      : ''
  const schema = route.noindex ? null : buildSchema(route)
  const verification = [
    process.env.GOOGLE_SITE_VERIFICATION
      ? `<meta name="google-site-verification" content="${escapeHtml(process.env.GOOGLE_SITE_VERIFICATION)}" />`
      : '',
    process.env.BING_SITE_VERIFICATION
      ? `<meta name="msvalidate.01" content="${escapeHtml(process.env.BING_SITE_VERIFICATION)}" />`
      : '',
  ].filter(Boolean).join('\n    ')

  return `<!-- SEO:START -->
    <meta name="description" content="${escapeHtml(route.description)}" />
    <meta name="author" content="Tanishq Aggarwal" />
    <meta name="robots" content="${robots}" />
    <meta name="googlebot" content="${robots}" />
    <meta name="theme-color" content="#111827" />
    ${verification}
    <link rel="canonical" href="${canonical}" />
    <link rel="alternate" type="application/rss+xml" title="Build Notes by Tanishq Aggarwal" href="${SITE_ORIGIN}/rss.xml" />
    <link rel="me" href="${person.linkedin}" />
    <link rel="me" href="${person.github}" />
    ${preload}
    <meta property="og:locale" content="en_IN" />
    <meta property="og:site_name" content="Tanishq Aggarwal" />
    <meta property="og:title" content="${escapeHtml(route.title)}" />
    <meta property="og:description" content="${escapeHtml(route.description)}" />
    <meta property="og:type" content="${ogType}" />
    ${ogType === 'profile' ? '<meta property="profile:first_name" content="Tanishq" />\n    <meta property="profile:last_name" content="Aggarwal" />' : ''}
    <meta property="og:url" content="${canonical}" />
    <meta property="og:image" content="${image}" />
    <meta property="og:image:width" content="${dimensions.width}" />
    <meta property="og:image:height" content="${dimensions.height}" />
    <meta property="og:image:type" content="image/jpeg" />
    <meta property="og:image:alt" content="${escapeHtml(route.title)}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(route.title)}" />
    <meta name="twitter:description" content="${escapeHtml(route.description)}" />
    <meta name="twitter:image" content="${image}" />
    <meta name="twitter:image:alt" content="${escapeHtml(route.title)}" />
    <title>${escapeHtml(route.title)}</title>
    ${schema ? `<script type="application/ld+json" data-route-schema>${JSON.stringify(schema).replaceAll('<', '\\u003c')}</script>` : ''}
    <!-- SEO:END -->`
}

function outputPath(route) {
  if (route.path === '/') return path.join(distDir, 'index.html')
  if (route.path === '/404.html') return path.join(distDir, '404.html')
  return path.join(distDir, route.path.replace(/^\//, ''), 'index.html')
}

for (const route of [...routeDefinitions, notFoundRoute]) {
  const markup = route.kind === 'game' ? '' : render(route.path)
  const html = template
    .replace(/<!-- SEO:START -->[\s\S]*?<!-- SEO:END -->/, buildSeoHead(route))
    .replace('<div id="root"></div>', `<div id="root">${markup}</div>`)
  const destination = outputPath(route)
  await mkdir(path.dirname(destination), { recursive: true })
  await writeFile(destination, html)
}

const indexableRoutes = routeDefinitions.filter((route) => !route.noindex)
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${indexableRoutes.map((route) => `  <url>
    <loc>${absoluteUrl(route.path)}</loc>
    <lastmod>${LAST_UPDATED}</lastmod>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority.toFixed(1)}</priority>
  </url>`).join('\n')}
</urlset>
`

const imageEntries = [
  {
    path: '/',
    images: [{
      loc: person.images.wide,
      title: 'Tanishq Aggarwal, student founder and product builder',
      caption: 'Official portfolio portrait of Tanishq Aggarwal in Delhi, India.',
    }],
  },
  {
    path: '/about/tanishq-aggarwal/',
    images: [{
      loc: person.images.fourThree,
      title: 'Official portrait of Tanishq Aggarwal',
      caption: 'Tanishq Aggarwal is a Class 12 student founder and product builder in Delhi.',
    }],
  },
  ...projects.map((project) => ({
    path: `/projects/${project.slug}/`,
    images: [project.image, ...project.secondaryImages].map((image) => ({
      loc: image.src,
      title: image.alt,
      caption: image.caption,
    })),
  })),
  ...notes.map((note) => ({
    path: `/notes/${note.slug}/`,
    images: [{
      loc: note.image,
      title: note.title,
      caption: `${note.title}, written by Tanishq Aggarwal.`,
    }],
  })),
]

const imageSitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${imageEntries.map((entry) => `  <url>
    <loc>${absoluteUrl(entry.path)}</loc>
${entry.images.map((image) => `    <image:image>
      <image:loc>${absoluteUrl(image.loc)}</image:loc>
      <image:title>${escapeHtml(image.title)}</image:title>
      <image:caption>${escapeHtml(image.caption)}</image:caption>
    </image:image>`).join('\n')}
  </url>`).join('\n')}
</urlset>
`

const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Build Notes by Tanishq Aggarwal</title>
    <link>${SITE_ORIGIN}/notes/</link>
    <description>First-person notes about education products, student innovation programs, interface design, and founder systems.</description>
    <language>en-IN</language>
    <lastBuildDate>${new Date(`${LAST_UPDATED}T12:00:00+05:30`).toUTCString()}</lastBuildDate>
    <atom:link href="${SITE_ORIGIN}/rss.xml" rel="self" type="application/rss+xml" />
${notes.map((note) => `    <item>
      <title>${escapeHtml(note.title)}</title>
      <link>${SITE_ORIGIN}/notes/${note.slug}/</link>
      <guid isPermaLink="true">${SITE_ORIGIN}/notes/${note.slug}/</guid>
      <pubDate>${new Date(`${note.datePublished}T12:00:00+05:30`).toUTCString()}</pubDate>
      <description>${escapeHtml(note.summary)}</description>
    </item>`).join('\n')}
  </channel>
</rss>
`

const llms = `# Tanishq Aggarwal

> Tanishq Aggarwal is a Delhi-based Class 12 student founder and product builder focused on education technology, student innovation programs, product design, automation, game mechanics, and early health-tech prototypes.

## Canonical identity

- [Official profile](${SITE_ORIGIN}/about/tanishq-aggarwal/): Biography, education, interests, skills, roles, and evidence boundaries.
- [LinkedIn](${person.linkedin}): Official professional profile.
- [GitHub](${person.github}): Official public code profile.

## Project case studies

${projects.map((project) => `- [${project.name}](${SITE_ORIGIN}/projects/${project.slug}/): ${project.summary}`).join('\n')}

## First-person build notes

${notes.map((note) => `- [${note.title}](${SITE_ORIGIN}/notes/${note.slug}/): ${note.summary}`).join('\n')}

## Verified public references

- [Aurora official site](https://aurora.projectgrid.org/): Program structure, tracks, shortlist, finalists, and partners.
- [Aurora on Devpost](https://aurora-global-hackathon-grid.devpost.com/): Public participant count, rules, schedule, and organizer listing.
- [Project GRID on LinkedIn](https://www.linkedin.com/company/project-grid-global): Public organization profile.

## Claim policy

- Public claims link to their source on the relevant case-study page.
- Privately documented roles and awards are labelled as private proof.
- Oroscan is described as an early prototype; no diagnosis or clinical-efficacy claim is made.
- Generated portfolio illustrations are presented as illustrations, not documentary photographs or production screenshots.
`

const robots = `User-agent: *
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: GPTBot
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: CCBot
Disallow: /

User-agent: Bytespider
Disallow: /

User-agent: cohere-ai
Disallow: /

Sitemap: ${SITE_ORIGIN}/sitemap.xml
Sitemap: ${SITE_ORIGIN}/image-sitemap.xml
`

await Promise.all([
  writeFile(path.join(distDir, 'sitemap.xml'), sitemap),
  writeFile(path.join(distDir, 'image-sitemap.xml'), imageSitemap),
  writeFile(path.join(distDir, 'rss.xml'), rss),
  writeFile(path.join(distDir, 'llms.txt'), llms),
  writeFile(path.join(distDir, 'robots.txt'), robots),
])

await rm(path.join(root, 'dist-ssr'), { recursive: true, force: true })
console.log(`Prerendered ${routeDefinitions.length + 1} routes and generated SEO discovery files.`)
