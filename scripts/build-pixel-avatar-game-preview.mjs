import { readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'

const avatarRoot = join(process.cwd(), 'public', 'assets', 'imagegen-game', 'pixel-avatar')
const avatarManifest = JSON.parse(await readFile(join(avatarRoot, 'manifest.json'), 'utf8'))
const assetManifest = JSON.parse(await readFile(join(avatarRoot, 'game-assets', 'manifest.json'), 'utf8'))

const assetMap = Object.fromEntries(assetManifest.assets.map((asset) => [asset.slug, asset.path]))
const asset = (slug) => assetMap[slug]

const interactiveItems = [
  { id: 'coin-1', type: 'coin', slug: 'coin-spin-01', x: 17, y: 28, radius: 48, label: 'coin' },
  { id: 'coin-2', type: 'coin', slug: 'coin-spin-01', x: 34, y: 20, radius: 48, label: 'coin' },
  { id: 'coin-3', type: 'coin', slug: 'coin-spin-01', x: 58, y: 26, radius: 48, label: 'coin' },
  { id: 'coin-4', type: 'coin', slug: 'coin-spin-01', x: 74, y: 48, radius: 48, label: 'coin' },
  { id: 'coin-5', type: 'coin', slug: 'coin-spin-01', x: 25, y: 66, radius: 48, label: 'coin' },
  { id: 'coin-6', type: 'coin', slug: 'coin-spin-01', x: 51, y: 78, radius: 48, label: 'coin' },
  { id: 'laptop', type: 'laptop', slug: 'laptop-closed', x: 18, y: 78, radius: 90, label: 'open laptop' },
  { id: 'pizza', type: 'pizza', slug: 'pizza-slice', x: 41, y: 47, radius: 84, label: 'eat pizza' },
  { id: 'notebook', type: 'notebook', slug: 'notebook-open', x: 72, y: 74, radius: 84, label: 'read notes' },
  { id: 'scanner', type: 'scanner', slug: 'health-scanner', x: 10, y: 48, radius: 84, label: 'scan idea' },
  { id: 'trophy', type: 'trophy', slug: 'trophy-gold', x: 88, y: 77, radius: 84, label: 'claim proof' },
  { id: 'portal', type: 'portal', slug: 'portal-idle-01', x: 83, y: 20, radius: 118, label: 'teleport' },
]

const sceneryItems = [
  { slug: 'desk-laptop', x: 9, y: 82, size: 74 },
  { slug: 'plant-small', x: 5, y: 19, size: 54 },
  { slug: 'whiteboard-map', x: 58, y: 12, size: 72 },
  { slug: 'stage-banner', x: 78, y: 10, size: 92 },
  { slug: 'book-stack', x: 37, y: 83, size: 58 },
  { slug: 'microscope', x: 8, y: 43, size: 58 },
  { slug: 'wood-door', x: 91, y: 54, size: 70 },
  { slug: 'ladder', x: 3, y: 68, size: 64 },
  { slug: 'map-scroll', x: 66, y: 88, size: 48 },
]

const controls = [
  ['KeyW', 'up'],
  ['ArrowUp', 'up'],
  ['KeyA', 'left'],
  ['ArrowLeft', 'left'],
  ['KeyS', 'down'],
  ['ArrowDown', 'down'],
  ['KeyD', 'right'],
  ['ArrowRight', 'right'],
]

const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Tanishq Pixel Portfolio Game Room</title>
    <style>
      :root {
        color: #17140f;
        background: #f5efe3;
        font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
      }

      * { box-sizing: border-box; }

      body {
        margin: 0;
        padding: 18px;
        background:
          linear-gradient(45deg, rgba(23, 20, 15, .055) 25%, transparent 25%),
          linear-gradient(-45deg, rgba(23, 20, 15, .055) 25%, transparent 25%),
          linear-gradient(45deg, transparent 75%, rgba(23, 20, 15, .055) 75%),
          linear-gradient(-45deg, transparent 75%, rgba(23, 20, 15, .055) 75%),
          #f5efe3;
        background-position: 0 0, 0 12px, 12px -12px, -12px 0;
        background-size: 24px 24px;
      }

      header,
      section {
        max-width: 1180px;
        margin: 0 auto 22px;
      }

      h1 {
        max-width: 980px;
        margin: 0 0 8px;
        font-size: clamp(2.25rem, 7vw, 5rem);
        line-height: .9;
      }

      p {
        max-width: 880px;
        margin: 0;
        color: rgba(23, 20, 15, .76);
        line-height: 1.5;
      }

      h2 {
        margin: 0 0 12px;
        font-size: clamp(1.4rem, 3vw, 2.1rem);
      }

      .game-shell {
        display: grid;
        grid-template-columns: minmax(0, 1fr) 230px;
        gap: 14px;
        align-items: stretch;
      }

      .playfield {
        position: relative;
        min-height: 620px;
        overflow: hidden;
        border: 3px solid #17140f;
        background:
          linear-gradient(#e9dfce 1px, transparent 1px),
          linear-gradient(90deg, #e9dfce 1px, transparent 1px),
          radial-gradient(circle at 17% 24%, rgba(99, 183, 255, .14), transparent 18%),
          radial-gradient(circle at 82% 35%, rgba(255, 212, 90, .2), transparent 18%),
          #fffaf0;
        background-size: 28px 28px, 28px 28px, auto, auto, auto;
        touch-action: none;
        user-select: none;
      }

      .playfield:focus {
        outline: 3px solid #ffd45a;
        outline-offset: 4px;
      }

      .hud {
        border: 3px solid #17140f;
        background: rgba(255, 250, 240, .92);
        padding: 12px;
        display: grid;
        gap: 10px;
        align-content: start;
      }

      .stat {
        border: 2px solid #17140f;
        background: #fffaf0;
        padding: 9px;
        box-shadow: 4px 4px 0 rgba(23, 20, 15, .12);
      }

      .stat strong {
        display: block;
        margin-bottom: 5px;
        font-size: .72rem;
        text-transform: uppercase;
      }

      .prompt {
        min-height: 76px;
        line-height: 1.35;
      }

      .pad {
        display: grid;
        grid-template-columns: repeat(3, 44px);
        grid-template-rows: repeat(3, 44px);
        gap: 6px;
        justify-content: center;
      }

      button {
        border: 2px solid #17140f;
        border-radius: 0;
        background: #fffaf0;
        color: #17140f;
        font: inherit;
        box-shadow: 3px 3px 0 rgba(23, 20, 15, .16);
        cursor: pointer;
      }

      button:active,
      button.is-down {
        transform: translate(2px, 2px);
        box-shadow: 1px 1px 0 rgba(23, 20, 15, .18);
        background: #ffd45a;
      }

      .pad [data-dir="up"] { grid-column: 2; grid-row: 1; }
      .pad [data-dir="left"] { grid-column: 1; grid-row: 2; }
      .pad [data-dir="right"] { grid-column: 3; grid-row: 2; }
      .pad [data-dir="down"] { grid-column: 2; grid-row: 3; }

      .action-buttons {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 8px;
      }

      .scenery,
      .item,
      .fx,
      .action-prop {
        position: absolute;
        image-rendering: pixelated;
        pointer-events: none;
      }

      .scenery {
        opacity: .88;
        filter: drop-shadow(4px 4px 0 rgba(23, 20, 15, .08));
      }

      .item {
        z-index: 4;
        width: 48px;
        transform: translate(-50%, -50%);
        filter: drop-shadow(4px 4px 0 rgba(23, 20, 15, .12));
        transition: opacity .22s steps(3, end), transform .22s steps(3, end);
      }

      .item[data-type="portal"] {
        width: 96px;
      }

      .item.is-collected {
        opacity: 0;
        transform: translate(-50%, -76%) scale(.35);
      }

      .item.is-near {
        animation: item-near .7s steps(3, end) infinite;
      }

      @keyframes item-near {
        50% { transform: translate(-50%, -56%) scale(1.08); }
      }

      .player {
        position: absolute;
        left: 0;
        top: 0;
        z-index: 8;
        width: clamp(112px, 13vw, 154px);
        transform-origin: 50% 100%;
        will-change: transform;
      }

      .player::after {
        content: "";
        position: absolute;
        left: 50%;
        bottom: 4px;
        z-index: 0;
        width: 56%;
        height: 10px;
        transform: translateX(-50%);
        background: rgba(23, 20, 15, .16);
        border-radius: 999px;
      }

      .player.is-jumping .avatar-wrap {
        animation: avatar-jump .52s steps(7, end);
      }

      .player.is-acting .avatar-wrap {
        animation: avatar-act .42s steps(3, end) infinite;
      }

      @keyframes avatar-jump {
        0%, 100% { transform: translateY(0); }
        35% { transform: translateY(-46px); }
        65% { transform: translateY(-38px); }
      }

      @keyframes avatar-act {
        50% { transform: translateY(-3px); }
      }

      .avatar-wrap {
        position: relative;
        z-index: 1;
      }

      .avatar {
        display: block;
        width: 100%;
        height: auto;
        image-rendering: pixelated;
      }

      .action-prop {
        right: -16px;
        bottom: 30px;
        z-index: 3;
        width: 64px;
        transform: scale(1.15);
      }

      .speech {
        position: absolute;
        left: 50%;
        bottom: calc(100% - 18px);
        z-index: 5;
        min-width: 150px;
        max-width: 210px;
        transform: translateX(-50%);
        border: 2px solid #17140f;
        background: #fffaf0;
        padding: 7px 9px;
        box-shadow: 4px 4px 0 rgba(23, 20, 15, .14);
        font-size: .72rem;
        line-height: 1.25;
      }

      .fx {
        z-index: 10;
        width: 64px;
        transform: translate(-50%, -50%);
      }

      .asset-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(94px, 1fr));
        gap: 10px;
      }

      figure {
        margin: 0;
        border: 2px solid #17140f;
        background: rgba(255, 250, 240, .72);
        padding: 8px;
        min-height: 118px;
      }

      figure img {
        display: block;
        width: 62px;
        height: 62px;
        margin: 0 auto;
        image-rendering: pixelated;
        object-fit: contain;
      }

      figcaption {
        margin-top: 7px;
        color: rgba(23, 20, 15, .72);
        font-size: .66rem;
        line-height: 1.2;
        overflow-wrap: anywhere;
        text-align: center;
      }

      .sheet {
        display: block;
        width: min(100%, 1160px);
        border: 3px solid #17140f;
        background: rgba(255, 250, 240, .72);
        image-rendering: pixelated;
      }

      @media (max-width: 860px) {
        .game-shell {
          grid-template-columns: 1fr;
        }

        .playfield {
          min-height: 540px;
        }

        .hud {
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }

        .pad {
          transform-origin: top left;
          transform: scale(.92);
        }
      }

      @media (prefers-reduced-motion: reduce) {
        .item.is-near,
        .player.is-jumping .avatar-wrap,
        .player.is-acting .avatar-wrap {
          animation: none;
        }
      }
    </style>
  </head>
  <body>
    <header>
      <h1>Tanishq Pixel Room</h1>
      <p>Walk around, collect coins, jump, open the laptop, eat pizza, inspect props, and use the portal after collecting the coins.</p>
    </header>

    <section class="game-shell">
      <div class="playfield" id="playfield" tabindex="0" aria-label="Playable pixel portfolio room">
        <div class="player" id="player">
          <div class="avatar-wrap">
            <div class="speech" id="speech" hidden></div>
            <img class="action-prop" id="action-prop" src="${asset('laptop-open-01')}" alt="" hidden />
            <img class="avatar" id="avatar" src="${avatarManifest.actions.idle.frames[0]}" alt="Controlled pixel avatar" />
          </div>
        </div>
      </div>

      <aside class="hud" aria-label="Game controls and status">
        <div class="stat">
          <strong>Coins</strong>
          <span id="coin-count">0 / 6</span>
        </div>
        <div class="stat">
          <strong>Room</strong>
          <span id="room-name">portfolio lobby</span>
        </div>
        <div class="stat prompt">
          <strong>Nearby</strong>
          <span id="prompt-text">Walk with WASD or tap the room.</span>
        </div>
        <div class="pad" aria-label="Movement controls">
          <button type="button" data-dir="up" aria-label="Move up">&uarr;</button>
          <button type="button" data-dir="left" aria-label="Move left">&larr;</button>
          <button type="button" data-dir="right" aria-label="Move right">&rarr;</button>
          <button type="button" data-dir="down" aria-label="Move down">&darr;</button>
        </div>
        <div class="action-buttons">
          <button type="button" id="jump-button">Jump</button>
          <button type="button" id="interact-button">Use</button>
        </div>
        <div class="stat">
          <strong>Keys</strong>
          <span>Space/J jump, E use</span>
        </div>
      </aside>
    </section>

    <section>
      <h2>New Asset Library</h2>
      <p>${assetManifest.count} separate SVG assets: animated coins, portal frames, laptop opening, pizza eating, pickup sparks, jump dust, teleporter bursts, props, proof items, UI, and room objects.</p>
    </section>

    <section class="asset-grid">
      ${assetManifest.assets
        .map(
          (entry) => `<figure>
        <img src="${entry.path}" alt="${entry.title}" loading="lazy" />
        <figcaption>${entry.slug}</figcaption>
      </figure>`,
        )
        .join('\n')}
    </section>

    <section>
      <h2>Character Sheet</h2>
      <img class="sheet" src="${avatarManifest.transparentSheet}" alt="Transparent normalized character animation sheet" />
    </section>

    <script>
      (() => {
        const playfield = document.querySelector('#playfield')
        const player = document.querySelector('#player')
        const avatar = document.querySelector('#avatar')
        const actionProp = document.querySelector('#action-prop')
        const speech = document.querySelector('#speech')
        const promptText = document.querySelector('#prompt-text')
        const coinCount = document.querySelector('#coin-count')
        const roomName = document.querySelector('#room-name')
        const jumpButton = document.querySelector('#jump-button')
        const interactButton = document.querySelector('#interact-button')
        const padButtons = [...document.querySelectorAll('.pad button')]

        const frames = ${JSON.stringify(avatarManifest.actions, null, 10)}
        const animations = ${JSON.stringify(assetManifest.animations, null, 10)}
        const assetMap = ${JSON.stringify(assetMap, null, 10)}
        const sceneryItems = ${JSON.stringify(sceneryItems)}
        const itemModels = ${JSON.stringify(interactiveItems)}
        const keyMap = new Map(${JSON.stringify(controls)})

        const idleSequence = [
          frames.idle.frames[0],
          frames.idle.frames[0],
          frames.idle.frames[0],
          frames.idle.frames[0],
          frames.idle.frames[2],
          frames.idle.frames[0],
          frames.idle.frames[0],
          frames.idle.frames[1],
        ]

        const preload = [
          ...frames.idle.frames,
          ...frames['walk-right'].frames,
          ...frames['walk-left'].frames,
          ...Object.values(animations).flat(),
          ...Object.values(assetMap),
        ]

        for (const src of preload) {
          const image = new Image()
          image.src = src
        }

        const state = {
          x: 0,
          y: 0,
          target: null,
          lastTime: performance.now(),
          activeFrame: '',
          facing: 'right',
          coins: 0,
          room: 0,
          action: null,
          jumpUntil: 0,
          speechUntil: 0,
          nearestId: null,
        }

        const rooms = ['portfolio lobby', 'project portal', 'proof room', 'study lab']
        const keys = new Set()
        const pad = new Set()
        const items = itemModels.map((item) => ({ ...item, collected: false, element: null }))
        const fxItems = []

        const asset = (slug) => assetMap[slug]
        const animationFrame = (name, time, duration) => {
          const list = animations[name] || []
          if (!list.length) return ''
          return list[Math.floor(time / duration) % list.length]
        }

        const pct = (value) => value + '%'

        const spawnScene = () => {
          for (const scene of sceneryItems) {
            const img = document.createElement('img')
            img.className = 'scenery'
            img.src = asset(scene.slug)
            img.alt = ''
            img.style.left = pct(scene.x)
            img.style.top = pct(scene.y)
            img.style.width = scene.size + 'px'
            playfield.append(img)
          }

          for (const item of items) {
            const img = document.createElement('img')
            img.className = 'item'
            img.dataset.id = item.id
            img.dataset.type = item.type
            img.src = asset(item.slug)
            img.alt = item.label
            img.style.left = pct(item.x)
            img.style.top = pct(item.y)
            playfield.append(img)
            item.element = img
          }
        }

        const setInitialPosition = () => {
          const bounds = playfield.getBoundingClientRect()
          state.x = bounds.width * 0.23
          state.y = bounds.height * 0.72
          render()
        }

        const boundsForPlayer = () => {
          const bounds = playfield.getBoundingClientRect()
          const width = player.offsetWidth || 128
          const height = player.offsetHeight || 160
          return {
            minX: width * 0.45,
            maxX: bounds.width - width * 0.45,
            minY: height * 0.78,
            maxY: bounds.height - 16,
          }
        }

        const clamp = (value, min, max) => Math.max(min, Math.min(max, value))

        const setTargetFromEvent = (event) => {
          if (event.target.closest('button')) return
          const rect = playfield.getBoundingClientRect()
          const limits = boundsForPlayer()
          state.target = {
            x: clamp(event.clientX - rect.left, limits.minX, limits.maxX),
            y: clamp(event.clientY - rect.top, limits.minY, limits.maxY),
          }
          playfield.focus({ preventScroll: true })
        }

        const getDirection = () => {
          if (state.action && performance.now() < state.action.until) {
            return { dx: 0, dy: 0, moving: false }
          }

          const dirs = new Set([...keys, ...pad])
          let dx = 0
          let dy = 0
          if (dirs.has('left')) dx -= 1
          if (dirs.has('right')) dx += 1
          if (dirs.has('up')) dy -= 1
          if (dirs.has('down')) dy += 1

          if (dx || dy) {
            state.target = null
          } else if (state.target) {
            dx = state.target.x - state.x
            dy = state.target.y - state.y
            const distance = Math.hypot(dx, dy)
            if (distance < 5) {
              state.target = null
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

        const showSpeech = (text, duration = 1250) => {
          speech.textContent = text
          speech.hidden = false
          state.speechUntil = performance.now() + duration
        }

        const spawnFx = (name, x, y, duration = 420) => {
          const frameset = animations[name] || []
          if (!frameset.length) return
          const img = document.createElement('img')
          img.className = 'fx'
          img.src = frameset[0]
          img.alt = ''
          img.dataset.animation = name
          img.dataset.duration = String(duration)
          img.dataset.start = String(performance.now())
          img.style.left = x + 'px'
          img.style.top = y + 'px'
          playfield.append(img)
          fxItems.push(img)
        }

        const collectCoin = (item) => {
          if (item.collected) return
          item.collected = true
          state.coins += 1
          item.element.classList.add('is-collected')
          const rect = playfield.getBoundingClientRect()
          spawnFx('pickup-spark', (item.x / 100) * rect.width, (item.y / 100) * rect.height)
          showSpeech(state.coins >= 6 ? 'Portal is charged.' : 'coin collected')
          coinCount.textContent = state.coins + ' / 6'
        }

        const interact = () => {
          const item = nearestItem()
          if (!item) {
            showSpeech('Nothing close enough.')
            return
          }

          if (item.type === 'coin') {
            collectCoin(item)
            return
          }

          const now = performance.now()
          const rect = playfield.getBoundingClientRect()
          const ix = (item.x / 100) * rect.width
          const iy = (item.y / 100) * rect.height

          if (item.type === 'portal') {
            if (state.coins < 6) {
              showSpeech('Need all 6 coins.')
              spawnFx('pickup-spark', ix, iy, 520)
              return
            }
            state.action = { type: 'portal', until: now + 860, started: now }
            spawnFx('teleport-burst', ix, iy, 740)
            showSpeech('teleporting')
            return
          }

          if (item.type === 'laptop') {
            state.action = { type: 'laptop', until: now + 1550, started: now }
            showSpeech('opening laptop')
          } else if (item.type === 'pizza') {
            state.action = { type: 'pizza', until: now + 1450, started: now }
            showSpeech('pizza break')
          } else if (item.type === 'scanner') {
            state.action = { type: 'scanner', until: now + 1150, started: now }
            actionProp.src = asset('health-scanner')
            showSpeech('scanning idea')
          } else if (item.type === 'trophy') {
            state.action = { type: 'trophy', until: now + 1150, started: now }
            actionProp.src = asset('trophy-gold')
            showSpeech('proof unlocked')
          } else {
            state.action = { type: 'inspect', until: now + 1050, started: now }
            actionProp.src = asset(item.slug)
            showSpeech(item.label)
          }
        }

        const jump = () => {
          const now = performance.now()
          state.jumpUntil = now + 520
          const rect = playfield.getBoundingClientRect()
          spawnFx('jump-dust', state.x, state.y - 8, 520)
          showSpeech('jump')
          playfield.focus({ preventScroll: true })
        }

        const nearestItem = () => {
          const rect = playfield.getBoundingClientRect()
          let nearest = null
          let nearestDistance = Infinity
          for (const item of items) {
            if (item.collected) continue
            const ix = (item.x / 100) * rect.width
            const iy = (item.y / 100) * rect.height
            const distance = Math.hypot(ix - state.x, iy - state.y)
            if (distance < item.radius && distance < nearestDistance) {
              nearest = item
              nearestDistance = distance
            }
          }
          return nearest
        }

        const updateNearest = () => {
          const nearest = nearestItem()
          state.nearestId = nearest ? nearest.id : null
          for (const item of items) {
            item.element.classList.toggle('is-near', item.id === state.nearestId)
          }

          if (!nearest) {
            promptText.textContent = 'Walk with WASD or tap the room.'
          } else if (nearest.type === 'coin') {
            promptText.textContent = 'Walk into coin or press E.'
          } else if (nearest.type === 'portal') {
            promptText.textContent = state.coins >= 6 ? 'Press E to teleport.' : 'Portal needs 6 coins.'
          } else {
            promptText.textContent = 'Press E: ' + nearest.label + '.'
          }
        }

        const updateItemAnimations = (time) => {
          for (const item of items) {
            if (item.collected) continue
            if (item.type === 'coin') {
              item.element.src = animationFrame('coin-spin', time, 105)
            } else if (item.type === 'portal') {
              item.element.src = animationFrame('portal-idle', time, 130)
            }
          }
        }

        const updateAction = (time) => {
          const now = performance.now()
          const active = state.action && now < state.action.until
          player.classList.toggle('is-acting', Boolean(active))
          player.classList.toggle('is-jumping', now < state.jumpUntil)
          actionProp.hidden = !active || state.action.type === 'portal'

          if (!active) {
            if (state.action && state.action.type === 'portal') {
              const limits = boundsForPlayer()
              state.room = (state.room + 1) % rooms.length
              state.x = clamp(playfield.getBoundingClientRect().width * 0.18, limits.minX, limits.maxX)
              state.y = clamp(playfield.getBoundingClientRect().height * 0.72, limits.minY, limits.maxY)
              state.coins = 0
              for (const item of items) {
                if (item.type === 'coin') {
                  item.collected = false
                  item.element.classList.remove('is-collected')
                }
              }
              coinCount.textContent = '0 / 6'
              roomName.textContent = rooms[state.room]
              showSpeech('new room')
            }
            state.action = null
            if (performance.now() > state.speechUntil) speech.hidden = true
            return
          }

          if (state.action.type === 'laptop') {
            actionProp.src = animationFrame('laptop-open', time, 140)
          } else if (state.action.type === 'pizza') {
            actionProp.src = animationFrame('pizza-eat', time, 135)
          }
        }

        const updateFx = (time) => {
          for (let i = fxItems.length - 1; i >= 0; i -= 1) {
            const element = fxItems[i]
            const name = element.dataset.animation
            const duration = Number(element.dataset.duration)
            const start = Number(element.dataset.start)
            const elapsed = performance.now() - start
            const frameset = animations[name] || []
            if (!frameset.length) {
              element.remove()
              fxItems.splice(i, 1)
              continue
            }
            const index = Math.min(frameset.length - 1, Math.floor((elapsed / duration) * frameset.length))
            element.src = frameset[index]
            if (elapsed > duration) {
              element.remove()
              fxItems.splice(i, 1)
            }
          }
        }

        const render = () => {
          player.style.transform = 'translate(' + (state.x - player.offsetWidth / 2) + 'px, ' + (state.y - player.offsetHeight) + 'px)'
        }

        const tick = (time) => {
          const delta = Math.min(0.05, (time - state.lastTime) / 1000)
          state.lastTime = time

          const direction = getDirection()
          const limits = boundsForPlayer()
          const previousX = state.x
          const speed = direction.moving ? 252 : 0

          if (direction.moving) {
            state.x += direction.dx * speed * delta
            state.y += direction.dy * speed * delta
          }

          state.x = clamp(state.x, limits.minX, limits.maxX)
          state.y = clamp(state.y, limits.minY, limits.maxY)
          if (state.x < previousX - 0.05) state.facing = 'left'
          if (state.x > previousX + 0.05) state.facing = 'right'

          for (const item of items) {
            if (item.type === 'coin' && !item.collected) {
              const rect = playfield.getBoundingClientRect()
              const ix = (item.x / 100) * rect.width
              const iy = (item.y / 100) * rect.height
              if (Math.hypot(ix - state.x, iy - state.y) < item.radius * .55) collectCoin(item)
            }
          }

          const frameSet = direction.moving
            ? frames[state.facing === 'left' ? 'walk-left' : 'walk-right'].frames
            : idleSequence
          const frameDuration = direction.moving ? 88 : 430
          const nextFrame = frameSet[Math.floor(time / frameDuration) % frameSet.length]
          if (nextFrame !== state.activeFrame) {
            state.activeFrame = nextFrame
            avatar.src = nextFrame
          }

          updateItemAnimations(time)
          updateAction(time)
          updateFx(time)
          updateNearest()
          render()
          requestAnimationFrame(tick)
        }

        window.addEventListener('keydown', (event) => {
          const dir = keyMap.get(event.code)
          if (dir) {
            event.preventDefault()
            keys.add(dir)
            playfield.focus({ preventScroll: true })
            return
          }

          if (event.code === 'Space' || event.code === 'KeyJ') {
            event.preventDefault()
            jump()
          }

          if (event.code === 'KeyE') {
            event.preventDefault()
            interact()
          }
        })

        window.addEventListener('keyup', (event) => {
          const dir = keyMap.get(event.code)
          if (!dir) return
          event.preventDefault()
          keys.delete(dir)
        })

        playfield.addEventListener('pointerdown', setTargetFromEvent)
        playfield.addEventListener('pointermove', (event) => {
          if (!event.buttons) return
          setTargetFromEvent(event)
        })

        for (const button of padButtons) {
          const dir = button.dataset.dir
          const down = (event) => {
            event.preventDefault()
            pad.add(dir)
            button.classList.add('is-down')
            state.target = null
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

        jumpButton.addEventListener('click', jump)
        interactButton.addEventListener('click', interact)

        window.addEventListener('resize', () => {
          const limits = boundsForPlayer()
          state.x = clamp(state.x, limits.minX, limits.maxX)
          state.y = clamp(state.y, limits.minY, limits.maxY)
          render()
        })

        spawnScene()
        setInitialPosition()
        coinCount.textContent = '0 / 6'
        roomName.textContent = rooms[state.room]
        requestAnimationFrame(tick)
      })()
    </script>
  </body>
</html>
`

await writeFile(join(avatarRoot, 'preview.html'), html)

console.log(
  JSON.stringify(
    {
      output: '/assets/imagegen-game/pixel-avatar/preview.html',
      assets: assetManifest.count,
      interactions: interactiveItems.length,
    },
    null,
    2,
  ),
)
