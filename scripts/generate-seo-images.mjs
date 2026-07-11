import { mkdir } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'
import { person, projects } from '../src/content/siteContent.js'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const publicDir = path.join(root, 'public')
const outputDir = path.join(publicDir, 'assets', 'seo')
const sourcePortrait = path.join(publicDir, 'assets', 'tanishq-linkedin-headshot.png')

await mkdir(outputDir, { recursive: true })

function escapeXml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;')
}

function xmpMetadata({ title, description, algorithmic = false }) {
  const digitalSource = algorithmic
    ? 'http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia'
    : 'http://cv.iptc.org/newscodes/digitalsourcetype/digitalCapture'

  return `<?xpacket begin="" id="W5M0MpCehiHzreSzNTczkc9d"?>
<x:xmpmeta xmlns:x="adobe:ns:meta/">
  <rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#">
    <rdf:Description rdf:about=""
      xmlns:dc="http://purl.org/dc/elements/1.1/"
      xmlns:photoshop="http://ns.adobe.com/photoshop/1.0/"
      xmlns:xmpRights="http://ns.adobe.com/xap/1.0/rights/"
      xmlns:Iptc4xmpExt="http://iptc.org/std/Iptc4xmpExt/2008-02-29/"
      photoshop:Credit="Tanishq Aggarwal portfolio"
      xmpRights:Marked="True"
      xmpRights:WebStatement="${escapeXml(person.linkedin)}"
      Iptc4xmpExt:DigitalSourceType="${digitalSource}">
      <dc:title><rdf:Alt><rdf:li xml:lang="x-default">${escapeXml(title)}</rdf:li></rdf:Alt></dc:title>
      <dc:description><rdf:Alt><rdf:li xml:lang="x-default">${escapeXml(description)}</rdf:li></rdf:Alt></dc:description>
      <dc:rights><rdf:Alt><rdf:li xml:lang="x-default">Copyright 2026 Tanishq Aggarwal</rdf:li></rdf:Alt></dc:rights>
    </rdf:Description>
  </rdf:RDF>
</x:xmpmeta>
<?xpacket end="w"?>`
}

async function portraitBuffer(variant) {
  if (variant.name.endsWith('16x9')) {
    const background = await sharp(sourcePortrait)
      .resize(variant.width, variant.height, { fit: 'cover', position: 'centre' })
      .blur(28)
      .modulate({ brightness: 0.48, saturation: 0.78 })
      .toBuffer()
    const foreground = await sharp(sourcePortrait)
      .resize({ width: variant.height, height: variant.height, fit: 'cover', position: 'north' })
      .toBuffer()

    return sharp(background)
      .composite([{ input: foreground, left: variant.width - variant.height, top: 0 }])
      .toBuffer()
  }

  return sharp(sourcePortrait)
    .resize(variant.width, variant.height, {
      fit: 'cover',
      position: variant.name.endsWith('4x3') ? 'north' : 'centre',
      kernel: sharp.kernel.lanczos3,
    })
    .toBuffer()
}

async function writeResponsivePortrait(variant) {
  const base = await portraitBuffer(variant)
  const metadata = xmpMetadata({
    title: variant.title,
    description: variant.description,
  })
  const widths = [...new Set([400, 800, variant.width].filter((width) => width <= variant.width))]

  for (const width of widths) {
    const suffix = width === variant.width ? '' : `-${width}`
    const pipeline = sharp(base).resize({ width, withoutEnlargement: true }).withXmp(metadata)

    await pipeline.clone().avif({ quality: 58, effort: 5 }).toFile(path.join(outputDir, `${variant.name}${suffix}.avif`))
    await pipeline.clone().webp({ quality: 82, effort: 5 }).toFile(path.join(outputDir, `${variant.name}${suffix}.webp`))
    await pipeline.clone().jpeg({ quality: 86, progressive: true, mozjpeg: true }).toFile(path.join(outputDir, `${variant.name}${suffix}.jpg`))
  }
}

const portraitVariants = [
  {
    name: 'tanishq-aggarwal-student-founder-1x1',
    width: 1200,
    height: 1200,
    title: 'Tanishq Aggarwal, student founder',
    description: 'Official square portrait of Tanishq Aggarwal, a student founder and product builder in Delhi, India.',
  },
  {
    name: 'tanishq-aggarwal-product-builder-4x3',
    width: 1200,
    height: 900,
    title: 'Tanishq Aggarwal, product builder',
    description: 'Official portrait of Tanishq Aggarwal for his public profile and project portfolio.',
  },
  {
    name: 'tanishq-aggarwal-portfolio-16x9',
    width: 1600,
    height: 900,
    title: 'Tanishq Aggarwal portfolio portrait',
    description: 'Wide official portfolio portrait of Tanishq Aggarwal, student founder and product builder.',
  },
]

