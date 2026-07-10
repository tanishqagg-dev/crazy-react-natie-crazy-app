import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises'
import { basename, join } from 'node:path'
import { deflateSync, inflateSync } from 'node:zlib'

const sourceSheet =
  '/Users/tanishqaggarwal/.codex/generated_images/019f2d9b-2ae2-7822-9bfd-88ddd615fb6a/ig_06ba84ccd6c5797b016a4a2ab704ac8191925efac5bbb011d7.png'

const cols = 8
const rows = 3
const actions = [
  {
    key: 'idle',
    label: 'Idle',
    row: 0,
    names: Array.from({ length: 8 }, (_, index) => `idle-${String(index + 1).padStart(2, '0')}`),
  },
  {
    key: 'walk-right',
    label: 'Walk right',
    row: 1,
    names: Array.from({ length: 8 }, (_, index) => `walk-right-${String(index + 1).padStart(2, '0')}`),
  },
  {
    key: 'walk-left',
    label: 'Walk left',
    row: 2,
    names: Array.from({ length: 8 }, (_, index) => `walk-left-${String(index + 1).padStart(2, '0')}`),
  },
]

const outputRoot = join(process.cwd(), 'public', 'assets', 'imagegen-game', 'pixel-avatar')
const sourceDir = join(outputRoot, 'source-sheets')
const framesDir = join(outputRoot, 'frames')
const sheetsDir = join(outputRoot, 'sheets')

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
    image.rgba.copy(rgba, y * width * 4, sourceStart, sourceStart + width * 4)
  }

  return { width, height, rgba }
}

