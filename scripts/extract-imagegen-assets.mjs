import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises'
import { basename, join } from 'node:path'
import { deflateSync, inflateSync } from 'node:zlib'

const generatedDir =
  '/Users/tanishqaggarwal/.codex/generated_images/019f2d9b-2ae2-7822-9bfd-88ddd615fb6a'

const sheets = [
  {
    group: 'avatar',
    source: `${generatedDir}/ig_0029dafb13c82caa016a499d127c1c819197d866e03c1d145e.png`,
    cols: 5,
    rows: 4,
    width: 1254,
    height: 1254,
    bleedInset: 0,
    names: [
      'avatar-idle-01',
      'avatar-idle-02-blink',
      'avatar-idle-03-breathe',
      'avatar-idle-04-look',
      'avatar-walk-01',
      'avatar-walk-02',
      'avatar-walk-03',
      'avatar-walk-04',
      'avatar-jump-up',
      'avatar-land',
      'avatar-point-right',
      'avatar-talk',
      'avatar-sit',
      'avatar-sleep',
      'avatar-hold-laptop',
      'avatar-hold-notebook',
      'avatar-idea-cube',
      'avatar-present-map',
      'avatar-health-scan',
      'avatar-celebrate',
    ],
  },
  {
    group: 'skills',
    source: `${generatedDir}/ig_0029dafb13c82caa016a499dbb4c808191ac2c04d85e756a44.png`,
    cols: 6,
    rows: 4,
    width: 1536,
    height: 1024,
    bleedInset: 0,
    names: [
      'skill-product-compass',
      'skill-idea-lightbulb',
      'skill-ai-cube',
      'skill-copy-pencil',
      'skill-automation-gear',
      'skill-code-brackets',
      'skill-growth-chart',
      'skill-open-book',
      'skill-health-scanner',
      'skill-web-screen',
      'skill-game-controller',
      'skill-outreach-plane',
      'skill-program-blueprint',
      'skill-judging-clipboard',
      'skill-community-people',
      'skill-research-magnifier',
      'skill-learning-path-map',
      'skill-hospital-cross-scanner',
      'skill-cursor-sparkle',
      'skill-folder',
      'skill-calendar',
      'skill-trophy-star',
      'skill-speech-bubble',
      'skill-settings-slider',
    ],
  },
  {
    group: 'proof-ui',
    source: `${generatedDir}/ig_0029dafb13c82caa016a499e0513e48191be09c2d5c812c95a.png`,
    cols: 6,
    rows: 4,
    width: 1536,
    height: 1024,
    bleedInset: 0,
    names: [
      'badge-iit-style-trophy',
      'badge-runner-up-star',
      'badge-scholarship-coin',
      'badge-global-reach',
      'badge-collaboration-handshake',
      'badge-hospital-testing',
      'badge-certificate',
      'badge-lab-flask',
      'badge-shield',
      'badge-crown',
      'ui-play-button',
      'ui-check-button',
      'ui-close-button',
      'ui-info-button',
      'ui-dialogue-bubble',
      'ui-map-button',
      'ui-lock-button',
      'ui-settings-button',
      'particle-yellow-sparkle',
      'particle-blue-sparkle',
      'particle-green-sparkle',
      'particle-cursor-trail',
      'particle-gray-dust',
      'particle-confetti-burst',
    ],
  },
  {
    group: 'world',
    source: `${generatedDir}/ig_0029dafb13c82caa016a499e5303ac819198f65332064ccf8b.png`,
    cols: 6,
    rows: 4,
    width: 1663,
    height: 945,
    bleedInset: 0,
    names: [
      'prop-study-desk-laptop',
      'prop-small-plant',
      'prop-planning-whiteboard',
      'prop-innovation-stage',
      'prop-book-stack',
      'prop-filing-cabinet',
      'prop-microscope',
      'prop-health-scanner-bed',
      'prop-future-portal',
      'prop-ladder',
      'prop-window',
      'prop-door',
      'tile-paper-floor',
      'tile-grass-floor',
      'tile-stone-floor',
      'tile-wood-floor',
      'tile-lab-wall',
      'tile-portal-floor',
      'room-profile-card',
      'room-topperly-learning',
      'room-project-grid-innovation',
      'room-aestrum-studio',
      'room-oroscan-health-lab',
      'room-future-portal',
    ],
  },
  {
    group: 'animated-portals',
    source: `${generatedDir}/ig_08227f67e45405dd016a4a1108fd20819192a1d50cb9407aa7.png`,
    cols: 5,
    rows: 4,
    width: 1536,
    height: 1024,
    bleedInset: 0,
    names: [
      'portal-future-idle-01',
      'portal-future-idle-02',
      'portal-future-idle-03',
      'portal-future-open-01',
      'portal-future-open-02',
      'portal-profile-doorway-idle',
      'portal-profile-doorway-glow',
      'portal-skills-doorway',
      'portal-projects-map-doorway',
      'portal-proof-wall-doorway',
      'portal-topperly-room',
      'portal-project-grid-arena',
      'portal-aestrum-studio',
      'portal-oroscan-lab',
      'portal-contact',
      'gate-unlock-closed',
      'gate-unlock-opening',
      'gate-unlock-open',
      'checkpoint-ring',
      'final-exit-door',
    ],
  },
  {
    group: 'animated-props',
    source: `${generatedDir}/ig_08227f67e45405dd016a4a1187d9d8819195d974d498bcd2c8.png`,
    cols: 5,
    rows: 4,
    width: 1536,
    height: 1024,
    bleedInset: 0,
    names: [
      'prop-laptop-glow-01',
      'prop-laptop-glow-02',
      'prop-notebook-pages-01',
      'prop-notebook-pages-02',
      'prop-desk-lamp-on',
      'prop-desk-lamp-glow',
      'prop-coffee-steam-01',
      'prop-coffee-steam-02',
      'prop-plant-sway-01',
      'prop-plant-sway-02',
      'prop-whiteboard-marker-01',
      'prop-whiteboard-marker-02',
      'prop-book-bounce-01',
      'prop-book-bounce-02',
      'prop-gear-rotate-01',
      'prop-gear-rotate-02',
      'prop-scanner-beam-01',
      'prop-scanner-beam-02',
      'prop-trophy-shine-01',
      'prop-trophy-shine-02',
    ],
  },
  {
    group: 'micro-effects',
    source: `${generatedDir}/ig_08227f67e45405dd016a4a121e79c4819187925b70fe0aab62.png`,
    cols: 5,
    rows: 4,
    width: 1536,
    height: 1024,
    bleedInset: 0,
    names: [
      'effect-cursor-sparkle-01',
      'effect-cursor-sparkle-02',
      'effect-hover-ring-01',
      'effect-hover-ring-02',
      'effect-click-burst-01',
      'effect-click-burst-02',
      'effect-section-unlock-01',
      'effect-section-unlock-02',
      'effect-inventory-pickup-01',
      'effect-inventory-pickup-02',
      'effect-proof-badge-unlock-01',
      'effect-proof-badge-unlock-02',
      'effect-scroll-dust-01',
      'effect-scroll-dust-02',
      'effect-confetti-01',
      'effect-confetti-02',
      'effect-path-arrow-pulse-01',
      'effect-path-arrow-pulse-02',
      'effect-checkpoint-flag-01',
      'effect-checkpoint-flag-02',
    ],
  },
  {
    group: 'room-details',
    source: `${generatedDir}/ig_08227f67e45405dd016a4a127ca1cc81918fec7dfb4b4192a0.png`,
    cols: 5,
    rows: 4,
    width: 1619,
    height: 971,
    bleedInset: 0,
    names: [
      'detail-profile-desk',
      'detail-school-bag',
      'detail-blazer-hanger',
      'detail-study-timetable',
      'detail-topperly-practice-screen',
      'detail-topperly-mock-paper-stack',
      'detail-topperly-revision-cards',
      'detail-project-grid-stage',
      'detail-project-grid-world-map',
      'detail-project-grid-judging-podium',
      'detail-aestrum-design-canvas',
      'detail-aestrum-automation-graph',
      'detail-aestrum-client-mockup',
      'detail-oroscan-scanner-console',
      'detail-oroscan-sample-tray',
      'detail-oroscan-hospital-monitor',
      'detail-scratch-block-stack',
      'detail-game-dev-joystick',
      'detail-level-platform',
      'detail-builder-toolbox',
    ],
  },
  {
    group: 'ui-motion',
    source: `${generatedDir}/ig_08227f67e45405dd016a4a13086cb08191b8808920f92b06c3.png`,
    cols: 5,
    rows: 4,
    width: 1619,
    height: 971,
    bleedInset: 0,
    names: [
      'ui-start-idle',
      'ui-start-hover',
      'ui-start-pressed',
      'ui-skip-idle',
      'ui-skip-hover',
      'ui-inventory-empty',
      'ui-inventory-filled',
      'ui-inventory-active',
      'ui-project-card-idle',
      'ui-project-card-hover',
      'ui-project-card-selected',
      'ui-dialogue-idle',
      'ui-dialogue-talking',
      'ui-progress-pip-01',
      'ui-progress-pip-02',
      'ui-minimap-marker-idle',
      'ui-minimap-marker-active',
      'ui-scroll-arrow-idle',
      'ui-scroll-arrow-active',
      'ui-contact-button',
    ],
  },
]

