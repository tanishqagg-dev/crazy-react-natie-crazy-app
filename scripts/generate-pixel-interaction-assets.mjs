import { mkdir, writeFile } from 'node:fs/promises'
import { join } from 'node:path'

const outputRoot = join(process.cwd(), 'public', 'assets', 'imagegen-game', 'pixel-avatar', 'game-assets')

const c = {
  ink: '#17140f',
  paper: '#fffaf0',
  paper2: '#f2ead8',
  hair: '#121212',
  suit: '#171b22',
  suit2: '#2b3038',
  gold: '#ffd45a',
  gold2: '#f0a91f',
  blue: '#63b7ff',
  blue2: '#2c73b8',
  green: '#82d68f',
  green2: '#3b9552',
  red: '#ef5d54',
  orange: '#ff8a4a',
  purple: '#9b74ff',
  gray: '#8d8a82',
  darkGray: '#4a4d52',
  white: '#ffffff',
  lab: '#dff4ff',
}

const r = (x, y, w, h, fill = c.ink) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"/>`
const l = (x1, y1, x2, y2, stroke = c.ink, width = 4) =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${width}" stroke-linecap="square"/>`

const wrapSvg = (asset) => `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64" shape-rendering="crispEdges" aria-label="${asset.title}">
  <title>${asset.title}</title>
  ${asset.body}
</svg>
`

const two = (value) => String(value).padStart(2, '0')
const assets = []

const add = (slug, group, title, body, meta = {}) => {
  assets.push({
    slug,
    group,
    title,
    file: `${slug}.svg`,
    path: `/assets/imagegen-game/pixel-avatar/game-assets/${slug}.svg`,
    tags: meta.tags || [],
    animation: meta.animation || null,
    frame: meta.frame || null,
    body,
  })
}

const coinFrame = (index, fill = c.gold) => {
  const widths = [30, 24, 16, 8, 14, 22, 30, 34]
  const w = widths[(index - 1) % widths.length]
  const x = Math.round((64 - w) / 2)
  return `
    ${r(x, 15, w, 34, c.ink)}
    ${r(x + 4, 19, Math.max(2, w - 8), 26, fill)}
    ${r(x + Math.max(4, w - 11), 23, 4, 8, c.gold2)}
    ${w > 18 ? r(x + 11, 25, 6, 6, c.white) : ''}
    ${w > 12 ? r(x + Math.floor(w / 2) - 2, 36, 4, 5, c.gold2) : ''}
  `
}

const portalFrame = (index) => {
  const phase = (index - 1) % 8
  const inner = phase % 2 === 0 ? c.blue : '#bde4ff'
  const spark = phase < 4 ? c.gold : c.blue
  return `
    ${r(20, 8, 24, 5, c.ink)}
    ${r(15, 13, 34, 42, c.ink)}
    ${r(19, 17, 26, 38, c.darkGray)}
    ${r(22, 20, 20, 32, inner)}
    ${l(24, 22, 42, 48, c.blue2, 2)}
    ${l(42, 22, 24, 48, c.white, 2)}
    ${r(11, 42, 8, 9, c.green2)}
    ${r(46, 40, 8, 11, c.green2)}
    ${r(12 + phase, 9, 4, 4, spark)}
    ${r(49 - phase, 17, 4, 4, spark)}
    ${r(28, 55, 8, 4, c.ink)}
  `
}

const laptopFrame = (index) => {
  const open = Math.min(index - 1, 5)
  const screenY = 33 - open * 4
  const screenH = 8 + open * 4
  return `
    ${r(14, 39, 36, 7, c.ink)}
    ${r(11, 46, 42, 8, c.suit2)}
    ${r(17, screenY, 30, screenH, c.ink)}
    ${r(20, screenY + 3, 24, Math.max(4, screenH - 6), c.blue)}
    ${open > 2 ? r(27, screenY + 8, 5, 5, c.gold) : ''}
    ${open > 3 ? r(34, screenY + 15, 7, 3, c.white) : ''}
  `
}

const pizzaFrame = (index) => {
  const eaten = index - 1
  const width = Math.max(12, 34 - eaten * 4)
  return `
    ${r(13, 18, width, 29, c.ink)}
    ${r(17, 21, Math.max(8, width - 8), 21, c.gold)}
    ${r(18, 19, Math.max(8, width - 9), 5, c.orange)}
    ${r(22, 29, 5, 5, c.red)}
    ${width > 20 ? r(34, 33, 5, 5, c.green2) : ''}
    ${width > 24 ? r(29, 39, 4, 4, c.red) : ''}
  `
}

