import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { basename, join } from 'node:path'

const sourceSvg =
  '/Users/tanishqaggarwal/Downloads/ig_0029dafb13c82caa016a499d127c1c819197d866e03c1d145e (1).svg'

const names = [
  'avatar-idle-01',
  'avatar-idle-02-blink',
  'avatar-idle-03-breathe',
  'avatar-idle-04-look',
  'avatar-idle-05-sparkle',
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
  'avatar-idea-cube',
  'avatar-present-map',
  'avatar-health-scan',
  'avatar-hold-laptop',
  'avatar-celebrate',
]

const cols = 5
const rows = 4
const sourceWidth = 1254
const sourceHeight = 1254
const frameWidth = Math.ceil(sourceWidth / cols)
const frameHeight = Math.ceil(sourceHeight / rows)

const outputRoot = join(process.cwd(), 'public', 'assets', 'imagegen-game', 'vector-avatar')
const framesDir = join(outputRoot, 'frames')
const animationsDir = join(outputRoot, 'animations')

const escapeXml = (value) =>
  value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')

const getFrame = (index) => {
  const col = index % cols
  const row = Math.floor(index / cols)
  const x1 = Math.round((col * sourceWidth) / cols)
  const x2 = Math.round(((col + 1) * sourceWidth) / cols)
  const y1 = Math.round((row * sourceHeight) / rows)
  const y2 = Math.round(((row + 1) * sourceHeight) / rows)

  return {
    name: names[index],
    index,
    col,
    row,
    x1,
    y1,
    width: x2 - x1,
    height: y2 - y1,
  }
}

const getFrameKeyframes = (className, index, total) => {
  const start = (index / total) * 100
  const end = ((index + 1) / total) * 100
  const before = Math.max(0, start - 0.001)
  const after = Math.min(100, end + 0.001)

  return `
    .${className}-${index} { animation: show-${className}-${index} var(--duration) steps(1, end) infinite; }
    @keyframes show-${className}-${index} {
      0%, ${before.toFixed(3)}% { opacity: 0; }
      ${start.toFixed(3)}%, ${end.toFixed(3)}% { opacity: 1; }
      ${after.toFixed(3)}%, 100% { opacity: 0; }
    }`
}

const buildFrameUse = (frame, className = '') =>
  `<g${className ? ` class="${className}"` : ''}>
      <use href="#avatar-source" transform="translate(${-frame.x1} ${-frame.y1})"/>
    </g>`

const buildFrameSvg = (frame, vectorContent) => `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${frame.width}" height="${frame.height}" viewBox="0 0 ${frame.width} ${frame.height}" role="img" aria-label="${escapeXml(frame.name)}">
  <title>${escapeXml(frame.name)}</title>
  <style>
    svg { background: transparent; overflow: hidden; }
  </style>
  <defs>
    <g id="avatar-source">
${vectorContent}
    </g>
  </defs>
  ${buildFrameUse(frame)}
</svg>
`

