import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import PortalLevelOne from './PortalLevelOne.jsx'
import TopperlyOS from './TopperlyOS.jsx'
import './PixelPortfolioGame.css'

const GridEnvironment = lazy(() => import('./GridEnvironment.jsx'))

const WORLD = { width: 1672, height: 941 }
const GROUND_Y = 786
const PLAYER = {
  width: 48,
  height: 132,
  visualWidth: 132,
  visualHeight: 206,
}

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

const TARGET_COINS = 6
const mainProofIds = ['topperly', 'grid', 'oroscan', 'aestrum']

const pad = (value) => String(value).padStart(2, '0')
const asset = (name) => `/assets/imagegen-game/pixel-avatar/game-assets/${name}.svg`
const animatedAsset = (name) => `/assets/imagegen-game/animated-svg/${name}.svg`
const userFrame = (action, index) =>
  `/assets/imagegen-game/pixel-avatar/user-animation-sheets/frames/${action}/${action}-${pad(index + 1)}.png`

const makeFrames = (action, count = 10) =>
  Array.from({ length: count }, (_, index) => userFrame(action, index))

const avatarAnimations = {
  idle: [
    userFrame('idle-click', 0),
    userFrame('idle-click', 0),
    userFrame('idle-click', 0),
    userFrame('idle-click', 1),
    userFrame('idle-click', 0),
    userFrame('idle-click', 0),
    userFrame('idle-click', 2),
    userFrame('idle-click', 0),
  ],
  walk: makeFrames('walk'),
  run: makeFrames('run'),
  jump: makeFrames('jump'),
  fall: makeFrames('fall'),
  climb: makeFrames('climb-back'),
  sit: makeFrames('sitting-secret'),
}

const fxFrames = {
  coin: Array.from({ length: 8 }, (_, index) => asset(`coin-spin-${pad(index + 1)}`)),
  portal: Array.from({ length: 8 }, (_, index) => asset(`portal-idle-${pad(index + 1)}`)),
  spark: Array.from({ length: 6 }, (_, index) => asset(`pickup-spark-${pad(index + 1)}`)),
  dust: Array.from({ length: 6 }, (_, index) => asset(`jump-dust-${pad(index + 1)}`)),
  teleport: Array.from({ length: 6 }, (_, index) => asset(`teleport-burst-${pad(index + 1)}`)),
}

const platforms = [
  { id: 'ground', x: 0, y: GROUND_Y, width: 1672, height: WORLD.height - GROUND_Y },
  { id: 'left-low-shelf', x: 226, y: 592, width: 300, height: 26 },
  { id: 'left-mid-shelf', x: 260, y: 348, width: 326, height: 42 },
  { id: 'center-ledge', x: 516, y: 448, width: 258, height: 42 },
  { id: 'top-shelf', x: 704, y: 170, width: 504, height: 34 },
  { id: 'right-main-shelf', x: 1088, y: 360, width: 478, height: 42 },
  { id: 'right-lower-ledge', x: 1000, y: 456, width: 218, height: 40 },
  { id: 'desk-top', x: 748, y: 696, width: 280, height: 34 },
  { id: 'portal-step', x: 1194, y: 742, width: 224, height: 36 },
]

const ladders = [{ id: 'main-ladder', x: 602, y: 175, width: 70, height: 672 }]

const coins = [
  { id: 'coin-1', x: 322, y: 316, radius: 76 },
  { id: 'coin-2', x: 495, y: 326, radius: 76 },
  { id: 'coin-3', x: 835, y: 118, radius: 76 },
  { id: 'coin-4', x: 1010, y: 118, radius: 76 },
  { id: 'coin-5', x: 1354, y: 334, radius: 80 },
  { id: 'coin-6', x: 1158, y: 470, radius: 80 },
  { id: 'coin-7', x: 904, y: 684, radius: 78 },
  { id: 'coin-8', x: 1324, y: 696, radius: 78 },
]

