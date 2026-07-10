const WORLD = { width: 1672, height: 941 }
const PLAYER = { width: 48, height: 132, visualWidth: 132, visualHeight: 206 }
const PHYSICS = {
  gravity: 2850,
  runSpeed: 430,
  climbSpeed: 330,
  acceleration: 5000,
  friction: 6200,
  jumpVelocity: -1080,
  coyoteMs: 110,
  jumpBufferMs: 130,
}

const paths = {
  asset: (name) => `./game-assets/${name}.svg`,
}

const actionManifest = await fetch('./action-animations.json').then((response) => {
  if (!response.ok) throw new Error(`Could not load action animation manifest: ${response.status}`)
  return response.json()
})
const actionFrames = (key) => actionManifest.actions[key]?.frames || []

const animations = {
  idle: actionFrames('new-idle'),
  walkRight: actionFrames('new-walk-right'),
  runRight: actionFrames('new-run-right'),
  jumpUp: actionFrames('jump-up'),
  fallLand: actionFrames('fall-land'),
  crouchCrawl: actionFrames('crouch-crawl'),
  talk: actionFrames('talk'),
  reaction: actionFrames('reaction'),
  victory: actionFrames('victory'),
  laptopAction: actionFrames('laptop-action'),
  pizzaAction: actionFrames('pizza-action'),
  coinAction: actionFrames('coin-action'),
  portalAction: actionFrames('portal-action'),
  climbAction: actionFrames('climb-action'),
  proofAction: actionFrames('proof-action'),
  coin: Array.from({ length: 8 }, (_, index) => paths.asset(`coin-spin-${String(index + 1).padStart(2, '0')}`)),
  portal: Array.from({ length: 8 }, (_, index) => paths.asset(`portal-idle-${String(index + 1).padStart(2, '0')}`)),
  laptopOpen: Array.from({ length: 6 }, (_, index) => paths.asset(`laptop-open-${String(index + 1).padStart(2, '0')}`)),
  pizzaEat: Array.from({ length: 6 }, (_, index) => paths.asset(`pizza-eat-${String(index + 1).padStart(2, '0')}`)),
  spark: Array.from({ length: 6 }, (_, index) => paths.asset(`pickup-spark-${String(index + 1).padStart(2, '0')}`)),
  dust: Array.from({ length: 6 }, (_, index) => paths.asset(`jump-dust-${String(index + 1).padStart(2, '0')}`)),
  teleport: Array.from({ length: 6 }, (_, index) => paths.asset(`teleport-burst-${String(index + 1).padStart(2, '0')}`)),
}

const platforms = [
  { id: 'ground', x: 0, y: 842, width: 1672, height: 99 },
  { id: 'left-low-shelf', x: 226, y: 634, width: 300, height: 26 },
  { id: 'left-mid-shelf', x: 260, y: 390, width: 326, height: 42 },
  { id: 'center-ledge', x: 516, y: 490, width: 258, height: 42 },
  { id: 'top-shelf', x: 704, y: 170, width: 504, height: 34 },
  { id: 'right-main-shelf', x: 1088, y: 408, width: 478, height: 42 },
  { id: 'right-lower-ledge', x: 1000, y: 518, width: 218, height: 40 },
  { id: 'desk-top', x: 748, y: 736, width: 280, height: 34 },
  { id: 'portal-step', x: 1194, y: 754, width: 224, height: 36 },
]

const ladders = [
  { id: 'main-ladder', x: 602, y: 175, width: 70, height: 672 },
]

const collectibleData = [
  { id: 'coin-1', x: 322, y: 316, radius: 76 },
  { id: 'coin-2', x: 495, y: 326, radius: 76 },
  { id: 'coin-3', x: 835, y: 118, radius: 76 },
  { id: 'coin-4', x: 1010, y: 118, radius: 76 },
  { id: 'coin-5', x: 1354, y: 334, radius: 80 },
  { id: 'coin-6', x: 1158, y: 470, radius: 80 },
  { id: 'coin-7', x: 904, y: 684, radius: 78 },
  { id: 'coin-8', x: 1324, y: 696, radius: 78 },
]

