import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { basename, join } from 'node:path'
import { deflateSync, inflateSync } from 'node:zlib'

const inputPath = process.argv[2]

if (!inputPath) {
  throw new Error('Usage: node scripts/normalize-generated-game-atlas.mjs <generated-png>')
}

const outputRoot = join(
  process.cwd(),
  'public',
  'assets',
  'imagegen-game',
  'pixel-avatar',
  'strict-generated-assets',
)
const individualRoot = join(outputRoot, 'items')
const columns = 8
const cellSize = 192
const cellPadding = 22
const detectionDilateRadius = 8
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

      if (filter === 1) row[x] = (row[x] + left) & 0xff
      else if (filter === 2) row[x] = (row[x] + up) & 0xff
      else if (filter === 3) row[x] = (row[x] + Math.floor((left + up) / 2)) & 0xff
      else if (filter === 4) row[x] = (row[x] + paeth(left, up, upLeft)) & 0xff
      else if (filter !== 0) throw new Error(`Unsupported PNG filter: ${filter}`)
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

const createCanvas = (width, height, fill = [0, 0, 0, 0]) => {
  const rgba = Buffer.alloc(width * height * 4)
  for (let index = 0; index < rgba.length; index += 4) {
    rgba[index] = fill[0]
    rgba[index + 1] = fill[1]
    rgba[index + 2] = fill[2]
    rgba[index + 3] = fill[3]
  }
  return { width, height, rgba }
}

const setPixel = (image, x, y, color) => {
  if (x < 0 || y < 0 || x >= image.width || y >= image.height) return
  const index = (y * image.width + x) * 4
  image.rgba[index] = color[0]
  image.rgba[index + 1] = color[1]
  image.rgba[index + 2] = color[2]
  image.rgba[index + 3] = color[3]
}

const removeGreenKey = (image) => {
  const rgba = Buffer.from(image.rgba)
  const occupied = new Uint8Array(image.width * image.height)

  for (let index = 0; index < rgba.length; index += 4) {
    const r = rgba[index]
    const g = rgba[index + 1]
    const b = rgba[index + 2]
    const greenLead = g - Math.max(r, b)
    const isGreen = g > 120 && greenLead > 28 && g > r * 1.18 && g > b * 1.18

    if (isGreen) {
      rgba[index] = 0
      rgba[index + 1] = 0
      rgba[index + 2] = 0
      rgba[index + 3] = 0
    } else if (rgba[index + 3] > 8) {
      occupied[index / 4] = 1
      if (g > 90 && greenLead > 8) {
        rgba[index + 1] = Math.max(r, b)
      }
    }
  }

  return { width: image.width, height: image.height, rgba, occupied }
}

const dilateMask = (mask, width, height, radius) => {
  const dilated = new Uint8Array(mask.length)

  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      if (!mask[y * width + x]) continue

      const x1 = Math.max(0, x - radius)
      const x2 = Math.min(width - 1, x + radius)
      const y1 = Math.max(0, y - radius)
      const y2 = Math.min(height - 1, y + radius)

      for (let yy = y1; yy <= y2; yy += 1) {
        const row = yy * width
        for (let xx = x1; xx <= x2; xx += 1) {
          dilated[row + xx] = 1
        }
      }
    }
  }

  return dilated
}

const findComponents = (keyed) => {
  const dilated = dilateMask(keyed.occupied, keyed.width, keyed.height, detectionDilateRadius)
  const visited = new Uint8Array(dilated.length)
  const components = []
  const stack = []

  for (let start = 0; start < dilated.length; start += 1) {
    if (!dilated[start] || visited[start]) continue

    let minX = keyed.width
    let minY = keyed.height
    let maxX = -1
    let maxY = -1
    let occupiedPixels = 0
    let dilatedPixels = 0
    stack.push(start)
    visited[start] = 1

    while (stack.length) {
      const current = stack.pop()
      const x = current % keyed.width
      const y = Math.floor(current / keyed.width)
      dilatedPixels += 1

      if (keyed.occupied[current]) {
        minX = Math.min(minX, x)
        minY = Math.min(minY, y)
        maxX = Math.max(maxX, x)
        maxY = Math.max(maxY, y)
        occupiedPixels += 1
      }

      const neighbors = [current - 1, current + 1, current - keyed.width, current + keyed.width]
      for (const next of neighbors) {
        if (next < 0 || next >= dilated.length || visited[next] || !dilated[next]) continue
        if ((next === current - 1 && x === 0) || (next === current + 1 && x === keyed.width - 1)) continue
        visited[next] = 1
        stack.push(next)
      }
    }

    if (maxX === -1) continue

    const width = maxX - minX + 1
    const height = maxY - minY + 1
    if (width < 12 || height < 12 || occupiedPixels < 80 || dilatedPixels < 120) continue

    components.push({
      minX: Math.max(0, minX - 4),
      minY: Math.max(0, minY - 4),
      maxX: Math.min(keyed.width - 1, maxX + 4),
      maxY: Math.min(keyed.height - 1, maxY + 4),
      width,
      height,
      occupiedPixels,
      centerX: (minX + maxX) / 2,
      centerY: (minY + maxY) / 2,
    })
  }

  return components
}