const removeGreenKey = (image) => {
  const rgba = Buffer.from(image.rgba)
  let transparentPixels = 0
  let remainingGreenPixels = 0

  for (let index = 0; index < rgba.length; index += 4) {
    const r = rgba[index]
    const g = rgba[index + 1]
    const b = rgba[index + 2]
    const greenLead = g - Math.max(r, b)
    const isChromaGreen =
      (g > 120 && greenLead > 35) || (g > 45 && greenLead > 12 && g > r * 1.15 && g > b * 1.15)

    if (isChromaGreen) {
      rgba[index] = 0
      rgba[index + 1] = 0
      rgba[index + 2] = 0
      rgba[index + 3] = 0
      transparentPixels += 1
    }

    if (
      rgba[index + 3] > 0 &&
      ((g > 120 && greenLead > 35) || (g > 45 && greenLead > 12 && g > r * 1.15 && g > b * 1.15))
    ) {
      remainingGreenPixels += 1
    }
  }

  return {
    width: image.width,
    height: image.height,
    rgba,
    transparentPixels,
    remainingGreenPixels,
  }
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

const createTransparentCanvas = (width, height) => ({
  width,
  height,
  rgba: Buffer.alloc(width * height * 4),
})

const blit = (source, target, sourceBox, targetX, targetY) => {
  for (let y = 0; y < sourceBox.height; y += 1) {
    const sourceStart = ((sourceBox.minY + y) * source.width + sourceBox.minX) * 4
    const targetStart = ((targetY + y) * target.width + targetX) * 4
    source.rgba.copy(target.rgba, targetStart, sourceStart, sourceStart + sourceBox.width * 4)
  }
}

await mkdir(sourceDir, { recursive: true })
await mkdir(framesDir, { recursive: true })
await mkdir(sheetsDir, { recursive: true })

const sourceCopy = join(sourceDir, 'avatar-animation-chroma.png')
await copyFile(sourceSheet, sourceCopy)

const source = readPng(await readFile(sourceCopy))
const rawFrames = []

for (const action of actions) {
  for (let col = 0; col < cols; col += 1) {
    const index = action.row * cols + col
    const name = action.names[col]
    const x1 = Math.round((col * source.width) / cols)
    const x2 = Math.round(((col + 1) * source.width) / cols)
    const y1 = Math.round((action.row * source.height) / rows)
    const y2 = Math.round(((action.row + 1) * source.height) / rows)
    const keyed = removeGreenKey(cropPng(source, { x1, y1, x2, y2 }))
    const bounds = getBounds(keyed)

    rawFrames.push({
      action: action.key,
      label: action.label,
      name,
      index,
      row: action.row,
      col,
      sourceCell: { x1, y1, x2, y2, width: x2 - x1, height: y2 - y1 },
      keyed,
      bounds,
      remainingGreenPixels: keyed.remainingGreenPixels,
    })
  }
}

const maxBoundsWidth = Math.max(...rawFrames.map((frame) => frame.bounds?.width || 0))
const maxBoundsHeight = Math.max(...rawFrames.map((frame) => frame.bounds?.height || 0))
const frameWidth = Math.max(160, maxBoundsWidth + 42)
const frameHeight = Math.max(224, maxBoundsHeight + 30)
const baseline = frameHeight - 10
const normalizedFrames = []

for (const frame of rawFrames) {
  const normalized = createTransparentCanvas(frameWidth, frameHeight)

  if (frame.bounds) {
    const targetX = Math.round((frameWidth - frame.bounds.width) / 2)
    const targetY = baseline - frame.bounds.height
    blit(frame.keyed, normalized, frame.bounds, targetX, targetY)
  }

  const fileName = `${frame.name}.png`
  await writeFile(join(framesDir, fileName), writePng(normalized))

  normalizedFrames.push({
    ...frame,
    keyed: undefined,
    png: `/assets/imagegen-game/pixel-avatar/frames/${fileName}`,
    normalized,
    normalizedCell: { width: frameWidth, height: frameHeight, baseline },
  })
}

const sheet = createTransparentCanvas(frameWidth * cols, frameHeight * rows)
for (const frame of normalizedFrames) {
  const targetX = frame.col * frameWidth
  const targetY = frame.row * frameHeight
  const sourceBox = { minX: 0, minY: 0, width: frameWidth, height: frameHeight }
  blit(frame.normalized, sheet, sourceBox, targetX, targetY)
}

await writeFile(join(sheetsDir, 'avatar-animation-transparent-sheet.png'), writePng(sheet))

const manifest = {
  source: sourceSheet,
  sourceFile: basename(sourceSheet),
  sourceChromaSheet: '/assets/imagegen-game/pixel-avatar/source-sheets/avatar-animation-chroma.png',
  transparentSheet: '/assets/imagegen-game/pixel-avatar/sheets/avatar-animation-transparent-sheet.png',
  generatedAt: new Date().toISOString(),
  grid: {
    cols,
    rows,
    sourceWidth: source.width,
    sourceHeight: source.height,
    sourceCellWidth: source.width / cols,
    sourceCellHeight: source.height / rows,
    frameWidth,
    frameHeight,
    baseline,
  },
  actions: Object.fromEntries(
    actions.map((action) => [
      action.key,
      {
        label: action.label,
        row: action.row,
        frames: normalizedFrames
          .filter((frame) => frame.action === action.key)
          .map((frame) => frame.png),
      },
    ]),
  ),
  frames: normalizedFrames.map((frame) => ({
    name: frame.name,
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

await writeFile(join(outputRoot, 'manifest.json'), `${JSON.stringify(manifest, null, 2)}\n`)

const previewHtml = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Playable Pixel Avatar Sheet</title>
    <style>
      :root {
        color: #17140f;
        background: #f5efe3;
        font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
      }

      * { box-sizing: border-box; }

      body {
        margin: 0;
        padding: 22px;
        background:
          linear-gradient(45deg, #ddd2c0 25%, transparent 25%),
          linear-gradient(-45deg, #ddd2c0 25%, transparent 25%),
          linear-gradient(45deg, transparent 75%, #ddd2c0 75%),
          linear-gradient(-45deg, transparent 75%, #ddd2c0 75%),
          #f5efe3;
        background-position: 0 0, 0 12px, 12px -12px, -12px 0;
        background-size: 24px 24px;
      }

      header,
      section {
        max-width: 1160px;
        margin: 0 auto 28px;
      }

      h1 {
        margin: 0 0 8px;
        font-size: clamp(2rem, 7vw, 4.75rem);
        line-height: .92;
      }

      p {
        max-width: 820px;
        margin: 0;
        line-height: 1.55;
      }

      h2 { margin: 0 0 14px; }

      .playfield {
        position: relative;
        height: min(66vh, 690px);
        min-height: 430px;
        overflow: hidden;
        border: 3px solid #17140f;
        background:
          linear-gradient(#e9dfce 1px, transparent 1px),
          linear-gradient(90deg, #e9dfce 1px, transparent 1px),
          radial-gradient(circle at 18% 28%, rgba(88, 139, 164, .16), transparent 18%),
          radial-gradient(circle at 74% 34%, rgba(222, 179, 77, .22), transparent 17%),
          #fffaf0;
        background-size: 28px 28px, 28px 28px, auto, auto, auto;
        touch-action: none;
        user-select: none;
      }

      .playfield:focus {
        outline: 3px solid #d9a61f;
        outline-offset: 5px;
      }

      .portal {
        position: absolute;
        right: 8%;
        top: 10%;
        width: 122px;
        height: 162px;
        border: 4px solid #17140f;
        border-radius: 62px 62px 10px 10px;
        background:
          radial-gradient(circle at center, rgba(86, 174, 222, .9), transparent 45%),
          repeating-radial-gradient(circle at center, rgba(41, 99, 139, .48) 0 8px, rgba(255,255,255,.42) 8px 12px);
        box-shadow: inset 0 -16px 0 rgba(23, 20, 15, .16);
        animation: portal-breathe 2.4s steps(4, end) infinite;
      }

      @keyframes portal-breathe {
        0%, 100% { transform: translateY(0) scale(1); opacity: .86; }
        50% { transform: translateY(-3px) scale(1.025); opacity: 1; }
      }

      .coin {
        position: absolute;
        width: 18px;
        height: 18px;
        border: 3px solid #17140f;
        background: #f7c744;
        box-shadow: inset -3px -3px 0 rgba(23, 20, 15, .18);
        animation: coin-hop 1.5s steps(3, end) infinite;
      }

      .coin:nth-of-type(2) { left: 18%; top: 27%; }
      .coin:nth-of-type(3) { left: 43%; top: 18%; animation-delay: .28s; }
      .coin:nth-of-type(4) { left: 72%; top: 68%; animation-delay: .54s; }

      @keyframes coin-hop {
        0%, 100% { transform: translateY(0); }
        50% { transform: translateY(-5px); }
      }

      .player {
        position: absolute;
        left: 0;
        top: 0;
        width: clamp(104px, 13vw, 154px);
        transform-origin: 50% 100%;
        will-change: transform;
      }

      .player::after {
        content: "";
        position: absolute;
        left: 50%;
        bottom: 5px;
        z-index: 0;
        width: 54%;
        height: 10px;
        transform: translateX(-50%);
        border-radius: 999px;
        background: rgba(23, 20, 15, .16);
      }

      .avatar {
        position: relative;
        z-index: 1;
        display: block;
        width: 100%;
        height: auto;
        image-rendering: pixelated;
      }

      .hud {
        position: absolute;
        left: 14px;
        top: 14px;
        display: flex;
        gap: 8px;
        flex-wrap: wrap;
      }

      .hud span {
        display: inline-grid;
        min-width: 34px;
        height: 30px;
        place-items: center;
        border: 2px solid #17140f;
        background: rgba(255, 250, 240, .82);
        box-shadow: 3px 3px 0 rgba(23, 20, 15, .12);
        font-size: .78rem;
      }

      .pad {
        position: absolute;
        right: 14px;
        bottom: 14px;
        display: grid;
        grid-template-columns: repeat(3, 44px);
        grid-template-rows: repeat(3, 44px);
        gap: 6px;
      }

      .pad button {
        border: 2px solid #17140f;
        border-radius: 0;
        background: rgba(255, 250, 240, .9);
        color: #17140f;
        font: inherit;
        font-size: 1.25rem;
        box-shadow: 3px 3px 0 rgba(23, 20, 15, .12);
        touch-action: none;
      }

      .pad button:active,
      .pad button.is-down {
        transform: translate(2px, 2px);
        box-shadow: 1px 1px 0 rgba(23, 20, 15, .18);
        background: #f7c744;
      }

      .pad [data-dir="up"] { grid-column: 2; grid-row: 1; }
      .pad [data-dir="left"] { grid-column: 1; grid-row: 2; }
      .pad [data-dir="down"] { grid-column: 2; grid-row: 3; }
      .pad [data-dir="right"] { grid-column: 3; grid-row: 2; }

      .sheet {
        display: block;
        width: min(100%, 1160px);
        margin: 0 auto;
        border: 3px solid #17140f;
        background: rgba(255,255,255,.4);
      }

      .grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(112px, 1fr));
        gap: 12px;
      }

      figure {
        margin: 0;
        padding: 10px;
        border: 2px solid #17140f;
        background: rgba(255,255,255,.48);
      }

      figure img {
        display: block;
        width: 100%;
        aspect-ratio: 1;
        object-fit: contain;
        image-rendering: pixelated;
      }

      figcaption {
        margin-top: 8px;
        overflow-wrap: anywhere;
        font-size: .68rem;
        line-height: 1.25;
      }

      @media (max-width: 720px) {
        body { padding: 16px; }
        .playfield { min-height: 520px; }
        .portal { width: 92px; height: 124px; }
        .hud { display: none; }
      }

      @media (prefers-reduced-motion: reduce) {
        .portal,
        .coin {
          animation: none;
        }
      }
    </style>
  </head>
  <body>
    <header>
      <h1>Playable Pixel Avatar Sheet</h1>
      <p>New generated sprite sheet: 8 idle frames, 8 right-walk frames, 8 left-walk frames. The exported PNG frames are transparent and bottom-center normalized.</p>
    </header>

    <section>
      <div class="playfield" id="playfield" tabindex="0" aria-label="Playable avatar field">
        <div class="portal" aria-hidden="true"></div>
        <div class="coin" aria-hidden="true"></div>
        <div class="coin" aria-hidden="true"></div>
        <div class="coin" aria-hidden="true"></div>
        <div class="hud" aria-hidden="true">
          <span>W</span>
          <span>A</span>
          <span>S</span>
          <span>D</span>
          <span>tap</span>
        </div>
        <div class="player" id="player">
          <img class="avatar" id="avatar" src="${manifest.actions.idle.frames[0]}" alt="Controlled pixel avatar" />
        </div>
        <div class="pad" aria-label="Movement controls">
          <button type="button" data-dir="up" aria-label="Move up">↑</button>
          <button type="button" data-dir="left" aria-label="Move left">←</button>
          <button type="button" data-dir="right" aria-label="Move right">→</button>
          <button type="button" data-dir="down" aria-label="Move down">↓</button>
        </div>
      </div>
    </section>

    <section>
      <h2>transparent normalized sheet</h2>
      <img class="sheet" src="${manifest.transparentSheet}" alt="Transparent normalized animation sheet" />
    </section>

    <section>
      <h2>frames</h2>
      <div class="grid">
        ${manifest.frames
          .map(
            (frame) => `<figure>
          <img src="${frame.png}" alt="${frame.name}" loading="lazy" />
          <figcaption>${frame.name}</figcaption>
        </figure>`,
          )
          .join('\n')}
      </div>
    </section>

    <script>
      (() => {
        const playfield = document.querySelector('#playfield')
        const player = document.querySelector('#player')
        const avatar = document.querySelector('#avatar')
        const padButtons = [...document.querySelectorAll('.pad button')]

        const frames = ${JSON.stringify(manifest.actions, null, 10)}

        const idleSequence = [
          frames.idle.frames[0],
          frames.idle.frames[0],
          frames.idle.frames[0],
          frames.idle.frames[0],
          frames.idle.frames[0],
          frames.idle.frames[0],
          frames.idle.frames[0],
          frames.idle.frames[2],
          frames.idle.frames[0],
          frames.idle.frames[0],
          frames.idle.frames[0],
          frames.idle.frames[1],
          frames.idle.frames[0],
          frames.idle.frames[0],
          frames.idle.frames[4],
        ]

        for (const src of [
          ...frames.idle.frames,
          ...frames['walk-right'].frames,
          ...frames['walk-left'].frames,
        ]) {
          const image = new Image()
          image.src = src
        }

        const keys = new Set()
        const pad = new Set()
        const keyMap = new Map([
          ['ArrowUp', 'up'],
          ['KeyW', 'up'],
          ['ArrowDown', 'down'],
          ['KeyS', 'down'],
          ['ArrowLeft', 'left'],
          ['KeyA', 'left'],
          ['ArrowRight', 'right'],
          ['KeyD', 'right'],
        ])

        let x = 0
        let y = 0
        let target = null
        let lastTime = performance.now()
        let activeFrame = ''
        let facing = 'right'

        const setInitialPosition = () => {
          const bounds = playfield.getBoundingClientRect()
          x = bounds.width * 0.28
          y = bounds.height * 0.76
          render()
        }

        const getBounds = () => {
          const bounds = playfield.getBoundingClientRect()
          const width = player.offsetWidth || 120
          const height = player.offsetHeight || 160

          return {
            minX: width * 0.48,
            maxX: bounds.width - width * 0.48,
            minY: height * 0.82,
            maxY: bounds.height - 16,
          }
        }

        const clamp = (value, min, max) => Math.max(min, Math.min(max, value))

        const getDirection = () => {
          const dirs = new Set([...keys, ...pad])
          let dx = 0
          let dy = 0

          if (dirs.has('left')) dx -= 1
          if (dirs.has('right')) dx += 1
          if (dirs.has('up')) dy -= 1
          if (dirs.has('down')) dy += 1

          if (dx || dy) {
            target = null
          } else if (target) {
            dx = target.x - x
            dy = target.y - y
            const distance = Math.hypot(dx, dy)

            if (distance < 5) {
              target = null
              return { dx: 0, dy: 0, moving: false }
            }

            dx /= distance
            dy /= distance
          }

          const magnitude = Math.hypot(dx, dy)
          if (magnitude > 1) {
            dx /= magnitude
            dy /= magnitude
          }

          return { dx, dy, moving: Boolean(dx || dy) }
        }

        const render = () => {
          player.style.transform = 'translate(' + (x - player.offsetWidth / 2) + 'px, ' + (y - player.offsetHeight) + 'px)'
        }

        const tick = (time) => {
          const delta = Math.min(0.05, (time - lastTime) / 1000)
          lastTime = time

          const direction = getDirection()
          const bounds = getBounds()
          const speed = direction.moving ? 248 : 0
          const previousX = x

          if (direction.moving) {
            x += direction.dx * speed * delta
            y += direction.dy * speed * delta
          }

          x = clamp(x, bounds.minX, bounds.maxX)
          y = clamp(y, bounds.minY, bounds.maxY)
          if (x < previousX - 0.05) facing = 'left'
          if (x > previousX + 0.05) facing = 'right'

          const frameSet = direction.moving
            ? frames[facing === 'left' ? 'walk-left' : 'walk-right'].frames
            : idleSequence
          const frameDuration = direction.moving ? 88 : 360
          const nextFrame = frameSet[Math.floor(time / frameDuration) % frameSet.length]

          if (nextFrame !== activeFrame) {
            activeFrame = nextFrame
            avatar.src = nextFrame
          }

          render()
          requestAnimationFrame(tick)
        }

        const setTargetFromEvent = (event) => {
          const bounds = playfield.getBoundingClientRect()
          const limits = getBounds()
          target = {
            x: clamp(event.clientX - bounds.left, limits.minX, limits.maxX),
            y: clamp(event.clientY - bounds.top, limits.minY, limits.maxY),
          }
          playfield.focus({ preventScroll: true })
        }

        window.addEventListener('keydown', (event) => {
          const dir = keyMap.get(event.code)
          if (!dir) return
          event.preventDefault()
          keys.add(dir)
          playfield.focus({ preventScroll: true })
        })

        window.addEventListener('keyup', (event) => {
          const dir = keyMap.get(event.code)
          if (!dir) return
          event.preventDefault()
          keys.delete(dir)
        })

        playfield.addEventListener('pointerdown', (event) => {
          if (event.target.closest('.pad')) return
          setTargetFromEvent(event)
        })

        playfield.addEventListener('pointermove', (event) => {
          if (!event.buttons || event.target.closest('.pad')) return
          setTargetFromEvent(event)
        })

        for (const button of padButtons) {
          const dir = button.dataset.dir
          const down = (event) => {
            event.preventDefault()
            pad.add(dir)
            button.classList.add('is-down')
            target = null
            playfield.focus({ preventScroll: true })
          }
          const up = (event) => {
            event.preventDefault()
            pad.delete(dir)
            button.classList.remove('is-down')
          }

          button.addEventListener('pointerdown', down)
          button.addEventListener('pointerup', up)
          button.addEventListener('pointercancel', up)
          button.addEventListener('pointerleave', up)
        }

        const clearPad = () => {
          pad.clear()
          for (const button of padButtons) button.classList.remove('is-down')
        }

        window.addEventListener('pointerup', clearPad)
        window.addEventListener('pointercancel', clearPad)

        window.addEventListener('blur', () => {
          keys.clear()
          clearPad()
        })

        window.addEventListener('resize', () => {
          const bounds = getBounds()
          x = clamp(x, bounds.minX, bounds.maxX)
          y = clamp(y, bounds.minY, bounds.maxY)
          render()
        })

        setInitialPosition()
        requestAnimationFrame(tick)
      })()
    </script>
  </body>
</html>
`

await writeFile(join(outputRoot, 'preview.html'), previewHtml)

const totalRemainingGreen = normalizedFrames.reduce((sum, frame) => sum + (frame.remainingGreenPixels || 0), 0)
console.log(
  JSON.stringify(
    {
      output: '/assets/imagegen-game/pixel-avatar',
      sourceSize: `${source.width}x${source.height}`,
      frames: normalizedFrames.length,
      frameSize: `${frameWidth}x${frameHeight}`,
      transparentSheet: manifest.transparentSheet,
      remainingGreenPixels: totalRemainingGreen,
    },
    null,
    2,
  ),
)