const interactableData = [
  {
    id: 'laptop',
    kind: 'laptop',
    label: 'Open laptop',
    x: 880,
    y: 694,
    radius: 112,
    asset: 'laptop-closed',
    completeAsset: 'laptop-open-04',
    title: 'Topperly',
    body:
      'Education product work around study planning, practice, revision, resources, question banks, mock papers, and daily academic execution.',
  },
  {
    id: 'whiteboard',
    kind: 'whiteboard',
    label: 'Read board',
    x: 876,
    y: 294,
    radius: 126,
    asset: 'whiteboard-map',
    title: 'Project GRID',
    body:
      'Student innovation program work across challenge planning, outreach, judging flows, community problem statements, and builder momentum.',
  },
  {
    id: 'scanner',
    kind: 'scanner',
    label: 'Scan idea',
    x: 1040,
    y: 705,
    radius: 104,
    asset: 'health-scanner',
    title: 'Oroscan',
    body:
      'Health-tech prototype direction around screening tools, clinical-context workflows, and serious testing conversations.',
  },
  {
    id: 'trophy',
    kind: 'trophy',
    label: 'Claim proof',
    x: 842,
    y: 118,
    radius: 92,
    asset: 'trophy-gold',
    title: 'Aestrum',
    body:
      'Interface and product craft work: sharp digital surfaces, automation interfaces, and pages that feel intentionally built.',
  },
  {
    id: 'pizza',
    kind: 'pizza',
    label: 'Eat pizza',
    x: 452,
    y: 566,
    radius: 108,
    asset: 'pizza-slice',
    title: 'Game-dev brain',
    body:
      'Scratch-style making shows up here: sprites, loops, levels, feedback, silly interactions, and products that teach by doing.',
  },
  {
    id: 'portal',
    kind: 'portal',
    label: 'Enter portal',
    x: 1304,
    y: 660,
    radius: 132,
    asset: 'portal-idle-01',
    title: 'Portfolio route complete',
    body:
      'This is the core idea: a portfolio you can move through, where work, proof, and personality become part of the game world.',
  },
]

const state = {
  scale: 1,
  lastTime: performance.now(),
  animationTime: 0,
  player: {
    x: 180,
    y: 842,
    vx: 0,
    vy: 0,
    facing: 'right',
    grounded: false,
    climbing: false,
    coyoteUntil: 0,
    jumpQueuedUntil: 0,
    landedUntil: 0,
    actionKey: null,
    actionUntil: 0,
    previousBottom: 842,
  },
  input: {
    left: false,
    right: false,
    up: false,
    down: false,
  },
  progress: {
    coins: new Set(),
    proofs: new Set(),
    portalComplete: false,
  },
  nearest: null,
}

const els = {
  viewport: document.querySelector('#gameViewport'),
  world: document.querySelector('#world'),
  player: document.querySelector('#player'),
  playerSprite: document.querySelector('#playerSprite'),
  collectibles: document.querySelector('#collectibles'),
  interactables: document.querySelector('#interactables'),
  effects: document.querySelector('#effects'),
  interactionPrompt: document.querySelector('#interactionPrompt'),
  coinHud: document.querySelector('#coinHud'),
  proofHud: document.querySelector('#proofHud'),
  objectiveHud: document.querySelector('#objectiveHud'),
  fieldNote: document.querySelector('#fieldNote'),
  noteTitle: document.querySelector('#noteTitle'),
  noteBody: document.querySelector('#noteBody'),
  noteClose: document.querySelector('#noteClose'),
}

const collectibleEls = new Map()
const interactableEls = new Map()
const itemAnimationTimers = new Map()

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value))
}

function approach(current, target, amount) {
  if (current < target) return Math.min(current + amount, target)
  if (current > target) return Math.max(current - amount, target)
  return target
}

function distance(a, b) {
  return Math.hypot(a.x - b.x, a.y - b.y)
}

function playerBox() {
  const { player } = state
  return {
    left: player.x - PLAYER.width / 2,
    right: player.x + PLAYER.width / 2,
    top: player.y - PLAYER.height,
    bottom: player.y,
  }
}

function intersectsRect(a, b) {
  return a.left < b.x + b.width && a.right > b.x && a.top < b.y + b.height && a.bottom > b.y
}

function playerPoint() {
  return { x: state.player.x, y: state.player.y - PLAYER.height * 0.52 }
}

function resizeWorld() {
  const width = els.viewport.clientWidth
  const height = Math.round(width * (WORLD.height / WORLD.width))
  state.scale = width / WORLD.width
  els.viewport.style.height = `${height}px`
  els.world.style.transform = `scale(${state.scale})`
}