const root = join(process.cwd(), 'public', 'assets', 'imagegen-game')
const sheetsDir = join(root, 'source-sheets')
const pngDir = join(root, 'png')
const svgDir = join(root, 'svg')
const animatedSvgDir = join(root, 'animated-svg')

const toPosix = (value) => value.split('/public')[1]

const pngSignature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10])

const crcTable = Array.from({ length: 256 }, (_, index) => {
  let c = index
  for (let bit = 0; bit < 8; bit += 1) {
    c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
  }
  return c >>> 0
})

const crc32 = (buffer) => {
  let crc = 0xffffffff
  for (const byte of buffer) {
    crc = crcTable[(crc ^ byte) & 0xff] ^ (crc >>> 8)
  }
  return (crc ^ 0xffffffff) >>> 0
}

const createChunk = (type, data = Buffer.alloc(0)) => {
  const typeBuffer = Buffer.from(type)
  const length = Buffer.alloc(4)
  const crc = Buffer.alloc(4)
  length.writeUInt32BE(data.length)
  crc.writeUInt32BE(crc32(Buffer.concat([typeBuffer, data])))
  return Buffer.concat([length, typeBuffer, data, crc])
}

const paeth = (left, up, upLeft) => {
  const p = left + up - upLeft
  const pa = Math.abs(p - left)
  const pb = Math.abs(p - up)
  const pc = Math.abs(p - upLeft)

  if (pa <= pb && pa <= pc) return left
  if (pb <= pc) return up
  return upLeft
}

