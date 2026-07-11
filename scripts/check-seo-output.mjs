import { access, readFile, stat } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { routeDefinitions } from '../src/content/siteContent.js'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const distDir = path.join(root, 'dist')
const failures = []

function fail(message) {
  failures.push(message)
}

function htmlPath(route) {
  if (route.path === '/') return path.join(distDir, 'index.html')
  return path.join(distDir, route.path.replace(/^\//, ''), 'index.html')
}

for (const route of routeDefinitions) {
  const file = htmlPath(route)
  let html = ''
  try {
    html = await readFile(file, 'utf8')
  } catch {
    fail(`${route.path}: missing prerendered HTML`)
    continue
  }

  if (!html.includes(`<title>${route.title.replaceAll('&', '&amp;')}</title>`) && !html.includes(`<title>${route.title}</title>`)) {
    fail(`${route.path}: title does not match route definition`)
  }
  if (!html.includes(`rel="canonical" href="https://tanishq.work${route.path}"`)) {
    fail(`${route.path}: canonical URL missing or incorrect`)
  }
  if (!html.includes(route.description.replaceAll('&', '&amp;'))) {
    fail(`${route.path}: description missing`)
  }
  const h1Count = (html.match(/<h1[\s>]/g) || []).length
  if (!route.noindex && h1Count !== 1) {
    fail(`${route.path}: expected exactly one prerendered H1, found ${h1Count}`)
  }
  if (!route.noindex && html.includes('<div id="root"></div>')) {
    fail(`${route.path}: empty app shell was not prerendered`)
  }
  if (route.noindex && !html.includes('noindex, follow')) {
    fail(`${route.path}: expected noindex directive missing`)
  }
  if (!route.noindex && html.includes('noindex')) {
    fail(`${route.path}: indexable route contains noindex`)
  }
  if (!route.noindex && !html.includes('data-route-schema')) {
    fail(`${route.path}: route JSON-LD missing`)
  }
  if (!route.noindex) {
    const schemaMatch = html.match(/<script type="application\/ld\+json" data-route-schema>([\s\S]*?)<\/script>/)
    try {
      const schema = JSON.parse(schemaMatch?.[1] || '')
      const person = schema['@graph']?.find((item) => item['@type'] === 'Person')
      if (person?.['@id'] !== 'https://tanishq.work/#tanishq-aggarwal') {
        fail(`${route.path}: canonical Person entity ID missing from schema`)
      }
    } catch {
      fail(`${route.path}: route JSON-LD is not valid JSON`)
    }
  }
}

const sitemap = await readFile(path.join(distDir, 'sitemap.xml'), 'utf8')
for (const route of routeDefinitions.filter((item) => !item.noindex)) {
  if (!sitemap.includes(`<loc>https://tanishq.work${route.path}</loc>`)) {
    fail(`sitemap.xml: ${route.path} missing`)
  }
}
if (sitemap.includes('<loc>https://tanishq.work/game/</loc>')) {
  fail('sitemap.xml: noindex game route must not be listed')
}

const imageSitemap = await readFile(path.join(distDir, 'image-sitemap.xml'), 'utf8')
if (!imageSitemap.includes('tanishq-aggarwal-product-builder-4x3.jpg')) {
  fail('image-sitemap.xml: canonical portrait missing')
}
if (!imageSitemap.includes('project-grid-case-study.jpg')) {
  fail('image-sitemap.xml: Project GRID case-study image missing')
}

for (const filename of [
  'tanishq-aggarwal-student-founder-1x1.jpg',
  'tanishq-aggarwal-product-builder-4x3.jpg',
  'tanishq-aggarwal-portfolio-16x9.jpg',
  'tanishq-aggarwal-open-graph.jpg',
  'topperly-case-study.webp',
  'project-grid-case-study.webp',
  'aestrum-case-study.webp',
  'oroscan-case-study.webp',
]) {
  const file = path.join(distDir, 'assets', 'seo', filename)
  try {
    await access(file)
    const details = await stat(file)
    if (details.size > 220_000) fail(`${filename}: exceeds 220 KB SEO image target`)
  } catch {
    fail(`${filename}: generated SEO image missing`)
  }
}

for (const filename of ['robots.txt', 'llms.txt', 'rss.xml', '404.html']) {
  try {
    await access(path.join(distDir, filename))
  } catch {
    fail(`${filename}: required output missing`)
  }
}

if (failures.length) {
  console.error(`SEO output check failed (${failures.length}):`)
  failures.forEach((failure) => console.error(`- ${failure}`))
  process.exit(1)
}

console.log(`SEO output check passed for ${routeDefinitions.length} routes.`)