function makeImage(src, className, data = {}) {
  const img = document.createElement('img')
  img.className = className
  img.src = src
  img.alt = ''
  img.draggable = false
  Object.entries(data).forEach(([key, value]) => {
    img.dataset[key] = value
  })
  return img
}

function setupWorld() {
  collectibleData.forEach((coin) => {
    const img = makeImage(animations.coin[0], 'collectible', { id: coin.id })
    img.style.left = `${coin.x}px`
    img.style.top = `${coin.y}px`
    els.collectibles.append(img)
    collectibleEls.set(coin.id, img)
  })

  interactableData.forEach((item) => {
    const img = makeImage(paths.asset(item.asset), 'interactable', { id: item.id, kind: item.kind })
    img.style.left = `${item.x}px`
    img.style.top = `${item.y}px`
    els.interactables.append(img)
    interactableEls.set(item.id, img)
  })
}

function queueJump() {
  state.player.jumpQueuedUntil = performance.now() + PHYSICS.jumpBufferMs
}

function playPlayerAction(actionKey, duration = 850) {
  state.player.actionKey = actionKey
  state.player.actionUntil = performance.now() + duration
  state.player.vx *= 0.24
}

function playInteractableFrames(itemId, frames, finalSrc = frames.at(-1), frameMs = 72) {
  const el = interactableEls.get(itemId)
  if (!el || !frames.length) return

  if (itemAnimationTimers.has(itemId)) {
    window.clearInterval(itemAnimationTimers.get(itemId))
    itemAnimationTimers.delete(itemId)
  }

  let frame = 0
  el.src = frames[frame]
  const timer = window.setInterval(() => {
    frame += 1
    if (frame >= frames.length) {
      window.clearInterval(timer)
      itemAnimationTimers.delete(itemId)
      el.src = finalSrc
      return
    }
    el.src = frames[frame]
  }, frameMs)
  itemAnimationTimers.set(itemId, timer)
}

function canUseCoyote(now) {
  return state.player.grounded || now <= state.player.coyoteUntil
}

function tryConsumeJump(now) {
  if (now > state.player.jumpQueuedUntil || !canUseCoyote(now)) return
  state.player.vy = PHYSICS.jumpVelocity
  state.player.grounded = false
  state.player.climbing = false
  state.player.coyoteUntil = 0
  state.player.jumpQueuedUntil = 0
  spawnEffect(state.player.x, state.player.y - 14, 'dust')
}

function currentLadder() {
  const box = playerBox()
  return ladders.find((ladder) => intersectsRect(box, ladder))
}

function updatePhysics(dt, now) {
  const { player, input } = state
  const move = Number(input.right) - Number(input.left)
  const ladder = currentLadder()
  const wantsClimb = ladder && (input.up || input.down)

  player.previousBottom = player.y

  if (move !== 0) {
    player.facing = move > 0 ? 'right' : 'left'
    player.vx = approach(player.vx, move * PHYSICS.runSpeed, PHYSICS.acceleration * dt)
  } else {
    player.vx = approach(player.vx, 0, PHYSICS.friction * dt)
  }

  if (wantsClimb) {
    player.climbing = true
    player.grounded = false
    player.vy = (Number(input.down) - Number(input.up)) * PHYSICS.climbSpeed
    player.x = approach(player.x, ladder.x + ladder.width / 2, 420 * dt)
  } else {
    player.climbing = false
    player.vy += PHYSICS.gravity * dt
  }

  tryConsumeJump(now)

  player.x += player.vx * dt
  player.y += player.vy * dt
  player.x = clamp(player.x, PLAYER.width / 2 + 12, WORLD.width - PLAYER.width / 2 - 12)

  const wasGrounded = player.grounded
  player.grounded = false

  if (!player.climbing && player.vy >= 0) {
    const box = playerBox()
    for (const platform of platforms) {
      const crossedTop = player.previousBottom <= platform.y + 8 && player.y >= platform.y
      if (!crossedTop) continue
      if (box.right < platform.x + 8 || box.left > platform.x + platform.width - 8) continue
      player.y = platform.y
      player.vy = 0
      player.grounded = true
      player.coyoteUntil = now + PHYSICS.coyoteMs
      if (!wasGrounded) {
        player.landedUntil = now + 180
        spawnEffect(player.x, player.y - 10, 'dust')
      }
      break
    }
  }

  if (!player.grounded && wasGrounded) {
    player.coyoteUntil = now + PHYSICS.coyoteMs
  }

  if (player.y > WORLD.height + 180) {
    resetPlayer()
  }
}