const readPng = (buffer) => {
  if (!buffer.subarray(0, 8).equals(pngSignature)) {
    throw new Error('Invalid PNG signature')
  }

  let offset = 8
  let width = 0
  let height = 0
  let bitDepth = 0
  let colorType = 0
  let interlace = 0
  const idatChunks = []

  while (offset < buffer.length) {
    const length = buffer.readUInt32BE(offset)
    const type = buffer.toString('ascii', offset + 4, offset + 8)
    const data = buffer.subarray(offset + 8, offset + 8 + length)

    if (type === 'IHDR') {
      width = data.readUInt32BE(0)
      height = data.readUInt32BE(4)
      bitDepth = data[8]
      colorType = data[9]
      interlace = data[12]
    } else if (type === 'IDAT') {
      idatChunks.push(data)
    } else if (type === 'IEND') {
      break
    }

    offset += length + 12
  }

  if (bitDepth !== 8 || interlace !== 0 || ![2, 6].includes(colorType)) {
    throw new Error(`Unsupported PNG format: bitDepth=${bitDepth}, colorType=${colorType}, interlace=${interlace}`)
  }

  const channels = colorType === 6 ? 4 : 3
  const rowLength = width * channels
  const inflated = inflateSync(Buffer.concat(idatChunks))
  const rgba = Buffer.alloc(width * height * 4)
  let inputOffset = 0
  let previous = Buffer.alloc(rowLength)

  for (let y = 0; y < height; y += 1) {
    const filter = inflated[inputOffset]
    inputOffset += 1
    const row = Buffer.from(inflated.subarray(inputOffset, inputOffset + rowLength))
    inputOffset += rowLength

    for (let x = 0; x < rowLength; x += 1) {
      const left = x >= channels ? row[x - channels] : 0
      const up = previous[x] || 0
      const upLeft = x >= channels ? previous[x - channels] || 0 : 0

      if (filter === 1) {
        row[x] = (row[x] + left) & 0xff
      } else if (filter === 2) {
        row[x] = (row[x] + up) & 0xff
      } else if (filter === 3) {
        row[x] = (row[x] + Math.floor((left + up) / 2)) & 0xff
      } else if (filter === 4) {
        row[x] = (row[x] + paeth(left, up, upLeft)) & 0xff
      } else if (filter !== 0) {
        throw new Error(`Unsupported PNG filter: ${filter}`)
      }
    }

    for (let x = 0; x < width; x += 1) {
      const sourceIndex = x * channels
      const targetIndex = (y * width + x) * 4
      rgba[targetIndex] = row[sourceIndex]
      rgba[targetIndex + 1] = row[sourceIndex + 1]
      rgba[targetIndex + 2] = row[sourceIndex + 2]
      rgba[targetIndex + 3] = channels === 4 ? row[sourceIndex + 3] : 255
    }

    previous = row
  }

  return { width, height, rgba }
}