const rowSort = (components) => {
  const rows = []
  const sorted = components.slice().sort((a, b) => a.centerY - b.centerY)

  for (const component of sorted) {
    const row = rows.find((entry) => Math.abs(entry.centerY - component.centerY) < 72)
    if (row) {
      row.items.push(component)
      row.centerY =
        row.items.reduce((sum, item) => sum + item.centerY, 0) / row.items.length
    } else {
      rows.push({ centerY: component.centerY, items: [component] })
    }
  }

  return rows
    .sort((a, b) => a.centerY - b.centerY)
    .flatMap((row) => row.items.sort((a, b) => a.centerX - b.centerX))
}

const crop = (image, box) => {
  const width = box.maxX - box.minX + 1
  const height = box.maxY - box.minY + 1
  const rgba = Buffer.alloc(width * height * 4)

  for (let y = 0; y < height; y += 1) {
    const sourceStart = ((box.minY + y) * image.width + box.minX) * 4
    image.rgba.copy(rgba, y * width * 4, sourceStart, sourceStart + width * 4)
  }

  return { width, height, rgba }
}

const scaleNearest = (image, scale) => {
  if (scale >= 0.999) return image

  const width = Math.max(1, Math.round(image.width * scale))
  const height = Math.max(1, Math.round(image.height * scale))
  const scaled = createCanvas(width, height)

  for (let y = 0; y < height; y += 1) {
    const sourceY = Math.min(image.height - 1, Math.floor(y / scale))
    for (let x = 0; x < width; x += 1) {
      const sourceX = Math.min(image.width - 1, Math.floor(x / scale))
      const sourceIndex = (sourceY * image.width + sourceX) * 4
      const targetIndex = (y * width + x) * 4
      image.rgba.copy(scaled.rgba, targetIndex, sourceIndex, sourceIndex + 4)
    }
  }

  return scaled
}

const blit = (source, target, targetX, targetY, options = {}) => {
  for (let y = 0; y < source.height; y += 1) {
    const targetRow = targetY + y
    if (targetRow < 0 || targetRow >= target.height) continue

    if (!options.skipTransparent) {
      const sourceStart = y * source.width * 4
      const targetStart = (targetRow * target.width + targetX) * 4
      source.rgba.copy(target.rgba, targetStart, sourceStart, sourceStart + source.width * 4)
      continue
    }

    for (let x = 0; x < source.width; x += 1) {
      const targetCol = targetX + x
      if (targetCol < 0 || targetCol >= target.width) continue
      const sourceIndex = (y * source.width + x) * 4
      if (source.rgba[sourceIndex + 3] === 0) continue
      const targetIndex = (targetRow * target.width + targetCol) * 4
      source.rgba.copy(target.rgba, targetIndex, sourceIndex, sourceIndex + 4)
    }
  }
}

const drawGrid = (image, rows) => {
  const line = [30, 26, 20, 255]
  const guide = [232, 222, 201, 255]

  for (let y = 0; y < image.height; y += 1) {
    for (let x = 0; x < image.width; x += 1) {
      if (x % 32 === 0 || y % 32 === 0) setPixel(image, x, y, guide)
    }
  }

  for (let col = 0; col <= columns; col += 1) {
    const x = col * cellSize
    for (let y = 0; y < image.height; y += 1) {
      setPixel(image, x, y, line)
      setPixel(image, x + 1, y, line)
    }
  }

  for (let row = 0; row <= rows; row += 1) {
    const y = row * cellSize
    for (let x = 0; x < image.width; x += 1) {
      setPixel(image, x, y, line)
      setPixel(image, x, y + 1, line)
    }
  }
}

await mkdir(outputRoot, { recursive: true })
await mkdir(individualRoot, { recursive: true })