function updateCollectibles() {
  const point = playerPoint()
  collectibleData.forEach((coin) => {
    const el = collectibleEls.get(coin.id)
    const collected = state.progress.coins.has(coin.id)
    el.classList.toggle('is-collected', collected)
    if (collected) return

    const near = distance(point, coin) < coin.radius
    el.classList.toggle('is-near', near)
    if (near) {
      state.progress.coins.add(coin.id)
      playPlayerAction('coinAction', 560)
      spawnEffect(coin.x, coin.y, 'spark')
    }
  })
}

function updateNearestInteractable() {
  const point = playerPoint()
  let nearest = null

  interactableData.forEach((item) => {
    const dist = distance(point, item)
    if (dist <= item.radius && (!nearest || dist < nearest.distance)) {
      nearest = { ...item, distance: dist }
    }
  })

  state.nearest = nearest
  interactableData.forEach((item) => {
    const el = interactableEls.get(item.id)
    const completed = item.id === 'portal' ? state.progress.portalComplete : state.progress.proofs.has(item.id)
    el.classList.toggle('is-near', nearest?.id === item.id)
    el.classList.toggle('is-complete', completed)
  })

  if (!nearest) {
    els.interactionPrompt.classList.remove('is-visible')
    return
  }

  const lockedPortal = nearest.id === 'portal' && !portalUnlocked()
  els.interactionPrompt.textContent = lockedPortal ? 'Need more proof' : `E: ${nearest.label}`
  els.interactionPrompt.style.left = `${nearest.x}px`
  els.interactionPrompt.style.top = `${nearest.y - 70}px`
  els.interactionPrompt.classList.add('is-visible')
}

function portalUnlocked() {
  return state.progress.coins.size >= 6 && state.progress.proofs.size >= 5
}

function actionForInteractable(item) {
  if (item.id === 'laptop') return 'laptopAction'
  if (item.id === 'pizza') return 'pizzaAction'
  if (item.id === 'portal') return 'portalAction'
  if (item.id === 'trophy') return 'victory'
  if (item.id === 'scanner') return 'proofAction'
  return 'talk'
}

function playInteractableAction(item) {
  if (item.id === 'laptop') {
    playInteractableFrames(item.id, animations.laptopOpen)
    return
  }

  if (item.id === 'pizza') {
    playInteractableFrames(item.id, animations.pizzaEat, animations.pizzaEat.at(-1), 86)
    return
  }

  if (item.completeAsset) {
    const el = interactableEls.get(item.id)
    if (el) el.src = paths.asset(item.completeAsset)
  }
}

function interact() {
  if (!state.nearest) return
  const item = state.nearest

  if (item.id === 'portal') {
    if (!portalUnlocked()) {
      playPlayerAction('reaction', 760)
      openNote('Portal locked', 'Collect at least 6 coins and inspect all 5 proof objects before leaving the room.')
      return
    }
    state.progress.portalComplete = true
    playPlayerAction(actionForInteractable(item), 980)
    spawnEffect(item.x, item.y, 'teleport')
    openNote(item.title, item.body)
    updateHud()
    return
  }

  state.progress.proofs.add(item.id)
  playInteractableAction(item)
  playPlayerAction(actionForInteractable(item), 940)
  spawnEffect(item.x, item.y, 'spark')
  openNote(item.title, item.body)
  updateHud()
}

function openNote(title, body) {
  els.noteTitle.textContent = title
  els.noteBody.textContent = body
  els.fieldNote.hidden = false
}

function closeNote() {
  els.fieldNote.hidden = true
}

function updateHud() {
  els.coinHud.textContent = `${state.progress.coins.size} / ${collectibleData.length}`
  els.proofHud.textContent = `${state.progress.proofs.size} / 5`

  if (state.progress.portalComplete) {
    els.objectiveHud.textContent = 'Run complete. Reset with R or keep jumping around the room.'
  } else if (portalUnlocked()) {
    els.objectiveHud.textContent = 'Portal is open. Reach it and press E to finish the sample run.'
  } else if (state.progress.proofs.size < 5) {
    els.objectiveHud.textContent = state.nearest
      ? `Inspect: ${state.nearest.label}.`
      : 'Inspect the laptop, board, scanner, trophy, and pizza slice.'
  } else {
    const remaining = Math.max(0, 6 - state.progress.coins.size)
    els.objectiveHud.textContent = `Proof found. Collect ${remaining} more coin${remaining === 1 ? '' : 's'} to open the portal.`
  }
}