const writePng = ({ width, height, rgba }) => {
  const ihdr = Buffer.alloc(13)
  ihdr.writeUInt32BE(width, 0)
  ihdr.writeUInt32BE(height, 4)
  ihdr[8] = 8
  ihdr[9] = 6
  ihdr[10] = 0
  ihdr[11] = 0
  ihdr[12] = 0

  const rowLength = width * 4
  const raw = Buffer.alloc((rowLength + 1) * height)

  for (let y = 0; y < height; y += 1) {
    const rawOffset = y * (rowLength + 1)
    raw[rawOffset] = 0
    rgba.copy(raw, rawOffset + 1, y * rowLength, y * rowLength + rowLength)
  }

  return Buffer.concat([
    pngSignature,
    createChunk('IHDR', ihdr),
    createChunk('IDAT', deflateSync(raw)),
    createChunk('IEND'),
  ])
}

const cropPng = (image, box) => {
  const width = box.x2 - box.x1
  const height = box.y2 - box.y1
  const rgba = Buffer.alloc(width * height * 4)

  for (let y = 0; y < height; y += 1) {
    const sourceStart = ((box.y1 + y) * image.width + box.x1) * 4
    const sourceEnd = sourceStart + width * 4
    image.rgba.copy(rgba, y * width * 4, sourceStart, sourceEnd)
  }

  return { width, height, rgba }
}

const getMotion = (name, group) => {
  const token = `${group}-${name}`

  if (/portal|gate|checkpoint|exit|doorway/.test(token)) {
    return { animation: 'portalPulse', duration: '2.8s', timing: 'steps(4, end)' }
  }

  if (/gear|rotate/.test(token)) {
    return { animation: 'softTilt', duration: '3.2s', timing: 'steps(3, end)' }
  }

  if (/sparkle|glow|shine|confetti|effect|particle|burst|dust|trail|pulse|ring|beam/.test(token)) {
    return { animation: 'twinkle', duration: '2.2s', timing: 'steps(4, end)' }
  }

  if (/ui-|button|card|dialogue|slot|pip|marker|arrow|progress|minimap|contact/.test(token)) {
    return { animation: 'buttonBreathe', duration: '2.4s', timing: 'steps(3, end)' }
  }

  return { animation: 'float', duration: '3.4s', timing: 'steps(4, end)' }
}

