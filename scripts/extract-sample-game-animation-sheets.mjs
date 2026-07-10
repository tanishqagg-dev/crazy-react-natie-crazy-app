import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { deflateSync, inflateSync } from 'node:zlib'

const cols = 8
const rows = 3
const outputRoot = join(process.cwd(), 'public', 'assets', 'imagegen-game', 'pixel-avatar')
const conceptsRoot = join(outputRoot, 'concepts', 'slice-safe')
const framesRoot = join(outputRoot, 'action-frames')
const sheetsRoot = join(outputRoot, 'action-sheets')

const sheetSets = [
  {
    key: 'locomotion',
    source: join(conceptsRoot, 'character-sheet-01-locomotion-1776x888.png'),
    actions: [
      { key: 'new-idle', label: 'New idle', row: 0 },
      { key: 'new-walk-right', label: 'New walk right', row: 1 },
      { key: 'new-run-right', label: 'New run right', row: 2 },
    ],
  },
  {
    key: 'platform-gravity',
    source: join(conceptsRoot, 'character-sheet-02-platform-gravity-1776x888.png'),
    actions: [
      { key: 'jump-up', label: 'Jump up', row: 0 },
      { key: 'fall-land', label: 'Fall and land', row: 1 },
      { key: 'crouch-crawl', label: 'Crouch and crawl', row: 2 },
    ],
  },
  {
    key: 'emotes',
    source: join(conceptsRoot, 'character-sheet-03-emotes-1776x888.png'),
    actions: [
      { key: 'talk', label: 'Talk and explain', row: 0 },
      { key: 'reaction', label: 'Goofy reactions', row: 1 },
      { key: 'victory', label: 'Victory and dance', row: 2 },
    ],
  },
  {
    key: 'items',
    source: join(conceptsRoot, 'character-sheet-04-items-1776x888.png'),
    actions: [
      { key: 'laptop-action', label: 'Laptop action', row: 0 },
      { key: 'pizza-action', label: 'Pizza action', row: 1 },
      { key: 'coin-action', label: 'Coin action', row: 2 },
    ],
  },
  {
    key: 'portal-action',
    source: join(conceptsRoot, 'character-sheet-05-portal-action-1776x888.png'),
    actions: [
      { key: 'portal-action', label: 'Portal action', row: 0 },
      { key: 'climb-action', label: 'Climb action', row: 1 },
      { key: 'proof-action', label: 'Proof and recovery action', row: 2 },
    ],
  },
]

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

const createTransparentCanvas = (width, height) => ({
  width,
  height,
  rgba: Buffer.alloc(width * height * 4),
})

const cropPng = (image, box) => {
  const width = box.x2 - box.x1
  const height = box.y2 - box.y1
  const rgba = Buffer.alloc(width * height * 4)

  for (let y = 0; y < height; y += 1) {
    const sourceStart = ((box.y1 + y) * image.width + box.x1) * 4
    image.rgba.copy(rgba, y * width * 4, sourceStart, sourceStart + width * 4)
  }

  return { width, height, rgba }
}

const removeGreenKey = (image) => {
  const rgba = Buffer.from(image.rgba)
  let remainingGreenPixels = 0

  for (let index = 0; index < rgba.length; index += 4) {
    const r = rgba[index]
    const g = rgba[index + 1]
    const b = rgba[index + 2]
    const greenLead = g - Math.max(r, b)
    const isChromaGreen =
      (g > 110 && greenLead > 28) || (g > 45 && greenLead > 10 && g > r * 1.08 && g > b * 1.08)

    if (isChromaGreen) {
      rgba[index] = 0
      rgba[index + 1] = 0
      rgba[index + 2] = 0
      rgba[index + 3] = 0
    } else {
      if (g > 52 && greenLead > 6) {
        rgba[index + 1] = Math.max(r, b)
      }

      if (g > 120 && greenLead > 28) {
        remainingGreenPixels += 1
      }
    }
  }

  return { width: image.width, height: image.height, rgba, remainingGreenPixels }
}

const getBounds = (image) => {
  let minX = image.width
  let minY = image.height
  let maxX = -1
  let maxY = -1

  for (let y = 0; y < image.height; y += 1) {
    for (let x = 0; x < image.width; x += 1) {
      const alpha = image.rgba[(y * image.width + x) * 4 + 3]
      if (alpha > 12) {
        minX = Math.min(minX, x)
        minY = Math.min(minY, y)
        maxX = Math.max(maxX, x)
        maxY = Math.max(maxY, y)
      }
    }
  }

  return maxX === -1 ? null : { minX, minY, maxX, maxY, width: maxX - minX + 1, height: maxY - minY + 1 }
}