const sparkFrame = (index, fill = c.gold) => {
  const spread = 4 + index * 3
  return `
    ${r(30, 30, 5, 5, fill)}
    ${r(30, Math.max(4, 30 - spread), 4, 8, fill)}
    ${r(30, Math.min(55, 35 + spread), 4, 8, fill)}
    ${r(Math.max(4, 30 - spread), 31, 8, 4, fill)}
    ${r(Math.min(55, 35 + spread), 31, 8, 4, fill)}
    ${r(Math.max(6, 20 - index), Math.max(8, 19 - index), 4, 4, c.blue)}
    ${r(Math.min(54, 42 + index), Math.max(8, 18 - index), 4, 4, c.green)}
    ${r(Math.max(7, 19 - index), Math.min(54, 43 + index), 4, 4, c.orange)}
    ${r(Math.min(54, 43 + index), Math.min(54, 43 + index), 4, 4, c.red)}
  `
}

const dustFrame = (index) => `
  ${r(18 - index, 45, 8, 5, c.gray)}
  ${r(30, 48 - index, 7, 4, c.gray)}
  ${r(42 + index, 45, 8, 5, c.gray)}
  ${index > 2 ? r(24 - index, 39, 5, 4, c.paper2) : ''}
  ${index > 3 ? r(39 + index, 38, 5, 4, c.paper2) : ''}
`

const burstFrame = (index) => {
  const size = 10 + index * 5
  const p = Math.round((64 - size) / 2)
  return `
    ${r(p, p + 5, size, 4, c.blue)}
    ${r(p, 64 - p - 9, size, 4, c.blue)}
    ${r(p + 5, p, 4, size, c.blue)}
    ${r(64 - p - 9, p, 4, size, c.blue)}
    ${r(30, 30, 5, 5, c.white)}
    ${r(15, 15 + index, 4, 4, c.gold)}
    ${r(46, 16 + index, 4, 4, c.gold)}
    ${r(16, 45 - index, 4, 4, c.blue)}
    ${r(47, 44 - index, 4, 4, c.blue)}
  `
}

for (let i = 1; i <= 8; i += 1) {
  add(`coin-spin-${two(i)}`, 'animated-coins', `Coin spin ${two(i)}`, coinFrame(i), {
    frame: i,
    animation: 'coin-spin',
    tags: ['collectible', 'coin'],
  })
  add(`portal-idle-${two(i)}`, 'animated-portals', `Portal idle ${two(i)}`, portalFrame(i), {
    frame: i,
    animation: 'portal-idle',
    tags: ['portal', 'teleporter'],
  })
}

for (let i = 1; i <= 6; i += 1) {
  add(`laptop-open-${two(i)}`, 'animated-props', `Laptop open ${two(i)}`, laptopFrame(i), {
    frame: i,
    animation: 'laptop-open',
    tags: ['laptop', 'interaction'],
  })
  add(`pizza-eat-${two(i)}`, 'animated-props', `Pizza eat ${two(i)}`, pizzaFrame(i), {
    frame: i,
    animation: 'pizza-eat',
    tags: ['pizza', 'interaction'],
  })
  add(`pickup-spark-${two(i)}`, 'effects', `Pickup spark ${two(i)}`, sparkFrame(i, c.gold), {
    frame: i,
    animation: 'pickup-spark',
    tags: ['effect', 'collectible'],
  })
  add(`jump-dust-${two(i)}`, 'effects', `Jump dust ${two(i)}`, dustFrame(i), {
    frame: i,
    animation: 'jump-dust',
    tags: ['effect', 'jump'],
  })
  add(`teleport-burst-${two(i)}`, 'effects', `Teleport burst ${two(i)}`, burstFrame(i), {
    frame: i,
    animation: 'teleport-burst',
    tags: ['effect', 'portal'],
  })
}