const createAnimatedSvg = ({ name, group, encoded, width, height }) => {
  const motion = getMotion(name, group)

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="-8 -8 ${width + 16} ${height + 16}" role="img" aria-label="${name}">
  <style>
    .asset-motion {
      animation: ${motion.animation} ${motion.duration} ${motion.timing} infinite;
      transform-box: fill-box;
      transform-origin: center;
    }

    @keyframes portalPulse {
      0%, 100% { opacity: .92; transform: scale(1); }
      50% { opacity: 1; transform: scale(1.035); }
    }

    @keyframes twinkle {
      0%, 100% { opacity: .82; transform: translate(0, 0) scale(1); }
      40% { opacity: 1; transform: translate(0, -2px) scale(1.025); }
      70% { opacity: .94; transform: translate(1px, 0) scale(1); }
    }

    @keyframes float {
      0%, 100% { transform: translate(0, 0); }
      50% { transform: translate(0, -3px); }
    }

    @keyframes buttonBreathe {
      0%, 100% { transform: translate(0, 0) scale(1); }
      50% { transform: translate(0, 1px) scale(.985); }
    }

    @keyframes softTilt {
      0%, 100% { transform: rotate(-1deg); }
      50% { transform: rotate(1deg); }
    }

    @media (prefers-reduced-motion: reduce) {
      .asset-motion { animation: none; }
    }
  </style>
  <g class="asset-motion">
    <image href="data:image/png;base64,${encoded}" width="${width}" height="${height}" preserveAspectRatio="xMidYMid meet"/>
  </g>
</svg>
`
}

await mkdir(sheetsDir, { recursive: true })
await mkdir(pngDir, { recursive: true })
await mkdir(svgDir, { recursive: true })
await mkdir(animatedSvgDir, { recursive: true })

const assets = []

for (const sheet of sheets) {
  const sourceName = `${sheet.group}-source.png`
  const sourceCopy = join(sheetsDir, sourceName)
  await copyFile(sheet.source, sourceCopy)
  const sourceImage = readPng(await readFile(sourceCopy))

  if (sourceImage.width !== sheet.width || sourceImage.height !== sheet.height) {
    throw new Error(
      `${sheet.group} source size mismatch: expected ${sheet.width}x${sheet.height}, got ${sourceImage.width}x${sourceImage.height}`,
    )
  }

  for (let index = 0; index < sheet.names.length; index += 1) {
    const col = index % sheet.cols
    const row = Math.floor(index / sheet.cols)
    const name = sheet.names[index]
    const pngName = `${name}.png`
    const svgName = `${name}.svg`
    const animatedSvgName = `${name}.svg`
    const pngPath = join(pngDir, pngName)
    const svgPath = join(svgDir, svgName)
    const animatedSvgPath = join(animatedSvgDir, animatedSvgName)
    const rawX1 = Math.round((col * sheet.width) / sheet.cols)
    const rawX2 = Math.round(((col + 1) * sheet.width) / sheet.cols)
    const rawY1 = Math.round((row * sheet.height) / sheet.rows)
    const rawY2 = Math.round(((row + 1) * sheet.height) / sheet.rows)
    const rawCellW = rawX2 - rawX1
    const rawCellH = rawY2 - rawY1
    const inset = sheet.bleedInset ?? 0
    const insetX = Math.min(inset, Math.floor(rawCellW / 12))
    const insetY = Math.min(inset, Math.floor(rawCellH / 12))
    const x1 = rawX1 + insetX
    const x2 = rawX2 - insetX
    const y1 = rawY1 + insetY
    const y2 = rawY2 - insetY
    const cellW = x2 - x1
    const cellH = y2 - y1

    const cropped = cropPng(sourceImage, { x1, y1, x2, y2 })
    await writeFile(pngPath, writePng(cropped))

    const data = await readFile(pngPath)
    const encoded = data.toString('base64')
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${cellW}" height="${cellH}" viewBox="0 0 ${cellW} ${cellH}" role="img" aria-label="${name}">
  <image href="data:image/png;base64,${encoded}" width="${cellW}" height="${cellH}" preserveAspectRatio="xMidYMid meet"/>
</svg>
`
    await writeFile(svgPath, svg)
    await writeFile(
      animatedSvgPath,
      createAnimatedSvg({ name, group: sheet.group, encoded, width: cellW, height: cellH }),
    )

    assets.push({
      name,
      group: sheet.group,
      sourceSheet: `/assets/imagegen-game/source-sheets/${sourceName}`,
      png: `/assets/imagegen-game/png/${pngName}`,
      svg: `/assets/imagegen-game/svg/${svgName}`,
      animatedSvg: `/assets/imagegen-game/animated-svg/${animatedSvgName}`,
      cell: { col, row, width: cellW, height: cellH },
    })
  }
}