const buildLoopAnimation = ({ title, fileName, frameIndexes, duration, moving = false }, vectorContent) => {
  const frames = frameIndexes.map(getFrame)
  const className = fileName.replace(/[^a-z0-9]+/gi, '-')
  const width = moving ? 900 : frameWidth
  const height = frameHeight
  const moveCss = moving
    ? `
    .walker {
      animation: walk-across 4.2s linear infinite;
    }

    @keyframes walk-across {
      0% { transform: translate(-40px, 0); }
      100% { transform: translate(700px, 0); }
    }`
    : ''

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${escapeXml(title)}">
  <title>${escapeXml(title)}</title>
  <style>
    svg {
      background: transparent;
      overflow: hidden;
      --duration: ${duration};
    }

    .frame {
      opacity: 0;
      transform-box: fill-box;
      transform-origin: center bottom;
    }

    ${frames.map((_, index) => getFrameKeyframes(className, index, frames.length)).join('\n')}
    ${moveCss}

    @media (prefers-reduced-motion: reduce) {
      .frame,
      .walker {
        animation: none;
      }

      .frame:first-of-type {
        opacity: 1;
      }
    }
  </style>
  <defs>
    <g id="avatar-source">
${vectorContent}
    </g>
  </defs>
  <g class="${moving ? 'walker' : 'pose'}">
    ${frames.map((frame, index) => buildFrameUse(frame, `frame ${className}-${index}`)).join('\n')}
  </g>
</svg>
`
}

await mkdir(framesDir, { recursive: true })
await mkdir(animationsDir, { recursive: true })

const rawSvg = await readFile(sourceSvg, 'utf8')
const sourceBody = rawSvg
  .replace(/<\?xml[^>]*>\s*/u, '')
  .replace(/<svg\b[^>]*>/u, '')
  .replace(/<\/svg>\s*$/u, '')
const vectorContent = sourceBody
  .replace(
    /<path\s+d="M0,0 L1254,0 L1254,1254 L0,1254 Z "\s+fill="#FAF7F1"\s+transform="translate\(0,0\)"\/>\s*/u,
    '',
  )
  .trim()
  .split('\n')
  .map((line) => `      ${line}`)
  .join('\n')

const frames = names.map((_, index) => getFrame(index))

await writeFile(
  join(outputRoot, 'source-transparent.svg'),
  `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${sourceWidth}" height="${sourceHeight}" viewBox="0 0 ${sourceWidth} ${sourceHeight}" role="img" aria-label="Transparent avatar vector source sheet">
  <title>Transparent avatar vector source sheet</title>
  <style>svg { background: transparent; }</style>
${vectorContent}
</svg>
`,
)

for (const frame of frames) {
  await writeFile(join(framesDir, `${frame.name}.svg`), buildFrameSvg(frame, vectorContent))
}

const animations = [
  {
    title: 'Avatar idle loop',
    fileName: 'avatar-idle-loop.svg',
    frameIndexes: [0, 1, 2, 3, 4],
    duration: '2.2s',
  },
  {
    title: 'Avatar walk loop',
    fileName: 'avatar-walk-loop.svg',
    frameIndexes: [5, 6, 7, 8],
    duration: '0.72s',
  },
  {
    title: 'Avatar walking across',
    fileName: 'avatar-walk-across.svg',
    frameIndexes: [5, 6, 7, 8],
    duration: '0.72s',
    moving: true,
  },
]

for (const animation of animations) {
  await writeFile(
    join(animationsDir, animation.fileName),
    buildLoopAnimation(animation, vectorContent),
  )
}

const manifest = {
  source: sourceSvg,
  sourceFile: basename(sourceSvg),
  transparentSource: '/assets/imagegen-game/vector-avatar/source-transparent.svg',
  frameCount: frames.length,
  grid: { cols, rows, sourceWidth, sourceHeight, frameWidth, frameHeight },
  frames: frames.map((frame) => ({
    ...frame,
    svg: `/assets/imagegen-game/vector-avatar/frames/${frame.name}.svg`,
  })),
  animations: animations.map((animation) => ({
    title: animation.title,
    svg: `/assets/imagegen-game/vector-avatar/animations/${animation.fileName}`,
  })),
}

await writeFile(join(outputRoot, 'manifest.json'), `${JSON.stringify(manifest, null, 2)}\n`)

const previewHtml = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Control The Vector Avatar</title>
    <style>
      :root {
        color: #17140f;
        background: #f5efe3;
        font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
      }

      * { box-sizing: border-box; }

      body {
        margin: 0;
        padding: 28px;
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
        margin: 0 auto 32px;
      }

      h1 {
        margin: 0 0 10px;
        font-size: clamp(2rem, 6vw, 4.5rem);
        line-height: .95;
      }

      p { max-width: 760px; line-height: 1.55; }

      h2 { margin: 0 0 14px; }

      .playfield {
        position: relative;
        height: min(68vh, 720px);
        min-height: 420px;
        overflow: hidden;
        border: 3px solid #17140f;
        background:
          linear-gradient(#e9dfce 1px, transparent 1px),
          linear-gradient(90deg, #e9dfce 1px, transparent 1px),
          radial-gradient(circle at 22% 26%, rgba(88, 139, 164, .18), transparent 18%),
          radial-gradient(circle at 78% 32%, rgba(222, 179, 77, .24), transparent 16%),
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
        right: 9%;
        top: 11%;
        width: 128px;
        height: 168px;
        border: 4px solid #17140f;
        border-radius: 64px 64px 10px 10px;
        background:
          radial-gradient(circle at center, rgba(86, 174, 222, .9), transparent 46%),
          repeating-radial-gradient(circle at center, rgba(41, 99, 139, .46) 0 8px, rgba(255,255,255,.42) 8px 12px);
        box-shadow: inset 0 -18px 0 rgba(23, 20, 15, .16);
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

      .coin:nth-of-type(2) { left: 18%; top: 26%; }
      .coin:nth-of-type(3) { left: 42%; top: 18%; animation-delay: .28s; }
      .coin:nth-of-type(4) { left: 72%; top: 68%; animation-delay: .54s; }

      @keyframes coin-hop {
        0%, 100% { transform: translateY(0); }
        50% { transform: translateY(-5px); }
      }

      .player {
        position: absolute;
        left: 0;
        top: 0;
        width: clamp(96px, 13vw, 152px);
        transform-origin: 50% 100%;
        will-change: transform;
      }

      .player::after {
        content: "";
        position: absolute;
        left: 50%;
        bottom: -2px;
        width: 64%;
        height: 12px;
        transform: translateX(-50%);
        border-radius: 999px;
        background: rgba(23, 20, 15, .18);
      }

      .avatar {
        position: relative;
        z-index: 1;
        display: block;
        width: 100%;
        height: auto;
        transform: scaleX(var(--face, 1));
        transform-origin: 50% 100%;
        filter: drop-shadow(0 7px 0 rgba(23, 20, 15, .08));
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
        background: rgba(255, 250, 240, .88);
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

      .animations {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
        gap: 14px;
      }

      .animation-card,
      figure {
        margin: 0;
        border: 2px solid #17140f;
        background: rgba(255,255,255,.44);
        padding: 12px;
      }

      .animation-card img {
        display: block;
        width: 100%;
        min-height: 170px;
        object-fit: contain;
      }

      .grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
        gap: 12px;
      }

      figure img {
        display: block;
        width: 100%;
        aspect-ratio: 1;
        object-fit: contain;
      }

      figcaption,
      .caption {
        margin-top: 8px;
        overflow-wrap: anywhere;
        font-size: .7rem;
        line-height: 1.25;
      }

      @media (max-width: 720px) {
        body { padding: 18px; }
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
      <h1>Control The Character</h1>
      <p>Transparent vector frames are driving the character directly. Move him around the field, then scroll down to inspect the SVG frames.</p>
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
          <span>↖</span>
        </div>
        <div class="player" id="player">
          <img class="avatar" id="avatar" src="/assets/imagegen-game/vector-avatar/frames/avatar-idle-01.svg" alt="Controlled avatar" />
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
      <h2>animations</h2>
      <div class="animations">
        ${animations
          .map(
            (animation) => `<div class="animation-card">
          <img src="/assets/imagegen-game/vector-avatar/animations/${animation.fileName}" alt="${escapeXml(animation.title)}" />
          <div class="caption">${escapeXml(animation.title)}</div>
        </div>`,
          )
          .join('\n')}
      </div>
    </section>

    <section>
      <h2>frames</h2>
      <div class="grid">
        ${frames
          .map(
            (frame) => `<figure>
          <img src="/assets/imagegen-game/vector-avatar/frames/${frame.name}.svg" alt="${escapeXml(frame.name)}" loading="lazy" />
          <figcaption>${escapeXml(frame.name)}</figcaption>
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

        const frames = {
          idle: [
            '/assets/imagegen-game/vector-avatar/frames/avatar-idle-01.svg',
            '/assets/imagegen-game/vector-avatar/frames/avatar-idle-02-blink.svg',
            '/assets/imagegen-game/vector-avatar/frames/avatar-idle-03-breathe.svg',
            '/assets/imagegen-game/vector-avatar/frames/avatar-idle-04-look.svg',
            '/assets/imagegen-game/vector-avatar/frames/avatar-idle-05-sparkle.svg',
          ],
          walk: [
            '/assets/imagegen-game/vector-avatar/frames/avatar-walk-01.svg',
            '/assets/imagegen-game/vector-avatar/frames/avatar-walk-02.svg',
            '/assets/imagegen-game/vector-avatar/frames/avatar-walk-03.svg',
            '/assets/imagegen-game/vector-avatar/frames/avatar-walk-04.svg',
          ],
        }

        for (const src of [...frames.idle, ...frames.walk]) {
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
        let face = 1
        let target = null
        let lastTime = performance.now()
        let activeSet = frames.idle
        let activeFrame = -1

        const setInitialPosition = () => {
          const bounds = playfield.getBoundingClientRect()
          x = bounds.width * 0.28
          y = bounds.height * 0.76
          render()
        }

        const getBounds = () => {
          const bounds = playfield.getBoundingClientRect()
          const width = player.offsetWidth || 120
          const height = width * 1.25

          return {
            minX: width * 0.45,
            maxX: bounds.width - width * 0.45,
            minY: height * 0.76,
            maxY: bounds.height - 18,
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
          avatar.style.setProperty('--face', face)
        }

        const tick = (time) => {
          const delta = Math.min(0.05, (time - lastTime) / 1000)
          lastTime = time

          const direction = getDirection()
          const bounds = getBounds()
          const speed = direction.moving ? 238 : 0

          if (direction.moving) {
            x += direction.dx * speed * delta
            y += direction.dy * speed * delta
            if (Math.abs(direction.dx) > 0.05) face = direction.dx < 0 ? -1 : 1
          }

          x = clamp(x, bounds.minX, bounds.maxX)
          y = clamp(y, bounds.minY, bounds.maxY)

          activeSet = direction.moving ? frames.walk : frames.idle
          const frameDuration = direction.moving ? 120 : 430
          const nextFrame = Math.floor(time / frameDuration) % activeSet.length

          if (nextFrame !== activeFrame || avatar.src !== activeSet[nextFrame]) {
            activeFrame = nextFrame
            avatar.src = activeSet[nextFrame]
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

        window.addEventListener('blur', () => {
          keys.clear()
          pad.clear()
          for (const button of padButtons) button.classList.remove('is-down')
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

console.log(
  JSON.stringify(
    {
      output: '/assets/imagegen-game/vector-avatar',
      frames: frames.length,
      animations: animations.length,
    },
    null,
    2,
  ),
)