const staticAssets = [
  ['coin-gold', 'collectibles', 'Gold coin', coinFrame(1), ['collectible', 'coin']],
  ['coin-blue', 'collectibles', 'Blue coin', coinFrame(1, c.blue), ['collectible', 'coin']],
  ['gem-green', 'collectibles', 'Green gem', `${r(22, 10, 20, 7, c.green)}${r(16, 17, 32, 12, c.ink)}${r(20, 20, 24, 23, c.green)}${r(25, 25, 7, 7, c.white)}${r(29, 43, 8, 6, c.green2)}`, ['collectible']],
  ['gold-key', 'collectibles', 'Gold key', `${r(12, 26, 18, 18, c.gold)}${r(17, 31, 8, 8, c.paper)}${r(30, 33, 24, 6, c.gold)}${r(48, 29, 5, 5, c.gold)}${r(48, 39, 5, 5, c.gold)}`, ['key']],
  ['pizza-slice', 'food', 'Pizza slice', pizzaFrame(1), ['pizza', 'food']],
  ['pizza-box', 'food', 'Pizza box', `${r(10, 18, 44, 30, c.ink)}${r(14, 22, 36, 22, c.paper)}${r(18, 27, 28, 4, c.red)}${r(20, 35, 20, 4, c.green2)}`, ['pizza']],
  ['laptop-closed', 'props', 'Closed laptop', laptopFrame(1), ['laptop']],
  ['notebook-open', 'props', 'Open notebook', `${r(11, 16, 19, 31, c.paper)}${r(31, 16, 19, 31, c.paper)}${l(31, 16, 31, 47, c.ink, 2)}${l(16, 24, 26, 24, c.gray, 2)}${l(36, 24, 46, 24, c.gray, 2)}${l(16, 33, 25, 33, c.blue, 2)}${l(36, 34, 47, 34, c.gold2, 2)}`, ['notebook']],
  ['book-stack', 'props', 'Book stack', `${r(12, 42, 39, 7, c.blue)}${r(16, 34, 34, 8, c.green)}${r(10, 27, 37, 7, c.gold)}${r(18, 19, 29, 8, c.orange)}`, ['book']],
  ['desk-laptop', 'props', 'Desk laptop', `${r(7, 43, 50, 7, c.ink)}${r(12, 50, 5, 10, c.ink)}${r(47, 50, 5, 10, c.ink)}${r(20, 24, 24, 16, c.suit2)}${r(23, 27, 18, 8, c.blue)}`, ['desk', 'laptop']],
  ['plant-small', 'props', 'Small plant', `${r(24, 39, 17, 14, c.gold)}${l(32, 40, 32, 18, c.green2, 4)}${l(32, 27, 20, 17, c.green2, 4)}${l(32, 27, 45, 17, c.green2, 4)}${l(32, 32, 23, 26, c.green, 3)}${l(32, 32, 43, 26, c.green, 3)}`, ['plant']],
  ['whiteboard-map', 'props', 'Whiteboard map', `${r(8, 11, 48, 34, c.ink)}${r(12, 15, 40, 26, c.paper)}${l(17, 25, 27, 20, c.blue, 2)}${l(27, 20, 39, 31, c.green2, 2)}${r(16, 31, 5, 5, c.gold)}${r(42, 20, 5, 5, c.red)}`, ['board']],
  ['health-scanner', 'props', 'Health scanner', `${r(14, 16, 36, 26, c.ink)}${r(18, 20, 28, 18, c.lab)}${r(22, 26, 7, 3, c.green2)}${r(24, 23, 3, 9, c.green2)}${r(29, 45, 8, 5, c.ink)}`, ['scanner', 'health']],
  ['microscope', 'props', 'Microscope', `${r(28, 10, 8, 28, c.suit2)}${l(34, 14, 48, 24, c.suit2, 5)}${r(46, 22, 7, 7, c.blue)}${r(18, 39, 31, 5, c.ink)}${r(15, 47, 38, 5, c.ink)}`, ['lab']],
  ['trophy-gold', 'proof', 'Gold trophy', `${r(24, 14, 16, 23, c.gold)}${r(17, 18, 7, 10, c.gold)}${r(40, 18, 7, 10, c.gold)}${r(28, 37, 8, 8, c.gold2)}${r(21, 45, 22, 6, c.ink)}${r(29, 21, 6, 6, c.white)}`, ['trophy']],
  ['star-badge', 'proof', 'Star badge', `${r(29, 10, 6, 36, c.gold)}${r(14, 25, 36, 6, c.gold)}${r(21, 17, 22, 22, c.gold)}${r(27, 23, 10, 10, c.white)}`, ['badge']],
  ['proof-certificate', 'proof', 'Certificate', `${r(14, 13, 36, 36, c.paper)}${r(14, 13, 36, 4, c.ink)}${r(14, 45, 36, 4, c.ink)}${l(20, 24, 42, 24, c.gray, 2)}${l(20, 31, 39, 31, c.gray, 2)}${r(36, 35, 9, 9, c.gold)}`, ['certificate']],
  ['stage-banner', 'rooms', 'Stage banner', `${r(5, 41, 54, 12, c.suit)}${r(11, 24, 42, 17, c.blue2)}${r(17, 16, 30, 8, c.gold)}${l(18, 24, 18, 11, c.gold, 3)}${l(46, 24, 46, 11, c.gold, 3)}${r(27, 30, 10, 7, c.white)}`, ['stage']],
  ['wood-door', 'rooms', 'Wood door', `${r(18, 9, 28, 45, c.ink)}${r(22, 14, 20, 40, '#9a6b38')}${r(36, 33, 4, 4, c.gold)}${r(23, 14, 18, 6, '#5b381d')}${l(32, 14, 32, 54, '#5b381d', 2)}`, ['door']],
  ['ladder', 'rooms', 'Ladder', `${l(19, 8, 19, 56, c.ink, 4)}${l(45, 8, 45, 56, c.ink, 4)}${l(19, 18, 45, 18, c.ink, 4)}${l(19, 30, 45, 30, c.ink, 4)}${l(19, 42, 45, 42, c.ink, 4)}`, ['ladder']],
  ['map-scroll', 'ui', 'Map scroll', `${r(12, 16, 40, 32, c.paper)}${r(10, 14, 6, 36, c.gold2)}${r(48, 14, 6, 36, c.gold2)}${l(20, 27, 30, 22, c.blue, 2)}${l(30, 22, 42, 34, c.green2, 2)}${r(21, 35, 5, 5, c.red)}`, ['map']],
  ['speech-bubble', 'ui', 'Speech bubble', `${r(10, 15, 43, 27, c.ink)}${r(14, 19, 35, 19, c.paper)}${r(20, 42, 7, 7, c.ink)}${r(21, 25, 5, 5, c.gray)}${r(31, 25, 5, 5, c.gray)}${r(41, 25, 5, 5, c.gray)}`, ['ui']],
  ['action-key-e', 'ui', 'Action key E', `${r(13, 12, 38, 38, c.ink)}${r(17, 16, 30, 30, c.paper)}${r(25, 23, 15, 5, c.ink)}${r(25, 30, 12, 5, c.ink)}${r(25, 37, 15, 5, c.ink)}`, ['ui', 'key']],
  ['jump-key-space', 'ui', 'Jump key space', `${r(7, 20, 50, 24, c.ink)}${r(11, 24, 42, 16, c.paper)}${r(18, 30, 28, 4, c.ink)}`, ['ui', 'key']],
  ['inventory-bag', 'ui', 'Inventory bag', `${r(17, 20, 30, 29, c.gold2)}${r(23, 13, 18, 11, c.gold2)}${r(21, 29, 9, 8, c.gold)}${r(33, 29, 7, 8, c.ink)}`, ['inventory']],
]

