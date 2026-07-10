import { readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { inflateSync } from 'node:zlib'

const root = join(process.cwd(), 'public', 'assets', 'imagegen-game')
const manifest = JSON.parse(await readFile(join(root, 'manifest.json'), 'utf8'))
const pngSignature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10])

const toDiskPath = (publicPath) => join(process.cwd(), 'public', publicPath.replace(/^\/+/, ''))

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

const getImageMetrics = (image) => {
  const { width, height, rgba } = image
  const corners = [
    [0, 0],
    [width - 1, 0],
    [0, height - 1],
    [width - 1, height - 1],
  ]
  const background = [0, 0, 0]

  for (const [x, y] of corners) {
    const index = (y * width + x) * 4
    background[0] += rgba[index]
    background[1] += rgba[index + 1]
    background[2] += rgba[index + 2]
  }

  background[0] /= corners.length
  background[1] /= corners.length
  background[2] /= corners.length

  let inkPixels = 0
  let edgeInkPixels = 0
  let minX = width
  let minY = height
  let maxX = -1
  let maxY = -1

  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      const index = (y * width + x) * 4
      const diff =
        Math.abs(rgba[index] - background[0]) +
        Math.abs(rgba[index + 1] - background[1]) +
        Math.abs(rgba[index + 2] - background[2])

      if (diff > 42) {
        inkPixels += 1
        minX = Math.min(minX, x)
        minY = Math.min(minY, y)
        maxX = Math.max(maxX, x)
        maxY = Math.max(maxY, y)

        if (x < 3 || y < 3 || x > width - 4 || y > height - 4) {
          edgeInkPixels += 1
        }
      }
    }
  }

  return {
    inkRatio: inkPixels / (width * height),
    edgeInkRatio: inkPixels === 0 ? 0 : edgeInkPixels / inkPixels,
    boundingBox: inkPixels === 0 ? null : { minX, minY, maxX, maxY },
  }
}

const extractEmbeddedPng = (svgText) => {
  const match = svgText.match(/data:image\/png;base64,([^"']+)/)
  return match ? Buffer.from(match[1], 'base64') : null
}

const failures = []
const warnings = []
const checked = []

for (const asset of manifest.assets) {
  const entry = {
    name: asset.name,
    group: asset.group,
    png: false,
    svg: false,
    animatedSvg: false,
  }

  try {
    await readFile(toDiskPath(asset.sourceSheet))
  } catch {
    failures.push(`${asset.name}: missing source sheet ${asset.sourceSheet}`)
  }

  let png
  try {
    png = readPng(await readFile(toDiskPath(asset.png)))
    entry.png = true
  } catch (error) {
    failures.push(`${asset.name}: PNG failed to decode (${error.message})`)
  }

  if (png) {
    if (png.width !== asset.cell.width || png.height !== asset.cell.height) {
      failures.push(
        `${asset.name}: PNG size ${png.width}x${png.height} does not match manifest ${asset.cell.width}x${asset.cell.height}`,
      )
    }

    const metrics = getImageMetrics(png)
    entry.metrics = metrics

    if (metrics.inkRatio < 0.002) {
      failures.push(`${asset.name}: crop appears blank`)
    }

    if (metrics.edgeInkRatio > 0.08) {
      warnings.push(`${asset.name}: visible pixels are close to the crop edge`)
    }
  }

  for (const key of ['svg', 'animatedSvg']) {
    try {
      const svgText = await readFile(toDiskPath(asset[key]), 'utf8')
      const embeddedPng = extractEmbeddedPng(svgText)

      if (!embeddedPng) {
        failures.push(`${asset.name}: ${key} is missing an embedded PNG`)
        continue
      }

      const embedded = readPng(embeddedPng)
      if (png && (embedded.width !== png.width || embedded.height !== png.height)) {
        failures.push(`${asset.name}: ${key} embedded PNG size does not match crop`)
      }

      if (key === 'animatedSvg' && !svgText.includes('asset-motion')) {
        failures.push(`${asset.name}: animated SVG has no motion wrapper`)
      }

      entry[key] = true
    } catch (error) {
      failures.push(`${asset.name}: ${key} failed to verify (${error.message})`)
    }
  }

  checked.push(entry)
}

const report = {
  checkedAt: new Date().toISOString(),
  assetCount: manifest.assets.length,
  failureCount: failures.length,
  warningCount: warnings.length,
  failures,
  warnings,
  checked,
}

await writeFile(join(root, 'audit-report.json'), `${JSON.stringify(report, null, 2)}\n`)

console.log(
  JSON.stringify(
    {
      assetCount: report.assetCount,
      failureCount: report.failureCount,
      warningCount: report.warningCount,
      auditReport: '/assets/imagegen-game/audit-report.json',
    },
    null,
    2,
  ),
)

if (failures.length > 0) {
  process.exitCode = 1
}