const source = readPng(await readFile(inputPath))
const keyed = removeGreenKey(source)
const components = rowSort(findComponents(keyed))
const rows = Math.ceil(components.length / columns)
const atlas = createCanvas(columns * cellSize, rows * cellSize)
const debug = createCanvas(columns * cellSize, rows * cellSize, [255, 250, 238, 255])
drawGrid(debug, rows)

const items = []

for (const [index, component] of components.entries()) {
  const rawItem = crop(keyed, component)
  const maxSize = cellSize - cellPadding * 2
  const scale = Math.min(1, maxSize / rawItem.width, maxSize / rawItem.height)
  const item = scaleNearest(rawItem, scale)
  const col = index % columns
  const row = Math.floor(index / columns)
  const targetX = col * cellSize + Math.round((cellSize - item.width) / 2)
  const targetY = row * cellSize + Math.round((cellSize - item.height) / 2)
  const name = `asset-${String(index + 1).padStart(3, '0')}.png`

  blit(item, atlas, targetX, targetY)
  blit(item, debug, targetX, targetY, { skipTransparent: true })
  await writeFile(join(individualRoot, name), writePng(item))

  items.push({
    id: name.replace('.png', ''),
    file: `/assets/imagegen-game/pixel-avatar/strict-generated-assets/items/${name}`,
    cell: {
      index,
      row,
      col,
      x: col * cellSize,
      y: row * cellSize,
      width: cellSize,
      height: cellSize,
    },
    sourceBox: component,
    packedSize: { width: item.width, height: item.height },
    scaled: scale < 0.999,
  })
}

await writeFile(join(outputRoot, 'item-atlas-clean.png'), writePng(atlas))
await writeFile(join(outputRoot, 'item-atlas-debug-grid.png'), writePng(debug))
await writeFile(
  join(outputRoot, 'manifest.json'),
  `${JSON.stringify(
    {
      generatedAt: new Date().toISOString(),
      source: inputPath,
      sourceFile: basename(inputPath),
      columns,
      rows,
      cellSize,
      count: items.length,
      atlas: '/assets/imagegen-game/pixel-avatar/strict-generated-assets/item-atlas-clean.png',
      debugAtlas: '/assets/imagegen-game/pixel-avatar/strict-generated-assets/item-atlas-debug-grid.png',
      items,
    },
    null,
    2,
  )}\n`,
)

await writeFile(
  join(outputRoot, 'preview.html'),
  `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Strict Generated Asset Grid</title>
    <style>
      * { box-sizing: border-box; }
      body {
        margin: 0;
        background: #fff7e8;
        color: #1e1b16;
        font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
      }
      main { width: min(1180px, calc(100vw - 28px)); margin: 24px auto 48px; }
      h1 { margin: 0 0 10px; font-size: 24px; letter-spacing: 0; }
      p { margin: 0 0 18px; max-width: 820px; line-height: 1.55; }
      .panel { border: 3px solid #1e1b16; background: #fffaf0; padding: 14px; margin-top: 18px; }
      .panel strong { display: block; margin-bottom: 10px; font-size: 15px; }
      img { display: block; max-width: 100%; height: auto; image-rendering: pixelated; }
      .meta { display: flex; gap: 12px; flex-wrap: wrap; margin-top: 10px; font-size: 13px; }
      .meta span { border: 2px solid #1e1b16; padding: 6px 8px; background: #f6ead4; }
    </style>
  </head>
  <body>
    <main>
      <h1>Strict generated asset grid</h1>
      <p>The original generated sheet was irregular. This version is programmatically cut, keyed, centered, and packed into identical ${cellSize}x${cellSize} cells.</p>
      <div class="meta">
        <span>${items.length} assets</span>
        <span>${columns} columns</span>
        <span>${rows} rows</span>
        <span>${cellSize}px cells</span>
      </div>
      <section class="panel">
        <strong>Verified grid sheet</strong>
        <img src="./item-atlas-debug-grid.png" alt="Strict generated asset grid with visible cell guides" />
      </section>
      <section class="panel">
        <strong>Clean transparent atlas</strong>
        <img src="./item-atlas-clean.png" alt="Strict generated asset atlas without visible grid" />
      </section>
    </main>
  </body>
</html>
`,
)

console.log(
  JSON.stringify(
    {
      source: inputPath,
      count: items.length,
      columns,
      rows,
      cellSize,
      debug: '/assets/imagegen-game/pixel-avatar/strict-generated-assets/item-atlas-debug-grid.png',
      clean: '/assets/imagegen-game/pixel-avatar/strict-generated-assets/item-atlas-clean.png',
      preview: '/assets/imagegen-game/pixel-avatar/strict-generated-assets/preview.html',
    },
    null,
    2,
  ),
)