const stations = [
  {
    id: 'topperly',
    title: 'Topperly OS',
    short: 'Topperly',
    prompt: 'Open Topperly OS',
    theme: 'topperly',
    x: 878,
    y: 684,
    radius: 118,
    asset: asset('desk-laptop'),
    note:
      'Student-first learning product work around planning, practice, revision, resources, question banks, mock papers, and daily academic execution.',
    steps: [
      { id: 'cards', label: 'Sort weak-topic cards' },
      { id: 'loop', label: 'Build the practice loop' },
      { id: 'revision', label: 'Lock the revision path' },
    ],
  },
  {
    id: 'grid',
    title: 'Project GRID Board',
    short: 'GRID',
    prompt: 'Open challenge board',
    theme: 'grid',
    x: 876,
    y: 306,
    radius: 132,
    asset: asset('whiteboard-map'),
    note:
      'Student innovation program work across challenge planning, outreach, judging flows, community problem statements, and builder momentum.',
    steps: [
      { id: 'problem', label: 'Choose a real problem' },
      { id: 'teams', label: 'Route student builders' },
      { id: 'judging', label: 'Open the judging lane' },
    ],
  },
  {
    id: 'oroscan',
    title: 'Oroscan Lab',
    short: 'Oroscan',
    prompt: 'Run scanner',
    theme: 'oroscan',
    x: 1050,
    y: 690,
    radius: 112,
    asset: asset('health-scanner'),
    note:
      'Health-tech prototype direction around oral screening, clinical-context workflows, and careful public claims.',
    steps: [
      { id: 'sample', label: 'Prepare the scan' },
      { id: 'context', label: 'Check clinical context' },
      { id: 'claim', label: 'Reveal the careful claim' },
    ],
  },
  {
    id: 'aestrum',
    title: 'Aestrum Studio',
    short: 'Aestrum',
    prompt: 'Open studio',
    theme: 'aestrum',
    x: 424,
    y: 366,
    radius: 118,
    asset: animatedAsset('detail-aestrum-design-canvas'),
    note:
      'Interface and product craft work: sharp digital surfaces, automation interfaces, and pages that feel intentionally built.',
    steps: [
      { id: 'layout', label: 'Clean the product surface' },
      { id: 'automation', label: 'Wire the workflow' },
      { id: 'ship', label: 'Ship the polished page' },
    ],
  },
  {
    id: 'proof',
    title: 'Proof Shelf',
    short: 'Proof',
    prompt: 'Inspect proof shelf',
    theme: 'proof',
    x: 842,
    y: 118,
    radius: 104,
    asset: asset('trophy-gold'),
    note:
      'Recognition and proof signals belong here: bootcamp wins, runner-up results, scholarships, public program proof, and careful hospital-testing language.',
    steps: [
      { id: 'winner', label: 'IIT Delhi bootcamp signal' },
      { id: 'runner', label: 'Runner-up build signal' },
      { id: 'careful', label: 'Keep every claim defensible' },
    ],
  },
  {
    id: 'pizza',
    title: 'Secret Break',
    short: 'Secret',
    prompt: 'Take secret break',
    theme: 'pizza',
    x: 452,
    y: 780,
    radius: 112,
    asset: asset('pizza-slice'),
    note:
      'Scratch-style making, game-dev brain, silly loops, and tiny interactions are part of the personality, not just decoration.',
    steps: [
      { id: 'sit', label: 'Sit on the floor' },
      { id: 'snack', label: 'Eat the pizza slice' },
      { id: 'idea', label: 'Turn it into a mechanic' },
    ],
  },
  {
    id: 'portal',
    title: 'Story Portal',
    short: 'Portal',
    prompt: 'Enter portal',
    theme: 'portal',
    x: 1304,
    y: 660,
    radius: 136,
    asset: asset('portal-idle-01'),
    note:
      'The next version can become the full multi-room portfolio: OS puzzles, project worlds, skill rooms, interest secrets, and a final funny boss fight.',
    steps: [],
  },
]

const stationById = new Map(stations.map((station) => [station.id, station]))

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

function createGameState() {
  return {
    lastTime: 0,
    animationTime: 0,
    player: {
      x: 180,
      y: GROUND_Y,
      vx: 0,
      vy: 0,
      previousBottom: GROUND_Y,
      facing: 'right',
      grounded: false,
      climbing: false,
      coyoteUntil: 0,
      jumpQueuedUntil: 0,
      landedUntil: 0,
      actionKey: null,
      actionUntil: 0,
    },
    input: {
      left: false,
      right: false,
      up: false,
      down: false,
    },
    nearestId: null,
    progress: {
      coins: new Set(),
      completed: new Set(),
      miniSteps: Object.fromEntries(stations.map((station) => [station.id, new Set()])),
      portalComplete: false,
    },
  }
}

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