function updateAnimations() {
  const tick = state.animationTime
  const now = performance.now()
  const coinFrame = Math.floor(tick * 10) % animations.coin.length
  const portalFrame = Math.floor(tick * 9) % animations.portal.length

  collectibleEls.forEach((el) => {
    if (!el.classList.contains('is-collected')) el.src = animations.coin[coinFrame]
  })

  const portalEl = interactableEls.get('portal')
  if (portalEl) portalEl.src = animations.portal[portalFrame]

  const { player } = state
  let src
  let selectedKey = 'idle'
  let selectedFrames = animations.idle
  let fps = 6
  const walking = Math.abs(player.vx) > 24 && player.grounded

  if (player.climbing) {
    selectedKey = 'climbAction'
    selectedFrames = animations.climbAction
    fps = 9
  } else if (player.actionKey && now <= player.actionUntil && animations[player.actionKey]?.length) {
    selectedKey = player.actionKey
    selectedFrames = animations[player.actionKey]
    fps = ['reaction', 'victory', 'portalAction'].includes(player.actionKey) ? 9 : 11
  } else if (!player.grounded) {
    selectedKey = player.vy < 0 ? 'jumpUp' : 'fallLand'
    selectedFrames = player.vy < 0 ? animations.jumpUp : animations.fallLand
    fps = 10
  } else if (now < player.landedUntil) {
    selectedKey = 'fallLand'
    selectedFrames = animations.fallLand.slice(4)
    fps = 12
  } else if (state.input.down) {
    selectedKey = 'crouchCrawl'
    selectedFrames = animations.crouchCrawl
    fps = walking ? 9 : 4
  } else if (walking) {
    selectedKey = Math.abs(player.vx) > PHYSICS.runSpeed * 0.78 ? 'runRight' : 'walkRight'
    selectedFrames = selectedKey === 'runRight' ? animations.runRight : animations.walkRight
    fps = selectedKey === 'runRight' ? 14 : 11
  } else if (state.progress.portalComplete) {
    selectedKey = 'victory'
    selectedFrames = animations.victory
    fps = 8
  }

  if (!selectedFrames.length) selectedFrames = animations.idle
  src = selectedFrames[Math.floor(tick * fps) % selectedFrames.length] || animations.idle[0]
  els.playerSprite.src = src
  els.player.classList.toggle('is-jumping', !player.grounded && player.vy < 0)
  els.player.classList.toggle('is-falling', !player.grounded && player.vy >= 0)

  const mirrorable = new Set([
    'walkRight',
    'runRight',
    'jumpUp',
    'fallLand',
    'crouchCrawl',
    'climbAction',
    'portalAction',
  ])
  player.mirrored = player.facing === 'left' && mirrorable.has(selectedKey)
  els.player.style.setProperty('--jump-tilt', player.facing === 'right' ? '4deg' : '-4deg')
}

function render() {
  const { player } = state
  const left = player.x - PLAYER.visualWidth / 2
  const top = player.y - PLAYER.visualHeight
  els.player.style.transform = `translate3d(${left}px, ${top}px, 0) scaleX(${player.mirrored ? -1 : 1})`
}

function spawnEffect(x, y, type) {
  const frames = type === 'teleport' ? animations.teleport : type === 'dust' ? animations.dust : animations.spark
  const img = makeImage(frames[0], 'effect')
  img.style.left = `${x}px`
  img.style.top = `${y}px`
  els.effects.append(img)

  let frame = 0
  const timer = window.setInterval(() => {
    frame += 1
    if (frame >= frames.length) {
      window.clearInterval(timer)
      img.remove()
      return
    }
    img.src = frames[frame]
  }, 55)
}

function resetPlayer() {
  state.player.x = 180
  state.player.y = 842
  state.player.vx = 0
  state.player.vy = 0
  state.player.facing = 'right'
  state.player.grounded = false
  state.player.climbing = false
  state.player.coyoteUntil = 0
  state.player.jumpQueuedUntil = 0
  state.player.landedUntil = 0
  state.player.actionKey = null
  state.player.actionUntil = 0
  state.player.mirrored = false
  closeNote()
}