const blit = (source, target, sourceBox, targetX, targetY) => {
  for (let y = 0; y < sourceBox.height; y += 1) {
    const targetRow = targetY + y
    if (targetRow < 0 || targetRow >= target.height) continue

    const sourceStart = ((sourceBox.minY + y) * source.width + sourceBox.minX) * 4
    const targetStart = (targetRow * target.width + targetX) * 4
    source.rgba.copy(target.rgba, targetStart, sourceStart, sourceStart + sourceBox.width * 4)
  }
}

await mkdir(framesRoot, { recursive: true })
await mkdir(sheetsRoot, { recursive: true })

const rawFrames = []
const sourceMeta = []

for (const sheet of sheetSets) {
  const source = readPng(await readFile(sheet.source))
  sourceMeta.push({
    key: sheet.key,
    source: sheet.source,
    width: source.width,
    height: source.height,
    cellWidth: source.width / cols,
    cellHeight: source.height / rows,
  })

  for (const action of sheet.actions) {
    for (let col = 0; col < cols; col += 1) {
      const name = `${action.key}-${String(col + 1).padStart(2, '0')}`
      const x1 = Math.round((col * source.width) / cols)
      const x2 = Math.round(((col + 1) * source.width) / cols)
      const y1 = Math.round((action.row * source.height) / rows)
      const y2 = Math.round(((action.row + 1) * source.height) / rows)
      const keyed = removeGreenKey(cropPng(source, { x1, y1, x2, y2 }))
      const bounds = getBounds(keyed)

      rawFrames.push({
        sheet: sheet.key,
        action: action.key,
        label: action.label,
        row: action.row,
        col,
        name,
        keyed,
        bounds,
        sourceCell: { x1, y1, x2, y2, width: x2 - x1, height: y2 - y1 },
        remainingGreenPixels: keyed.remainingGreenPixels,
      })
    }
  }
}

const maxBoundsWidth = Math.max(...rawFrames.map((frame) => frame.bounds?.width || 0))
const maxBoundsHeight = Math.max(...rawFrames.map((frame) => frame.bounds?.height || 0))
const frameWidth = Math.max(224, maxBoundsWidth + 28)
const frameHeight = Math.max(296, maxBoundsHeight + 24)
const baseline = frameHeight - 10
const normalizedFrames = []

for (const frame of rawFrames) {
  const normalized = createTransparentCanvas(frameWidth, frameHeight)

  if (frame.bounds) {
    const targetX = Math.round((frameWidth - frame.bounds.width) / 2)
    const targetY = baseline - frame.bounds.height
    blit(frame.keyed, normalized, frame.bounds, targetX, targetY)
  }

  const actionDir = join(framesRoot, frame.action)
  await mkdir(actionDir, { recursive: true })
  await writeFile(join(actionDir, `${frame.name}.png`), writePng(normalized))

  normalizedFrames.push({
    ...frame,
    keyed: undefined,
    normalized,
    png: `/assets/imagegen-game/pixel-avatar/action-frames/${frame.action}/${frame.name}.png`,
    normalizedCell: { width: frameWidth, height: frameHeight, baseline },
  })
}

const actions = Object.fromEntries(
  sheetSets
    .flatMap((sheet) => sheet.actions)
    .map((action) => [
      action.key,
      {
        label: action.label,
        frames: normalizedFrames
          .filter((frame) => frame.action === action.key)
          .sort((a, b) => a.col - b.col)
          .map((frame) => frame.png),
      },
    ]),
)

for (const sheet of sheetSets) {
  const sheetFrames = normalizedFrames.filter((frame) => frame.sheet === sheet.key)
  const normalizedSheet = createTransparentCanvas(frameWidth * cols, frameHeight * rows)

  for (const frame of sheetFrames) {
    const targetX = frame.col * frameWidth
    const targetY = frame.row * frameHeight
    blit(
      frame.normalized,
      normalizedSheet,
      { minX: 0, minY: 0, width: frameWidth, height: frameHeight },
      targetX,
      targetY,
    )
  }

  await writeFile(join(sheetsRoot, `${sheet.key}.png`), writePng(normalizedSheet))
}

const manifest = {
  generatedAt: new Date().toISOString(),
  sourceSheets: sourceMeta,
  grid: { cols, rows, frameWidth, frameHeight, baseline },
  actions,
  frames: normalizedFrames.map((frame) => ({
    name: frame.name,
    sheet: frame.sheet,
    action: frame.action,
    row: frame.row,
    col: frame.col,
    png: frame.png,
    sourceCell: frame.sourceCell,
    bounds: frame.bounds,
    normalizedCell: frame.normalizedCell,
    remainingGreenPixels: frame.remainingGreenPixels,
  })),
}

await writeFile(join(outputRoot, 'action-animations.json'), `${JSON.stringify(manifest, null, 2)}\n`)

console.log(
  JSON.stringify(
    {
      frames: normalizedFrames.length,
      actions: Object.keys(actions).length,
      frameWidth,
      frameHeight,
      baseline,
      manifest: '/assets/imagegen-game/pixel-avatar/action-animations.json',
    },
    null,
    2,
  ),
)