for (const [slug, group, title, body, tags] of staticAssets) {
  add(slug, group, title, body, { tags })
}

const atlasCell = 80
const atlasCols = 10
const atlasRows = Math.ceil(assets.length / atlasCols)
const atlasWidth = atlasCols * atlasCell
const atlasHeight = atlasRows * atlasCell
const atlasBody = assets
  .map((asset, index) => {
    const col = index % atlasCols
    const row = Math.floor(index / atlasCols)
    return `<g transform="translate(${col * atlasCell + 8} ${row * atlasCell + 8})">${asset.body}</g>`
  })
  .join('\n')

const atlas = `<svg xmlns="http://www.w3.org/2000/svg" width="${atlasWidth}" height="${atlasHeight}" viewBox="0 0 ${atlasWidth} ${atlasHeight}" shape-rendering="crispEdges">
  ${atlasBody}
</svg>
`

const manifest = {
  count: assets.length,
  generatedAt: new Date().toISOString(),
  root: '/assets/imagegen-game/pixel-avatar/game-assets',
  groups: Object.fromEntries(
    [...new Set(assets.map((asset) => asset.group))].map((group) => [
      group,
      assets.filter((asset) => asset.group === group).length,
    ]),
  ),
  animations: {
    'coin-spin': assets.filter((asset) => asset.animation === 'coin-spin').map((asset) => asset.path),
    'portal-idle': assets.filter((asset) => asset.animation === 'portal-idle').map((asset) => asset.path),
    'laptop-open': assets.filter((asset) => asset.animation === 'laptop-open').map((asset) => asset.path),
    'pizza-eat': assets.filter((asset) => asset.animation === 'pizza-eat').map((asset) => asset.path),
    'pickup-spark': assets.filter((asset) => asset.animation === 'pickup-spark').map((asset) => asset.path),
    'jump-dust': assets.filter((asset) => asset.animation === 'jump-dust').map((asset) => asset.path),
    'teleport-burst': assets.filter((asset) => asset.animation === 'teleport-burst').map((asset) => asset.path),
  },
  assets: assets.map(({ body: _body, ...asset }) => asset),
  atlas: '/assets/imagegen-game/pixel-avatar/game-assets/pixel-interaction-asset-atlas.svg',
}

await mkdir(outputRoot, { recursive: true })

for (const asset of assets) {
  await writeFile(join(outputRoot, asset.file), wrapSvg(asset))
}

await writeFile(join(outputRoot, 'pixel-interaction-asset-atlas.svg'), atlas)
await writeFile(join(outputRoot, 'manifest.json'), `${JSON.stringify(manifest, null, 2)}\n`)

console.log(
  JSON.stringify(
    {
      output: '/assets/imagegen-game/pixel-avatar/game-assets',
      assets: manifest.count,
      groups: manifest.groups,
    },
    null,
    2,
  ),
)