function resetGame() {
  resetPlayer()
  state.progress.coins.clear()
  state.progress.proofs.clear()
  state.progress.portalComplete = false
  itemAnimationTimers.forEach((timer) => window.clearInterval(timer))
  itemAnimationTimers.clear()
  interactableData.forEach((item) => {
    const el = interactableEls.get(item.id)
    if (el) el.src = paths.asset(item.asset)
  })
  updateHud()
}

function gameLoop(now) {
  const dt = Math.min((now - state.lastTime) / 1000, 1 / 30)
  state.lastTime = now
  state.animationTime += dt

  updatePhysics(dt, now)
  updateCollectibles()
  updateNearestInteractable()
  updateHud()
  updateAnimations()
  render()

  requestAnimationFrame(gameLoop)
}

const keyMap = new Map([
  ['ArrowLeft', 'left'],
  ['KeyA', 'left'],
  ['ArrowRight', 'right'],
  ['KeyD', 'right'],
  ['ArrowUp', 'up'],
  ['KeyW', 'up'],
  ['ArrowDown', 'down'],
  ['KeyS', 'down'],
])

function handleKeyDown(event) {
  if (keyMap.has(event.code)) {
    event.preventDefault()
    state.input[keyMap.get(event.code)] = true
  }
  if (event.code === 'Space') {
    event.preventDefault()
    queueJump()
  }
  if (event.code === 'KeyW' || event.code === 'ArrowUp') {
    const ladder = currentLadder()
    if (!ladder) queueJump()
  }
  if (event.code === 'KeyE' && !event.repeat) {
    event.preventDefault()
    interact()
  }
  if (event.code === 'KeyR' && !event.repeat) {
    event.preventDefault()
    resetGame()
  }
}

function handleKeyUp(event) {
  if (keyMap.has(event.code)) {
    event.preventDefault()
    state.input[keyMap.get(event.code)] = false
  }
}

function bindTouchControls() {
  document.querySelectorAll('[data-hold]').forEach((button) => {
    const direction = button.dataset.hold
    const down = (event) => {
      event.preventDefault()
      button.classList.add('is-down')
      state.input[direction] = true
      els.viewport.focus({ preventScroll: true })
    }
    const up = (event) => {
      event.preventDefault()
      button.classList.remove('is-down')
      state.input[direction] = false
    }
    button.addEventListener('pointerdown', down)
    button.addEventListener('pointerup', up)
    button.addEventListener('pointercancel', up)
    button.addEventListener('pointerleave', up)
  })

  document.querySelectorAll('[data-press]').forEach((button) => {
    button.addEventListener('pointerdown', (event) => {
      event.preventDefault()
      button.classList.add('is-down')
      els.viewport.focus({ preventScroll: true })
      if (button.dataset.press === 'jump') queueJump()
      if (button.dataset.press === 'interact') interact()
    })
    const release = (event) => {
      event.preventDefault()
      button.classList.remove('is-down')
    }
    button.addEventListener('pointerup', release)
    button.addEventListener('pointercancel', release)
    button.addEventListener('pointerleave', release)
  })
}

function preloadImages() {
  const srcs = [
    ...Object.entries(animations)
      .filter(([key]) => !['coin', 'portal', 'spark', 'dust', 'teleport'].includes(key))
      .flatMap(([, frames]) => frames),
    ...animations.coin,
    ...animations.portal,
    ...animations.laptopOpen,
    ...animations.pizzaEat,
    ...animations.spark,
    ...animations.dust,
    ...animations.teleport,
    ...interactableData.map((item) => paths.asset(item.asset)),
  ]
  srcs.forEach((src) => {
    const img = new Image()
    img.src = src
  })
}

window.addEventListener('resize', resizeWorld)
window.addEventListener('keydown', handleKeyDown)
window.addEventListener('keyup', handleKeyUp)
els.viewport.addEventListener('pointerdown', () => els.viewport.focus({ preventScroll: true }))
els.noteClose.addEventListener('click', closeNote)

setupWorld()
bindTouchControls()
preloadImages()
resizeWorld()
updateHud()
requestAnimationFrame(gameLoop)