function playerBox(player) {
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

function playerPoint(player) {
  return { x: player.x, y: player.y - PLAYER.height * 0.52 }
}

function currentLadder(player) {
  const box = playerBox(player)
  return ladders.find((ladder) => intersectsRect(box, ladder))
}

function mainProofCount(progress) {
  return mainProofIds.filter((id) => progress.completed.has(id)).length
}

function portalUnlocked(progress) {
  return mainProofCount(progress) >= mainProofIds.length && progress.coins.size >= TARGET_COINS
}

function queueJump(game) {
  game.player.jumpQueuedUntil = performance.now() + PHYSICS.jumpBufferMs
}

function canUseCoyote(player, now) {
  return player.grounded || now <= player.coyoteUntil
}

function getHud(game) {
  const progress = game.progress
  const nearest = stationById.get(game.nearestId)
  const proofs = mainProofCount(progress)
  let objective = 'Move through the room. Open project objects, collect coins, then unlock the portal.'

  if (progress.portalComplete) {
    objective = 'Portal opened Level 1. Return here anytime to inspect the project hub.'
  } else if (portalUnlocked(progress)) {
    objective = 'Portal is open. Enter it to start Level 1: Chaos to System.'
  } else if (proofs < mainProofIds.length) {
    objective = nearest ? `Inspect: ${nearest.prompt}.` : 'Complete Topperly, GRID, Oroscan, and Aestrum.'
  } else {
    const remaining = Math.max(0, TARGET_COINS - progress.coins.size)
    objective = `Project proof is in. Collect ${remaining} more coin${remaining === 1 ? '' : 's'} to open the portal.`
  }

  return {
    coins: progress.coins.size,
    proofs,
    portalReady: portalUnlocked(progress),
    portalComplete: progress.portalComplete,
    nearestId: game.nearestId,
    objective,
  }
}

function sameHud(a, b) {
  return (
    a.coins === b.coins &&
    a.proofs === b.proofs &&
    a.portalReady === b.portalReady &&
    a.portalComplete === b.portalComplete &&
    a.nearestId === b.nearestId &&
    a.objective === b.objective
  )
}

function getSprite(game) {
  const { player } = game
  const now = performance.now()
  let key = 'idle'
  let fps = 2
  const sitting =
    player.grounded &&
    game.input.down &&
    Math.abs(player.vx) < 24 &&
    !currentLadder(player)

  if (player.climbing) {
    key = 'climb'
    fps = 9
  } else if (player.actionKey && now <= player.actionUntil) {
    key = player.actionKey
    fps = key === 'sit' ? 6 : key === 'idle' ? 2 : 9
  } else if (!player.grounded) {
    key = player.vy < 0 ? 'jump' : 'fall'
    fps = 10
  } else if (now < player.landedUntil) {
    key = 'fall'
    fps = 12
  } else if (sitting) {
    key = 'sit'
    fps = 6
  } else if (Math.abs(player.vx) > 34) {
    key = Math.abs(player.vx) > PHYSICS.runSpeed * 0.78 ? 'run' : 'walk'
    fps = key === 'run' ? 14 : 11
  }

  const frames = avatarAnimations[key]
  const frame = frames[Math.floor(game.animationTime * fps) % frames.length]
  return {
    frame,
    mode: key,
    mirrored: player.facing === 'left' && key !== 'climb',
  }
}

function getEffectFrame(effect, time) {
  const frames = fxFrames[effect.type] || fxFrames.spark
  const index = clamp(Math.floor((time - effect.startedAt) * 16), 0, frames.length - 1)
  return frames[index]
}

function playAction(game, actionKey, duration = 760) {
  game.player.actionKey = actionKey
  game.player.actionUntil = performance.now() + duration
  game.player.vx *= 0.25
}

function stationAction(stationId) {
  if (stationId === 'pizza') return 'sit'
  if (stationId === 'portal') return 'jump'
  return 'idle'
}

function MiniVisual({ station, doneSteps }) {
  if (station.id === 'topperly') {
    return (
      <div className="mini-visual mini-visual--topperly" aria-hidden="true">
        <div className="mini-titlebar">
          <span />
          <span />
          <span />
        </div>
        <div className="mini-os-grid">
          {station.steps.map((step) => (
            <i className={doneSteps.has(step.id) ? 'is-done' : ''} key={step.id} />
          ))}
          <b />
          <b />
        </div>
      </div>
    )
  }

  if (station.id === 'grid') {
    return (
      <div className="mini-visual mini-visual--grid" aria-hidden="true">
        <span className="node n1" />
        <span className="node n2" />
        <span className="node n3" />
        <span className="node n4" />
        <i className={doneSteps.size > 0 ? 'is-on' : ''} />
        <i className={doneSteps.size > 1 ? 'is-on' : ''} />
        <i className={doneSteps.size > 2 ? 'is-on' : ''} />
      </div>
    )
  }

  if (station.id === 'oroscan') {
    return (
      <div className="mini-visual mini-visual--oroscan" aria-hidden="true">
        <div className="scanner-bed">
          <span className={doneSteps.size > 0 ? 'is-on' : ''} />
        </div>
        <div className="scan-bars">
          <i />
          <i />
          <i />
        </div>
      </div>
    )
  }

  if (station.id === 'aestrum') {
    return (
      <div className="mini-visual mini-visual--aestrum" aria-hidden="true">
        <div className="canvas-block wide" />
        <div className="canvas-row">
          <span className={doneSteps.size > 0 ? 'is-done' : ''} />
          <span className={doneSteps.size > 1 ? 'is-done' : ''} />
          <span className={doneSteps.size > 2 ? 'is-done' : ''} />
        </div>
        <div className="canvas-line" />
      </div>
    )
  }

  if (station.id === 'proof') {
    return (
      <div className="mini-visual mini-visual--proof" aria-hidden="true">
        {station.steps.map((step) => (
          <span className={doneSteps.has(step.id) ? 'is-done' : ''} key={step.id} />
        ))}
      </div>
    )
  }

  if (station.id === 'pizza') {
    return (
      <div className="mini-visual mini-visual--pizza" aria-hidden="true">
        <img src={asset('pizza-slice')} alt="" />
        <span className={doneSteps.size > 0 ? 'is-on' : ''} />
        <span className={doneSteps.size > 1 ? 'is-on' : ''} />
      </div>
    )
  }

  return (
    <div className="mini-visual mini-visual--portal" aria-hidden="true">
      <span />
      <span />
      <span />
    </div>
  )
}

function HubGame({ onEnterLevelOne }) {
  const viewportRef = useRef(null)
  const gameRef = useRef(createGameState())
  const effectIdRef = useRef(0)
  const [scale, setScale] = useState(1)
  const [view, setView] = useState(() => ({
    x: 180,
    y: GROUND_Y,
    frame: avatarAnimations.idle[0],
    mirrored: false,
    mode: 'idle',
    time: 0,
  }))
  const [hud, setHud] = useState(() => getHud(gameRef.current))
  const [activeStationId, setActiveStationId] = useState(null)
  const [topperlyOpen, setTopperlyOpen] = useState(false)
  const [gridOpen, setGridOpen] = useState(false)
  const [progressVersion, setProgressVersion] = useState(0)
  const [effects, setEffects] = useState([])

  const progress = gameRef.current.progress
  const activeStation = activeStationId ? stationById.get(activeStationId) : null

  const refreshHud = useCallback(() => {
    const next = getHud(gameRef.current)
    setHud((current) => (sameHud(current, next) ? current : next))
  }, [])

  const spawnEffect = useCallback((x, y, type = 'spark') => {
    const id = effectIdRef.current + 1
    effectIdRef.current = id
    setEffects((current) => [
      ...current,
      { id, x, y, type, startedAt: gameRef.current.animationTime },
    ])
    window.setTimeout(() => {
      setEffects((current) => current.filter((effect) => effect.id !== id))
    }, 640)
  }, [])

  const resetGame = useCallback(() => {
    const current = gameRef.current
    current.player = createGameState().player
    current.input.left = false
    current.input.right = false
    current.input.up = false
    current.input.down = false
    current.nearestId = null
    current.progress.coins.clear()
    current.progress.completed.clear()
    Object.values(current.progress.miniSteps).forEach((steps) => steps.clear())
    current.progress.portalComplete = false
    setActiveStationId(null)
    setTopperlyOpen(false)
    setGridOpen(false)
    setEffects([])
    setProgressVersion((value) => value + 1)
    refreshHud()
  }, [refreshHud])

  const openStation = useCallback(
    (stationId) => {
      const station = stationById.get(stationId)
      if (!station) return
      const game = gameRef.current

      if (stationId === 'portal' && !portalUnlocked(game.progress)) {
        playAction(game, 'idle', 720)
      } else {
        playAction(game, stationAction(stationId), stationId === 'pizza' ? 1600 : 760)
      }

      if (stationId === 'topperly') {
        Object.keys(game.input).forEach((key) => {
          game.input[key] = false
        })
        setTopperlyOpen(true)
        setActiveStationId(null)
        refreshHud()
        return
      }

      if (stationId === 'grid') {
        Object.keys(game.input).forEach((key) => {
          game.input[key] = false
        })
        setGridOpen(true)
        setActiveStationId(null)
        refreshHud()
        return
      }

      setActiveStationId(stationId)
      refreshHud()
    },
    [refreshHud],
  )

  const interactNearest = useCallback(() => {
    const nearestId = gameRef.current.nearestId
    if (nearestId) openStation(nearestId)
  }, [openStation])

  const completeStep = useCallback(
    (stationId, stepId) => {
      const game = gameRef.current
      const station = stationById.get(stationId)
      if (!station) return

      const steps = game.progress.miniSteps[stationId]
      if (!steps.has(stepId)) {
        steps.add(stepId)
        spawnEffect(station.x, station.y, stationId === 'portal' ? 'teleport' : 'spark')
      }

      if (station.steps.length > 0 && steps.size >= station.steps.length) {
        game.progress.completed.add(stationId)
        playAction(game, stationAction(stationId), stationId === 'pizza' ? 1700 : 900)
      }

      setProgressVersion((value) => value + 1)
      refreshHud()
    },
    [refreshHud, spawnEffect],
  )

  const completeTopperlyOS = useCallback(() => {
    const game = gameRef.current
    const station = stationById.get('topperly')
    if (!station) return

    const steps = game.progress.miniSteps.topperly
    station.steps.forEach((step) => steps.add(step.id))
    if (!game.progress.completed.has('topperly')) {
      game.progress.completed.add('topperly')
      playAction(game, 'idle', 900)
      spawnEffect(station.x, station.y, 'spark')
    }

    setProgressVersion((value) => value + 1)
    refreshHud()
  }, [refreshHud, spawnEffect])

  const completeGridEnvironment = useCallback(() => {
    const game = gameRef.current
    const station = stationById.get('grid')
    if (!station) return

    const steps = game.progress.miniSteps.grid
    station.steps.forEach((step) => steps.add(step.id))
    if (!game.progress.completed.has('grid')) {
      game.progress.completed.add('grid')
      playAction(game, 'idle', 980)
      spawnEffect(station.x, station.y, 'spark')
    }

    setProgressVersion((value) => value + 1)
    refreshHud()
  }, [refreshHud, spawnEffect])

  const finishPortal = useCallback(() => {
    const game = gameRef.current
    if (!portalUnlocked(game.progress)) return
    game.progress.portalComplete = true
    game.progress.completed.add('portal')
    playAction(game, 'jump', 1180)
    spawnEffect(1304, 660, 'teleport')
    setProgressVersion((value) => value + 1)
    refreshHud()
    window.setTimeout(onEnterLevelOne, 460)
  }, [onEnterLevelOne, refreshHud, spawnEffect])

  useEffect(() => {
    const viewport = viewportRef.current
    if (!viewport) return undefined

    const updateScale = () => {
      const width = viewport.clientWidth
      setScale(width / WORLD.width)
    }

    updateScale()
    const observer = new ResizeObserver(updateScale)
    observer.observe(viewport)
    window.addEventListener('resize', updateScale)

    return () => {
      observer.disconnect()
      window.removeEventListener('resize', updateScale)
    }
  }, [])

  useEffect(() => {
    const preload = [
      ...Object.values(avatarAnimations).flat(),
      ...Object.values(fxFrames).flat(),
      ...stations.map((station) => station.asset),
      asset('pizza-slice'),
    ]

    preload.forEach((src) => {
      const image = new Image()
      image.src = src
    })
  }, [])

  useEffect(() => {
    const handleKeyDown = (event) => {
      const game = gameRef.current

      if (topperlyOpen || gridOpen) return

      if (keyMap.has(event.code)) {
        event.preventDefault()
        game.input[keyMap.get(event.code)] = true
      }

      if (event.code === 'Space') {
        event.preventDefault()
        queueJump(game)
      }

      if ((event.code === 'KeyW' || event.code === 'ArrowUp') && !currentLadder(game.player)) {
        queueJump(game)
      }

      if (event.code === 'KeyE' && !event.repeat) {
        event.preventDefault()
        interactNearest()
      }

      if (event.code === 'KeyR' && !event.repeat) {
        event.preventDefault()
        resetGame()
      }
    }

    const handleKeyUp = (event) => {
      if (!keyMap.has(event.code)) return
      event.preventDefault()
      gameRef.current.input[keyMap.get(event.code)] = false
    }

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('keyup', handleKeyUp)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('keyup', handleKeyUp)
    }
  }, [gridOpen, interactNearest, resetGame, topperlyOpen])

  useEffect(() => {
    const game = gameRef.current
    let animationId = 0

    const tryConsumeJump = (now) => {
      const { player } = game
      if (now > player.jumpQueuedUntil || !canUseCoyote(player, now)) return
      player.vy = PHYSICS.jumpVelocity
      player.grounded = false
      player.climbing = false
      player.coyoteUntil = 0
      player.jumpQueuedUntil = 0
      spawnEffect(player.x, player.y - 14, 'dust')
    }

    const updatePhysics = (dt, now) => {
      const { player, input } = game
      const move = Number(input.right) - Number(input.left)
      const ladder = currentLadder(player)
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
        const box = playerBox(player)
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
        game.player.x = 180
        game.player.y = GROUND_Y
        game.player.vx = 0
        game.player.vy = 0
      }
    }

    const updateCoins = () => {
      const point = playerPoint(game.player)
      let changed = false

      coins.forEach((coin) => {
        if (game.progress.coins.has(coin.id)) return
        if (distance(point, coin) >= coin.radius) return
        game.progress.coins.add(coin.id)
        playAction(game, 'idle', 360)
        spawnEffect(coin.x, coin.y, 'spark')
        changed = true
      })

      if (changed) {
        setProgressVersion((value) => value + 1)
        refreshHud()
      }
    }

    const updateNearest = () => {
      const point = playerPoint(game.player)
      let nearestId = null
      let nearestDistance = Infinity

      stations.forEach((station) => {
        const dist = distance(point, station)
        if (dist <= station.radius && dist < nearestDistance) {
          nearestId = station.id
          nearestDistance = dist
        }
      })

      if (nearestId !== game.nearestId) {
        game.nearestId = nearestId
        refreshHud()
      }
    }

    const loop = (now) => {
      if (!game.lastTime) game.lastTime = now
      const dt = Math.min((now - game.lastTime) / 1000, 1 / 30)
      game.lastTime = now
      game.animationTime += dt

      updatePhysics(dt, now)
      updateCoins()
      updateNearest()

      const sprite = getSprite(game)
      setView({
        x: game.player.x,
        y: game.player.y,
        frame: sprite.frame,
        mirrored: sprite.mirrored,
        mode: sprite.mode,
        time: game.animationTime,
      })

      animationId = requestAnimationFrame(loop)
    }

    animationId = requestAnimationFrame(loop)

    return () => cancelAnimationFrame(animationId)
  }, [refreshHud, spawnEffect])

  const setInput = useCallback((key, value) => {
    gameRef.current.input[key] = value
  }, [])

  const holdProps = (key) => ({
    onPointerDown: (event) => {
      event.preventDefault()
      event.currentTarget.setPointerCapture(event.pointerId)
      setInput(key, true)
    },
    onPointerUp: (event) => {
      event.preventDefault()
      setInput(key, false)
    },
    onPointerCancel: () => setInput(key, false),
    onPointerLeave: () => setInput(key, false),
  })

  const activeDoneSteps = activeStation
    ? gameRef.current.progress.miniSteps[activeStation.id]
    : new Set()

  const coinFrame = Math.floor(view.time * 10) % fxFrames.coin.length
  const portalFrame = Math.floor(view.time * 8) % fxFrames.portal.length
  const promptStation = hud.nearestId ? stationById.get(hud.nearestId) : null
  const playerStyle = {
    transform: `translate3d(${view.x - PLAYER.visualWidth / 2}px, ${
      view.y - PLAYER.visualHeight
    }px, 0) scaleX(${view.mirrored ? -1 : 1})`,
    '--jump-tilt': gameRef.current.player.facing === 'right' ? '4deg' : '-4deg',
  }

  return (
    <main className="pixel-game">
      <header className="pixel-game__bar">
        <div>
          <p className="pixel-game__eyebrow">Playable portfolio prototype</p>
          <h1>Tanishq.exe</h1>
        </div>
        <a className="pixel-game__plain-link" href="/">
          Profile
        </a>
      </header>

      <section className="pixel-game__layout" aria-label="Pixel portfolio game">
        <div className="pixel-game__stage-wrap">
          <div
            className="pixel-game__stage"
            ref={viewportRef}
            style={{ height: `${WORLD.height * scale}px` }}
            tabIndex={0}
            role="application"
            aria-label="Side-view pixel portfolio room"
          >
            <div
              className="pixel-game__world"
              style={{ transform: `scale(${scale})` }}
            >
              <img
                className="pixel-game__room"
                src="/assets/imagegen-game/pixel-avatar/concepts/background-room-platform.png"
                alt=""
                draggable="false"
              />

              {coins.map((coin) => {
                const collected = progress.coins.has(coin.id)
                return (
                  <img
                    className={`pixel-game__coin ${collected ? 'is-collected' : ''}`}
                    src={fxFrames.coin[coinFrame]}
                    alt=""
                    draggable="false"
                    key={coin.id}
                    style={{ left: `${coin.x}px`, top: `${coin.y}px` }}
                  />
                )
              })}

              {platforms.map((platform) => (
                <span
                  className="pixel-game__collision-line"
                  key={platform.id}
                  style={{
                    left: `${platform.x}px`,
                    top: `${platform.y}px`,
                    width: `${platform.width}px`,
                  }}
                />
              ))}

              {effects.map((effect) => (
                <img
                  className={`pixel-game__effect pixel-game__effect--${effect.type}`}
                  src={getEffectFrame(effect, view.time)}
                  alt=""
                  draggable="false"
                  key={effect.id}
                  style={{ left: `${effect.x}px`, top: `${effect.y}px` }}
                />
              ))}

              <div
                className={`pixel-game__player pixel-game__player--${view.mode}`}
                style={playerStyle}
              >
                <img src={view.frame} alt="" draggable="false" />
              </div>

              {promptStation ? (
                <div
                  className="pixel-game__prompt"
                  style={{
                    left: `${promptStation.x}px`,
                    top: `${promptStation.y - 78}px`,
                  }}
                >
                  {promptStation.id === 'portal' && !hud.portalReady
                    ? 'Locked'
                    : `E: ${promptStation.prompt}`}
                </div>
              ) : null}
            </div>

            {stations.map((station) => {
              const completed = progress.completed.has(station.id)
              const isPortal = station.id === 'portal'
              const unlocked = !isPortal || hud.portalReady
              const src = isPortal ? fxFrames.portal[portalFrame] : station.asset
              const stationSize = Math.max(44, 104 * scale)
              return (
                <button
                  className={[
                    'pixel-game__station',
                    `pixel-game__station--${station.theme}`,
                    completed ? 'is-complete' : '',
                    hud.nearestId === station.id ? 'is-near' : '',
                    unlocked ? 'is-unlocked' : 'is-locked',
                  ].join(' ')}
                  type="button"
                  key={station.id}
                  style={{
                    left: `${station.x * scale}px`,
                    top: `${station.y * scale}px`,
                    width: `${stationSize}px`,
                    height: `${stationSize}px`,
                    '--station-scale': scale,
                  }}
                  onPointerDown={(event) => {
                    event.preventDefault()
                    openStation(station.id)
                  }}
                  aria-label={station.prompt}
                >
                  <span className="pixel-game__station-aura" />
                  <img src={src} alt="" draggable="false" />
                  <span className="pixel-game__station-label">{station.short}</span>
                </button>
              )
            })}
          </div>
        </div>

        <aside className="pixel-game__hud" aria-label="Game status">
          <div className="pixel-game__stat-row">
            <div className="pixel-game__chip">
              <span>Coins</span>
              <strong>
                {hud.coins}/{coins.length}
              </strong>
            </div>
            <div className="pixel-game__chip">
              <span>Proof</span>
              <strong>
                {hud.proofs}/{mainProofIds.length}
              </strong>
            </div>
          </div>

          <div className="pixel-game__objective">
            <span>Objective</span>
            <p>{hud.objective}</p>
          </div>

          <div className="pixel-game__controls">
            <span>A/D or arrows move</span>
            <span>W/Space jump</span>
            <span>S/down sit</span>
            <span>E interact</span>
            <span>R reset</span>
          </div>

          {activeStation ? (
            <section className="pixel-game__drawer" key={`${activeStation.id}-${progressVersion}`}>
              <div className="pixel-game__drawer-head">
                <span>{activeStation.title}</span>
                <button type="button" onClick={() => setActiveStationId(null)}>
                  X
                </button>
              </div>

              <MiniVisual station={activeStation} doneSteps={activeDoneSteps} />

              <p>{activeStation.note}</p>

              {activeStation.id === 'portal' ? (
                <div className="pixel-game__portal-actions">
                  {hud.portalReady ? (
                    <button type="button" onClick={finishPortal}>
                      Enter Level 1
                    </button>
                  ) : (
                    <p>
                      Need {mainProofIds.length} project proofs and {TARGET_COINS} coins before
                      this opens.
                    </p>
                  )}
                </div>
              ) : (
                <div className="pixel-game__tasks">
                  {activeStation.steps.map((step) => {
                    const done = activeDoneSteps.has(step.id)
                    return (
                      <button
                        className={done ? 'is-done' : ''}
                        type="button"
                        key={step.id}
                        onClick={() => completeStep(activeStation.id, step.id)}
                      >
                        <span>{done ? 'OK' : 'GO'}</span>
                        {step.label}
                      </button>
                    )
                  })}
                </div>
              )}
            </section>
          ) : null}
        </aside>
      </section>

      <div className="pixel-game__touch" aria-label="Touch controls">
        <button type="button" {...holdProps('left')}>
          Left
        </button>
        <button type="button" {...holdProps('right')}>
          Right
        </button>
        <button
          type="button"
          onPointerDown={(event) => {
            event.preventDefault()
            queueJump(gameRef.current)
          }}
        >
          Jump
        </button>
        <button
          type="button"
          onPointerDown={(event) => {
            event.preventDefault()
            interactNearest()
          }}
        >
          Use
        </button>
        <button type="button" {...holdProps('down')}>
          Sit
        </button>
      </div>

      {topperlyOpen ? (
        <div className="pixel-game__os-layer" role="dialog" aria-modal="true">
          <TopperlyOS
            completed={progress.completed.has('topperly')}
            onClose={() => setTopperlyOpen(false)}
            onComplete={completeTopperlyOS}
          />
        </div>
      ) : null}

      {gridOpen ? (
        <div
          className="pixel-game__os-layer"
          role="dialog"
          aria-label="Project GRID portfolio experience"
          aria-modal="true"
        >
          <Suspense fallback={<div className="pixel-game__project-loading">Opening GRID backstage...</div>}>
            <GridEnvironment
              completed={progress.completed.has('grid')}
              onClose={() => setGridOpen(false)}
              onComplete={completeGridEnvironment}
            />
          </Suspense>
        </div>
      ) : null}
    </main>
  )
}

function PixelPortfolioGame() {
  const [screen, setScreen] = useState(() =>
    new URLSearchParams(window.location.search).get('level') === '1'
      ? 'level-one'
      : 'hub',
  )

  if (screen === 'level-one') {
    return <PortalLevelOne onReturnToHub={() => setScreen('hub')} />
  }

  return <HubGame onEnterLevelOne={() => setScreen('level-one')} />
}

export default PixelPortfolioGame
