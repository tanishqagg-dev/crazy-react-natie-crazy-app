import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { deflateSync, inflateSync } from 'node:zlib'

const outputRoot = join(process.cwd(), 'public', 'assets', 'imagegen-game', 'pixel-avatar', 'user-animation-sheets')
const sourceRoot = join(outputRoot, 'source')
const framesRoot = join(outputRoot, 'frames')
const sheetRoot = join(outputRoot, 'compiled')
const frameCount = 10

const sources = [
  { key: 'walk', label: 'Walk', file: 'walk.png', fps: 10, preserveVerticalMotion: false },
  { key: 'jump', label: 'Jump', file: 'jump.png', fps: 9, preserveVerticalMotion: true },
  { key: 'run', label: 'Run', file: 'run.png', fps: 13, preserveVerticalMotion: false },
  { key: 'idle-click', label: 'Idle + click reaction', file: 'idle-click.png', fps: 7, preserveVerticalMotion: false },
  { key: 'sitting-secret', label: 'Sitting secret', file: 'sitting-secret.png', fps: 6, preserveVerticalMotion: false },
  { key: 'fall', label: 'Fall', file: 'fall.png', fps: 9, preserveVerticalMotion: true },
  { key: 'climb-back', label: 'Back-view climb', file: 'climb-back.png', fps: 8, preserveVerticalMotion: false },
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

const createCanvas = (width, height) => ({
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
      (g > 135 && greenLead > 24) || (g > 70 && greenLead > 12 && g > r * 1.08 && g > b * 1.08)

    if (isChromaGreen) {
      rgba[index] = 0
      rgba[index + 1] = 0
      rgba[index + 2] = 0
      rgba[index + 3] = 0
    } else {
      if (g > 62 && greenLead > 7) rgba[index + 1] = Math.max(r, b)
      if (g > 120 && greenLead > 28) remainingGreenPixels += 1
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

const findBodyGroups = (keyed) => {
  const counts = Array.from({ length: keyed.width }, () => 0)

  for (let y = 0; y < keyed.height; y += 1) {
    for (let x = 0; x < keyed.width; x += 1) {
      const alpha = keyed.rgba[(y * keyed.width + x) * 4 + 3]
      if (alpha > 12) counts[x] += 1
    }
  }

  const occupied = counts.map((count) => count > 20)
  const dilated = occupied.slice()
  const radius = 9

  for (let x = 0; x < occupied.length; x += 1) {
    if (!occupied[x]) continue
    for (let dx = -radius; dx <= radius; dx += 1) {
      const target = x + dx
      if (target >= 0 && target < dilated.length) dilated[target] = true
    }
  }

  const groups = []
  let start = -1

  for (let x = 0; x <= dilated.length; x += 1) {
    if (dilated[x] && start === -1) start = x
    if ((!dilated[x] || x === dilated.length) && start !== -1) {
      const end = x - 1
      const area = counts.slice(start, end + 1).reduce((sum, count) => sum + count, 0)
      const maxColumn = Math.max(...counts.slice(start, end + 1))
      if (end - start + 1 > 35 && area > 900 && maxColumn > 55) {
        groups.push({ start, end, area, center: (start + end) / 2 })
      }
      start = -1
    }
  }

  if (groups.length !== frameCount) {
    const slotWidth = keyed.width / frameCount
    return Array.from({ length: frameCount }, (_, index) => ({
      start: Math.round(index * slotWidth),
      end: Math.round((index + 1) * slotWidth) - 1,
      center: (index + 0.5) * slotWidth,
      fallback: true,
    }))
  }

  return groups.sort((a, b) => a.center - b.center)
}

const slotsFromGroups = (groups, width) => {
  const centers = groups.map((group) => group.center)
  const averageSpacing =
    centers.length > 1
      ? centers.slice(1).reduce((sum, center, index) => sum + center - centers[index], 0) / (centers.length - 1)
      : width / frameCount

  return centers.map((center, index) => {
    const leftBoundary = index === 0 ? center - averageSpacing / 2 : (centers[index - 1] + center) / 2
    const rightBoundary =
      index === centers.length - 1 ? center + averageSpacing / 2 : (center + centers[index + 1]) / 2
    return {
      x1: Math.max(0, Math.floor(leftBoundary)),
      x2: Math.min(width, Math.ceil(rightBoundary)),
      center,
      usedFallback: Boolean(groups[index].fallback),
    }
  })
}

await mkdir(framesRoot, { recursive: true })
await mkdir(sheetRoot, { recursive: true })

const manifest = {
  generatedAt: new Date().toISOString(),
  frameCount,
  actions: {},
}

for (const source of sources) {
  const sourcePath = join(sourceRoot, source.file)
  const fullImage = readPng(await readFile(sourcePath))
  const keyedFull = removeGreenKey(fullImage)
  const groups = findBodyGroups(keyedFull)
  const slots = slotsFromGroups(groups, keyedFull.width)

  const rawFrames = slots.map((slot, index) => {
    const keyed = cropPng(keyedFull, { x1: slot.x1, y1: 0, x2: slot.x2, y2: keyedFull.height })
    const bounds = getBounds(keyed)
    return {
      index,
      keyed,
      bounds,
      sourceSlot: { ...slot, width: slot.x2 - slot.x1, height: keyedFull.height },
      remainingGreenPixels: keyedFull.remainingGreenPixels,
    }
  })

  const maxBoundsWidth = Math.max(...rawFrames.map((frame) => frame.bounds?.width || 0))
  const maxBoundsHeight = Math.max(...rawFrames.map((frame) => frame.bounds?.height || 0))
  const minBoundsY = Math.min(...rawFrames.map((frame) => frame.bounds?.minY ?? keyedFull.height))
  const maxBoundsY = Math.max(...rawFrames.map((frame) => frame.bounds?.maxY ?? 0))
  const frameWidth = Math.max(256, maxBoundsWidth + 64)
  const frameHeight = Math.max(300, source.preserveVerticalMotion ? maxBoundsY - minBoundsY + 1 + 72 : maxBoundsHeight + 72)
  const baseline = frameHeight - 36
  const actionDir = join(framesRoot, source.key)
  await mkdir(actionDir, { recursive: true })

  const frames = []
  const compiled = createCanvas(frameWidth * frameCount, frameHeight)

  for (const frame of rawFrames) {
    const normalized = createCanvas(frameWidth, frameHeight)
    const name = `${source.key}-${String(frame.index + 1).padStart(2, '0')}`

    if (frame.bounds) {
      const targetX = Math.round((frameWidth - frame.bounds.width) / 2)
      const targetY = source.preserveVerticalMotion
        ? 36 + frame.bounds.minY - minBoundsY
        : baseline - frame.bounds.height
      blit(frame.keyed, normalized, frame.bounds, targetX, targetY)
    }

    const pngPath = join(actionDir, `${name}.png`)
    await writeFile(pngPath, writePng(normalized))
    blit(
      normalized,
      compiled,
      { minX: 0, minY: 0, width: frameWidth, height: frameHeight },
      frame.index * frameWidth,
      0,
    )

    frames.push({
      name,
      png: `/assets/imagegen-game/pixel-avatar/user-animation-sheets/frames/${source.key}/${name}.png`,
      sourceSlot: frame.sourceSlot,
      bounds: frame.bounds,
      normalizedCell: { width: frameWidth, height: frameHeight, baseline, preserveVerticalMotion: source.preserveVerticalMotion },
    })
  }

  await writeFile(join(sheetRoot, `${source.key}.png`), writePng(compiled))

  manifest.actions[source.key] = {
    label: source.label,
    source: `/assets/imagegen-game/pixel-avatar/user-animation-sheets/source/${source.file}`,
    compiledSheet: `/assets/imagegen-game/pixel-avatar/user-animation-sheets/compiled/${source.key}.png`,
    fps: source.fps,
    frameWidth,
    frameHeight,
    groupsDetected: groups.length,
    usedFallback: slots.some((slot) => slot.usedFallback),
    frames,
  }
}

await writeFile(join(outputRoot, 'manifest.json'), `${JSON.stringify(manifest, null, 2)}\n`)

console.log(
  JSON.stringify(
    {
      actions: Object.keys(manifest.actions).length,
      frames: Object.values(manifest.actions).reduce((sum, action) => sum + action.frames.length, 0),
      manifest: '/assets/imagegen-game/pixel-avatar/user-animation-sheets/manifest.json',
      preview: '/assets/imagegen-game/pixel-avatar/user-animation-sheets/preview.html',
    },
    null,
    2,
  ),
)