const manifest = {
  generatedFrom: sheets.map((sheet) => basename(sheet.source)),
  count: assets.length,
  note:
    'Assets were generated as imagegen source sheets, cropped into individual PNG files, then wrapped into static and subtly animated self-contained SVG files.',
  animated: true,
  groups: assets.reduce((acc, asset) => {
    acc[asset.group] = (acc[asset.group] || 0) + 1
    return acc
  }, {}),
  assets,
}

await writeFile(join(root, 'manifest.json'), `${JSON.stringify(manifest, null, 2)}\n`)

const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Imagegen Portfolio Game Assets</title>
    <style>
      :root {
        color: #17140f;
        background: #fffaf0;
        font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
      }

      * {
        box-sizing: border-box;
      }

      body {
        margin: 0;
        padding: 32px;
        background:
          linear-gradient(#f0e8d8 1px, transparent 1px),
          linear-gradient(90deg, #f0e8d8 1px, transparent 1px),
          #fffaf0;
        background-size: 20px 20px;
      }

      header {
        max-width: 1180px;
        margin: 0 auto 28px;
      }

      h1 {
        max-width: 900px;
        margin: 0;
        font-size: clamp(2rem, 6vw, 5rem);
        line-height: 0.95;
        letter-spacing: 0;
      }

      p {
        max-width: 760px;
        color: #6b6256;
        line-height: 1.6;
      }

      .asset-note {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        margin-top: 18px;
      }

      .asset-note span {
        padding: 6px 8px;
        border: 2px solid #17140f;
        background: #fffaf0;
        font-size: 0.75rem;
      }

      .sheet {
        display: block;
        width: min(100%, 1180px);
        margin: 24px auto;
        border: 3px solid #17140f;
        background: #fffaf0;
      }

      .group {
        max-width: 1180px;
        margin: 44px auto;
      }

      h2 {
        margin: 0 0 16px;
        font-size: 1.3rem;
      }

      .grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(118px, 1fr));
        gap: 12px;
      }

      figure {
        display: grid;
        gap: 8px;
        min-height: 168px;
        margin: 0;
        padding: 10px;
        background: rgba(255, 250, 240, 0.78);
        border: 2px solid #17140f;
      }

      figure img {
        width: 100%;
        aspect-ratio: 1;
        object-fit: contain;
        image-rendering: auto;
        background: #fffaf0;
      }

      figcaption {
        overflow-wrap: anywhere;
        color: #6b6256;
        font-size: 0.68rem;
        line-height: 1.25;
      }
    </style>
  </head>
  <body>
    <header>
      <h1>Imagegen Portfolio Game Assets</h1>
      <p>${manifest.count} individual assets generated from imagegen source sheets, cropped as PNG, and wrapped as self-contained static + animated SVG. This preview renders the animated wrappers.</p>
      <div class="asset-note">
        <span>PNG crops: ${manifest.count}</span>
        <span>Static SVG: ${manifest.count}</span>
        <span>Animated SVG: ${manifest.count}</span>
        <span>Source sheets: ${sheets.length}</span>
      </div>
    </header>

    ${Object.entries(manifest.groups)
      .map(([group]) => {
        const groupAssets = assets.filter((asset) => asset.group === group)
        return `<section class="group">
      <h2>${group}</h2>
      <div class="grid">
        ${groupAssets
          .map(
            (asset) => `<figure>
          <img src="${asset.animatedSvg}" alt="${asset.name}" loading="lazy" decoding="async" />
          <figcaption>${asset.name}</figcaption>
        </figure>`,
          )
          .join('\n')}
      </div>
    </section>`
      })
      .join('\n')}

    <section class="group">
      <h2>source sheets</h2>
      ${sheets
        .map(
          (sheet) =>
            `<img class="sheet" src="${`/assets/imagegen-game/source-sheets/${sheet.group}-source.png`}" alt="${sheet.group} source sheet" loading="lazy" decoding="async" />`,
        )
        .join('\n')}
    </section>
  </body>
</html>
`

await writeFile(join(root, 'preview.html'), html)

console.log(JSON.stringify({ output: toPosix(root), count: assets.length, groups: manifest.groups }, null, 2))