for (const variant of portraitVariants) {
  await writeResponsivePortrait(variant)
}

function socialOverlay({ eyebrow, title, description, accent = '#c9ff3d' }) {
  const safeTitle = escapeXml(title)
  const safeDescription = escapeXml(description)
  const safeEyebrow = escapeXml(eyebrow.toUpperCase())

  return Buffer.from(`
    <svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
      <rect width="1200" height="630" fill="#07101f" fill-opacity="0.46"/>
      <rect x="56" y="54" width="38" height="38" fill="${accent}"/>
      <text x="75" y="79" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="800" fill="#122000">TA</text>
      <text x="112" y="79" font-family="Arial, sans-serif" font-size="18" font-weight="700" fill="#ffffff">Tanishq Aggarwal</text>
      <text x="58" y="404" font-family="Arial, sans-serif" font-size="16" font-weight="700" fill="${accent}">${safeEyebrow}</text>
      <text x="56" y="482" font-family="Arial, sans-serif" font-size="68" font-weight="850" fill="#ffffff">${safeTitle}</text>
      <text x="58" y="535" font-family="Arial, sans-serif" font-size="22" font-weight="500" fill="#e5e7eb">${safeDescription}</text>
      <text x="58" y="585" font-family="Courier New, monospace" font-size="15" font-weight="700" fill="#ffffff">TANISHQ.WORK</text>
    </svg>
  `)
}

async function writeSocialImage({ output, background, eyebrow, title, description, algorithmic }) {
  const backgroundPath = path.join(publicDir, background.replace(/^\//, ''))
  const base = await sharp(backgroundPath)
    .resize(1200, 630, { fit: 'cover', position: 'centre' })
    .modulate({ brightness: 0.55, saturation: 0.88 })
    .toBuffer()
  const metadata = xmpMetadata({
    title: `${title} by Tanishq Aggarwal`,
    description,
    algorithmic,
  })

  await sharp(base)
    .composite([{ input: socialOverlay({ eyebrow, title, description }), top: 0, left: 0 }])
    .withXmp(metadata)
    .jpeg({ quality: 88, progressive: true, mozjpeg: true })
    .toFile(path.join(outputDir, output))
}

async function writeCaseStudyImage({ source, slug, title, description, contain = false }) {
  const sourcePath = path.join(publicDir, source.replace(/^\//, ''))
  const metadata = xmpMetadata({ title, description, algorithmic: true })
  const background = contain
    ? await sharp({ create: { width: 1600, height: 900, channels: 3, background: '#091525' } })
        .composite([{
          input: await sharp(sourcePath).resize(980, 760, { fit: 'inside' }).png().toBuffer(),
          gravity: 'centre',
        }])
        .png()
        .toBuffer()
    : await sharp(sourcePath).resize(1600, 900, { fit: 'cover', position: 'centre' }).toBuffer()

  await sharp(background)
    .withXmp(metadata)
    .webp({ quality: 80, effort: 5 })
    .toFile(path.join(outputDir, `${slug}.webp`))
  await sharp(background)
    .withXmp(metadata)
    .jpeg({ quality: 84, progressive: true, mozjpeg: true })
    .toFile(path.join(outputDir, `${slug}.jpg`))
}

await writeSocialImage({
  output: 'tanishq-aggarwal-open-graph.jpg',
  background: '/assets/seo/tanishq-aggarwal-portfolio-16x9.jpg',
  eyebrow: 'Official portfolio',
  title: 'Tanishq Aggarwal',
  description: 'Student founder and product builder in Delhi',
  algorithmic: false,
})

for (const project of projects) {
  await writeCaseStudyImage({
    source: project.image.source,
    slug: `${project.slug}-case-study`,
    title: project.image.alt,
    description: project.image.caption,
    contain: project.slug === 'oroscan',
  })
  await writeSocialImage({
    output: path.basename(project.ogImage),
    background: project.image.source,
    eyebrow: 'Project case study',
    title: project.name,
    description: project.role,
    algorithmic: true,
  })
}

await writeCaseStudyImage({
  source: '/assets/ta-dark-video-timeline.png',
  slug: 'aestrum-interface-study',
  title: 'Dark Aestrum portfolio timeline and responsive interface study',
  description: 'An Aestrum visual direction exploring a darker system, timeline navigation, and responsive storytelling.',
})

await writeSocialImage({
  output: 'tanishq-aggarwal-pixel-portfolio.jpg',
  background: '/assets/imagegen-game/pixel-avatar/concepts/background-room-platform.png',
  eyebrow: 'Interactive portfolio',
  title: 'Pixel portfolio',
  description: 'Walk through the projects, systems, and story',
  algorithmic: true,
})

console.log(`Generated SEO images in ${outputDir}`)
