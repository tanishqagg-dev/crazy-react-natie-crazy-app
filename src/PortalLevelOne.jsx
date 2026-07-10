import { useCallback, useEffect, useRef, useState } from 'react'

const VIEW = { width: 1672, height: 941 }
const SPAWN = { x: 122, y: 748 }
const PLAYER = {
  width: 48,
  height: 132,
  visualWidth: 132,
  visualHeight: 206,
}

const PHYSICS = {
  gravity: 2860,
  runSpeed: 440,
  acceleration: 5200,
  friction: 6400,
  jumpVelocity: -1085,
  climbSpeed: 430,
  coyoteMs: 110,
  jumpBufferMs: 130,
}

const NOTES_REQUIRED = 6
const COINS_REQUIRED = 10
const KEYS_REQUIRED = 2
const FALL_RESET_Y = 930

const pad = (value) => String(value).padStart(2, '0')
const avatarFrame = (action, index) =>
  `/assets/imagegen-game/pixel-avatar/user-animation-sheets/frames/${action}/${action}-${pad(index + 1)}.png`
const asset = (name) => `/assets/imagegen-game/pixel-avatar/game-assets/${name}.svg`
const strictAsset = (index) =>
  `/assets/imagegen-game/pixel-avatar/strict-generated-assets/items/asset-${String(index).padStart(3, '0')}.png`

const makeFrames = (action, count = 10) =>
  Array.from({ length: count }, (_, index) => avatarFrame(action, index))

const avatarAnimations = {
  idle: [
    avatarFrame('idle-click', 0),
    avatarFrame('idle-click', 0),
    avatarFrame('idle-click', 1),
    avatarFrame('idle-click', 0),
    avatarFrame('idle-click', 2),
    avatarFrame('idle-click', 0),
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

const basePlatforms = [
  { id: 'spawn-ledge', x: 48, y: 748, width: 252, height: 34, type: 'start' },
  { id: 'note-jump', x: 336, y: 686, width: 168, height: 30, type: 'paper' },
  { id: 'switch-ledge', x: 548, y: 628, width: 188, height: 30, type: 'switch' },
  { id: 'logic-bridge-a', x: 752, y: 586, width: 142, height: 28, type: 'bridge', requiresSwitch: 'bridge' },
  { id: 'logic-bridge-b', x: 928, y: 540, width: 142, height: 28, type: 'bridge', requiresSwitch: 'bridge' },
  { id: 'moving-slab', x: 1114, y: 492, width: 182, height: 30, type: 'moving', moveX: 126, speed: 1.06 },
  { id: 'upper-checkpoint', x: 1332, y: 420, width: 186, height: 30, type: 'safe' },
  { id: 'drop-shelf', x: 1182, y: 634, width: 166, height: 30, type: 'paper' },
  { id: 'exit-step', x: 1438, y: 666, width: 182, height: 32, type: 'finish' },
]

const coins = [
  { id: 'coin-1', x: 196, y: 696, radius: 58 },
  { id: 'coin-2', x: 404, y: 636, radius: 58 },
  { id: 'coin-3', x: 628, y: 574, radius: 58 },
  { id: 'coin-4', x: 790, y: 538, radius: 58 },
  { id: 'coin-5', x: 982, y: 492, radius: 58 },
  { id: 'coin-6', x: 1146, y: 444, radius: 58 },
  { id: 'coin-7', x: 1236, y: 586, radius: 58 },
  { id: 'coin-8', x: 1370, y: 374, radius: 58 },
  { id: 'coin-9', x: 1510, y: 614, radius: 58 },
  { id: 'coin-10', x: 1538, y: 742, radius: 58 },
  { id: 'coin-11', x: 1018, y: 702, radius: 58 },
  { id: 'coin-12', x: 462, y: 534, radius: 58 },
]

const fieldNotes = [
  {
    id: 'mess-to-map',
    x: 250,
    y: 692,
    icon: strictAsset(24),
    title: 'I start in the mess',
    text:
      'The beginning is usually ugly: rough ideas, school pressure, strange constraints, and half-working plans. I am comfortable there.',
  },
  {
    id: 'student-pressure',
    x: 432,
    y: 628,
    icon: strictAsset(58),
    title: 'Student pressure is the test',
    text:
      'A lot of my product instinct comes from being inside the problem myself: revision, planning, panic, deadlines, and daily execution.',
  },
  {
    id: 'switch-thinking',
    x: 682,
    y: 566,
    icon: strictAsset(35),
    title: 'Systems change the route',
    text:
      'When something repeats, I try to make a system for it: a path, checklist, interface, automation, or rule that makes the next move clearer.',
  },
  {
    id: 'micro-interactions',
    x: 1040,
    y: 486,
    icon: strictAsset(22),
    title: 'Tiny interactions matter',
    text:
      'I care about the little product moments: feedback, states, scoring, motion, surprise, and the stuff that makes a tool feel alive.',
  },
  {
    id: 'taste-and-ship',
    x: 1408,
    y: 364,
    icon: strictAsset(60),
    title: 'Taste has to survive shipping',
    text:
      'A pretty idea is not enough. I like when design, code, motion, and proof are organized enough to become something people can actually use.',
  },
  {
    id: 'playful-builder',
    x: 1270,
    y: 586,
    icon: strictAsset(37),
    title: 'I learn by making',
    text:
      'Games, Scratch-style experiments, weird UI toys, and prototypes are how I understand systems. Making is the fastest way I think.',
  },
]

const keys = [
  { id: 'founder-key', x: 466, y: 616, radius: 64 },
  { id: 'ship-key', x: 1378, y: 364, radius: 64 },
]

const switches = [
  {
    id: 'bridge',
    x: 638,
    y: 614,
    radius: 86,
    title: 'Pressure switch',
    hint: 'Bridge raised',
  },
]

const ladders = [
  { id: 'first-ladder', x: 420, y: 510, width: 54, height: 206, topY: 568, bottomY: 688 },
]

const checkpoints = [
  { id: 'middle', x: 632, y: 604, radius: 80, checkpoint: { x: 622, y: 628 } },
  { id: 'upper', x: 1398, y: 394, radius: 84, checkpoint: { x: 1396, y: 420 } },
]

const exitPortal = { x: 1534, y: 596, radius: 110 }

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

function playerPoint(player) {
  return { x: player.x, y: player.y - PLAYER.height * 0.5 }
}

function getPlatforms(game, time = game.animationTime, previousTime = time) {
  return basePlatforms
    .filter((platform) => {
      if (!platform.requiresSwitch) return true
      return game.progress.switches.has(platform.requiresSwitch)
    })
    .map((platform) => {
      if (!platform.moveX) return { ...platform, dx: 0 }
      const x = platform.x + Math.sin(time * platform.speed) * platform.moveX
      const previousX = platform.x + Math.sin(previousTime * platform.speed) * platform.moveX
      return { ...platform, x, dx: x - previousX }
    })
}

function activeLadder(player) {
  return ladders.find(
    (ladder) =>
      player.x >= ladder.x - 42 &&
      player.x <= ladder.x + ladder.width + 42 &&
      player.y >= ladder.topY - 34 &&
      player.y <= ladder.bottomY + 34,
  )
}

function createLevelState() {
  return {
    lastTime: 0,
    animationTime: 0,
    player: {
      x: SPAWN.x,
      y: SPAWN.y,
      vx: 0,
      vy: 0,
      previousBottom: SPAWN.y,
      facing: 'right',
      grounded: false,
      climbing: false,
      coyoteUntil: 0,
      jumpQueuedUntil: 0,
      landedUntil: 0,
    },
    input: {
      left: false,
      right: false,
      up: false,
      down: false,
    },
    progress: {
      coins: new Set(),
      notes: new Set(),
      keys: new Set(),
      switches: new Set(),
      checkpoints: new Set(['spawn']),
      complete: false,
    },
    checkpoint: { ...SPAWN },
    nearPortal: false,
    nearSwitch: null,
  }
}

function queueJump(game) {
  game.player.jumpQueuedUntil = performance.now() + PHYSICS.jumpBufferMs
}

function canUseCoyote(player, now) {
  return player.grounded || now <= player.coyoteUntil
}

function getSprite(game) {
  const { player } = game
  const now = performance.now()
  let key = 'idle'
  let fps = 2
  const sitting = player.grounded && game.input.down && Math.abs(player.vx) < 24

  if (player.climbing) {
    key = 'climb'
    fps = game.input.up || game.input.down ? 10 : 1
  } else if (!player.grounded) {
    key = player.vy < 0 ? 'jump' : 'fall'
    fps = 10
  } else if (now < player.landedUntil) {
    key = 'fall'
    fps = 12
  } else if (sitting) {
    key = 'sit'
    fps = 6
  } else if (Math.abs(player.vx) > 32) {
    key = Math.abs(player.vx) > PHYSICS.runSpeed * 0.78 ? 'run' : 'walk'
    fps = key === 'run' ? 14 : 11
  }

  const frames = avatarAnimations[key]
  const frame = frames[Math.floor(game.animationTime * fps) % frames.length]
  return {
    frame,
    mode: key,
    mirrored: key !== 'climb' && player.facing === 'left',
  }
}

function getEffectFrame(effect, time) {
  const frames = fxFrames[effect.type] || fxFrames.spark
  const index = clamp(Math.floor((time - effect.startedAt) * 16), 0, frames.length - 1)
  return frames[index]
}

function levelHud(game) {
  const noteCount = game.progress.notes.size
  const coinCount = game.progress.coins.size
  const keyCount = game.progress.keys.size
  const bridgeRaised = game.progress.switches.has('bridge')

  if (game.progress.complete) {
    return {
      objective: 'Level 1 cleared. You learned how Tanishq turns messy inputs into working systems.',
      ready: true,
    }
  }

  if (noteCount >= NOTES_REQUIRED && coinCount >= COINS_REQUIRED && keyCount >= KEYS_REQUIRED) {
    return {
      objective: game.nearPortal
        ? 'Press E at the portal to finish Level 1.'
        : 'The portal is stable. Make the final jump to the right.',
      ready: true,
    }
  }

  if (!bridgeRaised) {
    return {
      objective: game.nearSwitch
        ? 'Step on the switch to raise the bridge.'
        : 'Reach the pressure switch. It changes the route.',
      ready: false,
    }
  }

  if (keyCount < KEYS_REQUIRED) {
    return {
      objective: `Find ${KEYS_REQUIRED - keyCount} more key${KEYS_REQUIRED - keyCount === 1 ? '' : 's'} to unlock the portal mechanism.`,
      ready: false,
    }
  }

  if (noteCount < NOTES_REQUIRED) {
    return {
      objective: `Collect ${NOTES_REQUIRED - noteCount} more field note${NOTES_REQUIRED - noteCount === 1 ? '' : 's'} about how I think.`,
      ready: false,
    }
  }

  return {
    objective: `Collect ${COINS_REQUIRED - coinCount} more system coin${COINS_REQUIRED - coinCount === 1 ? '' : 's'} to stabilize the exit.`,
    ready: false,
  }
}

function PortalLevelOne({ onReturnToHub }) {
  const viewportRef = useRef(null)
  const gameRef = useRef(createLevelState())
  const effectIdRef = useRef(0)
  const [scale, setScale] = useState(1)
  const [view, setView] = useState(() => ({
    x: SPAWN.x,
    y: SPAWN.y,
    frame: avatarAnimations.idle[0],
    mirrored: false,
    mode: 'idle',
    time: 0,
  }))
  const [hudVersion, setHudVersion] = useState(0)
  const [activeNoteId, setActiveNoteId] = useState(null)
  const [effects, setEffects] = useState([])

  const game = gameRef.current
  const progress = game.progress
  const hud = levelHud(game)
  const activeNote = activeNoteId
    ? fieldNotes.find((note) => note.id === activeNoteId)
    : null

  const refreshHud = useCallback(() => {
    setHudVersion((value) => value + 1)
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
    }, 650)
  }, [])

  const finishLevel = useCallback(() => {
    const current = gameRef.current
    const ready =
      current.progress.notes.size >= NOTES_REQUIRED &&
      current.progress.coins.size >= COINS_REQUIRED &&
      current.progress.keys.size >= KEYS_REQUIRED
    if (!ready || current.progress.complete) return
    current.progress.complete = true
    spawnEffect(exitPortal.x, exitPortal.y, 'teleport')
    setActiveNoteId('taste-and-ship')
    refreshHud()
  }, [refreshHud, spawnEffect])

  const resetLevel = useCallback(() => {
    gameRef.current = createLevelState()
    setEffects([])
    setActiveNoteId(null)
    refreshHud()
  }, [refreshHud])

  useEffect(() => {
    const viewport = viewportRef.current
    if (!viewport) return undefined

    const updateScale = () => {
      setScale(viewport.clientWidth / VIEW.width)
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
      '/assets/imagegen-game/pixel-avatar/levels/level-01-bottomless-parkour-bg.png',
      asset('gold-key'),
      asset('gem-green'),
      asset('ladder'),
      asset('wood-door'),
      ...Object.values(avatarAnimations).flat(),
      ...Object.values(fxFrames).flat(),
      ...fieldNotes.map((note) => note.icon),
    ]

    preload.forEach((src) => {
      const image = new Image()
      image.src = src
    })
  }, [])

  useEffect(() => {
    const handleKeyDown = (event) => {
      const current = gameRef.current

      if (keyMap.has(event.code)) {
        event.preventDefault()
        current.input[keyMap.get(event.code)] = true
      }

      const wantsUpJump = event.code === 'KeyW' || event.code === 'ArrowUp'
      const canTreatUpAsJump = wantsUpJump && !activeLadder(current.player)
      if (event.code === 'Space' || canTreatUpAsJump) {
        event.preventDefault()
        queueJump(current)
      }

      if (event.code === 'KeyE' && !event.repeat) {
        event.preventDefault()
        if (current.nearPortal) finishLevel()
      }

      if (event.code === 'KeyR' && !event.repeat) {
        event.preventDefault()
        resetLevel()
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
  }, [finishLevel, resetLevel])

  useEffect(() => {
    const current = gameRef.current
    let animationId = 0

    const tryConsumeJump = (now) => {
      const { player } = current
      if (now > player.jumpQueuedUntil || !canUseCoyote(player, now)) return
      if (player.climbing) {
        player.climbing = false
      }
      player.vy = PHYSICS.jumpVelocity
      player.grounded = false
      player.coyoteUntil = 0
      player.jumpQueuedUntil = 0
      spawnEffect(player.x, player.y - 10, 'dust')
    }

    const resetToCheckpoint = () => {
      const { player } = current
      spawnEffect(player.x, Math.min(player.y - 70, VIEW.height - 36), 'dust')
      player.x = current.checkpoint.x
      player.y = current.checkpoint.y
      player.vx = 0
      player.vy = 0
      player.previousBottom = player.y
      player.climbing = false
      player.grounded = false
      player.coyoteUntil = 0
      player.jumpQueuedUntil = 0
    }

    const updatePhysics = (dt, now) => {
      const { player, input } = current
      const move = Number(input.right) - Number(input.left)
      player.previousBottom = player.y
      const previousTime = current.animationTime - dt

      const ladder = activeLadder(player)
      if (!player.climbing && ladder && (input.up || input.down)) {
        player.climbing = true
        player.grounded = false
        player.vx = 0
        player.vy = 0
        player.x = ladder.x + ladder.width / 2
      }

      if (player.climbing) {
        const currentLadder = activeLadder(player)
        if (!currentLadder) {
          player.climbing = false
        } else {
          const vertical = Number(input.down) - Number(input.up)
          player.x = currentLadder.x + currentLadder.width / 2
          player.vx = move * PHYSICS.runSpeed * 0.2
          player.y += vertical * PHYSICS.climbSpeed * dt
          player.y = clamp(player.y, currentLadder.topY, currentLadder.bottomY)

          if (now <= player.jumpQueuedUntil) {
            player.climbing = false
            player.vy = PHYSICS.jumpVelocity * 0.82
            player.jumpQueuedUntil = 0
            spawnEffect(player.x, player.y - 12, 'dust')
          }

          return
        }
      }

      if (move !== 0) {
        player.facing = move > 0 ? 'right' : 'left'
        player.vx = approach(player.vx, move * PHYSICS.runSpeed, PHYSICS.acceleration * dt)
      } else {
        player.vx = approach(player.vx, 0, PHYSICS.friction * dt)
      }

      player.vy += PHYSICS.gravity * dt
      tryConsumeJump(now)

      player.x += player.vx * dt
      player.y += player.vy * dt
      player.x = clamp(player.x, PLAYER.width / 2 + 10, VIEW.width - PLAYER.width / 2 - 10)

      const wasGrounded = player.grounded
      player.grounded = false

      if (player.vy >= 0) {
        const box = playerBox(player)
        for (const platform of getPlatforms(current, current.animationTime, previousTime)) {
          const crossedTop = player.previousBottom <= platform.y + 8 && player.y >= platform.y
          if (!crossedTop) continue
          if (box.right < platform.x + 8 || box.left > platform.x + platform.width - 8) continue
          player.y = platform.y
          player.vy = 0
          player.grounded = true
          player.x = clamp(
            player.x + (platform.dx || 0),
            PLAYER.width / 2 + 10,
            VIEW.width - PLAYER.width / 2 - 10,
          )
          player.coyoteUntil = now + PHYSICS.coyoteMs
          if (!wasGrounded) {
            player.landedUntil = now + 170
            spawnEffect(player.x, player.y - 8, 'dust')
          }
          break
        }
      }

      const bridgeSwitch = switches[0]
      const onSwitch =
        player.grounded &&
        Math.abs(player.x - bridgeSwitch.x) <= 58 &&
        Math.abs(player.y - bridgeSwitch.y) <= 36
      if (onSwitch && !current.progress.switches.has(bridgeSwitch.id)) {
        current.progress.switches.add(bridgeSwitch.id)
        spawnEffect(bridgeSwitch.x, bridgeSwitch.y - 30, 'spark')
        refreshHud()
      }

      if (!player.grounded && wasGrounded) {
        player.coyoteUntil = now + PHYSICS.coyoteMs
      }

      if (player.y > FALL_RESET_Y) {
        resetToCheckpoint()
      }
    }

    const updateCollectibles = () => {
      const point = playerPoint(current.player)
      let changed = false

      coins.forEach((coin) => {
        if (current.progress.coins.has(coin.id)) return
        if (distance(point, coin) >= coin.radius) return
        current.progress.coins.add(coin.id)
        spawnEffect(coin.x, coin.y, 'spark')
        changed = true
      })

      keys.forEach((key) => {
        if (current.progress.keys.has(key.id)) return
        if (distance(point, key) >= key.radius) return
        current.progress.keys.add(key.id)
        spawnEffect(key.x, key.y, 'spark')
        changed = true
      })

      fieldNotes.forEach((note) => {
        if (current.progress.notes.has(note.id)) return
        if (distance(point, note) >= 70) return
        current.progress.notes.add(note.id)
        setActiveNoteId(note.id)
        spawnEffect(note.x, note.y, 'spark')
        changed = true
      })

      checkpoints.forEach((checkpoint) => {
        if (current.progress.checkpoints.has(checkpoint.id)) return
        if (distance(point, checkpoint) >= checkpoint.radius) return
        current.progress.checkpoints.add(checkpoint.id)
        current.checkpoint = { ...checkpoint.checkpoint }
        spawnEffect(checkpoint.x, checkpoint.y, 'spark')
        changed = true
      })

      const nearSwitch =
        !current.progress.switches.has('bridge') &&
        distance(point, switches[0]) <= switches[0].radius
          ? switches[0].id
          : null
      if (current.nearSwitch !== nearSwitch) {
        current.nearSwitch = nearSwitch
        changed = true
      }

      const nearPortal = distance(point, exitPortal) <= exitPortal.radius
      if (current.nearPortal !== nearPortal) {
        current.nearPortal = nearPortal
        changed = true
      }

      if (changed) refreshHud()
    }

    const loop = (now) => {
      if (!current.lastTime) current.lastTime = now
      const dt = Math.min((now - current.lastTime) / 1000, 1 / 30)
      current.lastTime = now
      current.animationTime += dt

      updatePhysics(dt, now)
      updateCollectibles()

      const sprite = getSprite(current)
      setView({
        x: current.player.x,
        y: current.player.y,
        frame: sprite.frame,
        mirrored: sprite.mirrored,
        mode: sprite.mode,
        time: current.animationTime,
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

  const playerStyle = {
    transform: `translate3d(${view.x - PLAYER.visualWidth / 2}px, ${
      view.y - PLAYER.visualHeight
    }px, 0) scaleX(${view.mirrored ? -1 : 1})`,
    '--jump-tilt': gameRef.current.player.facing === 'right' ? '4deg' : '-4deg',
  }
  const coinFrame = Math.floor(view.time * 10) % fxFrames.coin.length
  const portalFrame = Math.floor(view.time * 8) % fxFrames.portal.length
  const renderedPlatforms = getPlatforms(game, view.time)
  const readyForExit =
    progress.notes.size >= NOTES_REQUIRED &&
    progress.coins.size >= COINS_REQUIRED &&
    progress.keys.size >= KEYS_REQUIRED

  return (
    <main className="pixel-game pixel-level">
      <header className="pixel-game__bar">
        <div>
          <p className="pixel-game__eyebrow">Portal parkour / Level 1</p>
          <h1>Chaos to System</h1>
        </div>
        <button className="pixel-game__plain-link" type="button" onClick={onReturnToHub}>
          Hub
        </button>
      </header>

      <section className="pixel-game__layout pixel-level__layout" aria-label="Chaos to System level">
        <div className="pixel-game__stage-wrap">
          <div
            className="pixel-game__stage pixel-level__stage"
            ref={viewportRef}
            style={{ height: `${VIEW.height * scale}px` }}
            tabIndex={0}
            role="application"
            aria-label="Level 1 side-view parkour"
          >
            <div
              className="pixel-game__world pixel-level__world"
              style={{ transform: `scale(${scale})` }}
            >
              <img
                className="pixel-game__room pixel-level__background"
                src="/assets/imagegen-game/pixel-avatar/levels/level-01-bottomless-parkour-bg.png"
                alt=""
                draggable="false"
              />

              <div className="pixel-level__abyss" aria-hidden="true" />

              {ladders.map((ladder) => (
                <img
                  className="pixel-level__ladder"
                  src={asset('ladder')}
                  alt=""
                  draggable="false"
                  key={ladder.id}
                  style={{
                    left: `${ladder.x}px`,
                    top: `${ladder.y}px`,
                    width: `${ladder.width}px`,
                    height: `${ladder.height}px`,
                  }}
                />
              ))}

              {renderedPlatforms.map((platform) => (
                <span
                  className={`pixel-level__platform pixel-level__platform--${platform.type}`}
                  key={platform.id}
                  style={{
                    left: `${platform.x}px`,
                    top: `${platform.y}px`,
                    width: `${platform.width}px`,
                    height: `${platform.height}px`,
                  }}
                />
              ))}

              {switches.map((switchPad) => {
                const active = progress.switches.has(switchPad.id)
                return (
                  <button
                    className={`pixel-level__switch ${active ? 'is-active' : ''}`}
                    key={switchPad.id}
                    type="button"
                    aria-label={active ? switchPad.hint : switchPad.title}
                    style={{ left: `${switchPad.x}px`, top: `${switchPad.y}px` }}
                    onPointerDown={(event) => {
                      event.preventDefault()
                      if (active) return
                      gameRef.current.progress.switches.add(switchPad.id)
                      spawnEffect(switchPad.x, switchPad.y - 30, 'spark')
                      refreshHud()
                    }}
                  >
                    <span />
                  </button>
                )
              })}

              {coins.map((coin) => {
                const collected = progress.coins.has(coin.id)
                return (
                  <img
                    className={`pixel-game__coin pixel-level__coin ${collected ? 'is-collected' : ''}`}
                    src={fxFrames.coin[coinFrame]}
                    alt=""
                    draggable="false"
                    key={coin.id}
                    style={{ left: `${coin.x}px`, top: `${coin.y}px` }}
                  />
                )
              })}

              {keys.map((key) => {
                const collected = progress.keys.has(key.id)
                return (
                  <img
                    className={`pixel-level__key ${collected ? 'is-collected' : ''}`}
                    src={asset('gold-key')}
                    alt=""
                    draggable="false"
                    key={key.id}
                    style={{ left: `${key.x}px`, top: `${key.y}px` }}
                  />
                )
              })}

              {checkpoints.map((checkpoint) => {
                const active = progress.checkpoints.has(checkpoint.id)
                return (
                  <span
                    className={`pixel-level__checkpoint ${active ? 'is-active' : ''}`}
                    key={checkpoint.id}
                    style={{ left: `${checkpoint.x}px`, top: `${checkpoint.y}px` }}
                  />
                )
              })}

              {fieldNotes.map((note) => {
                const collected = progress.notes.has(note.id)
                return (
                  <img
                    className={`pixel-level__note ${collected ? 'is-collected' : ''}`}
                    src={note.icon}
                    alt=""
                    draggable="false"
                    key={note.id}
                    style={{ left: `${note.x}px`, top: `${note.y}px` }}
                  />
                )
              })}

              <img
                className={`pixel-level__door ${readyForExit ? 'is-open' : ''}`}
                src={asset('wood-door')}
                alt=""
                draggable="false"
                style={{ left: `${exitPortal.x + 38}px`, top: `${exitPortal.y - 4}px` }}
              />

              <button
                className={[
                  'pixel-level__portal',
                  readyForExit ? 'is-ready' : 'is-locked',
                  game.nearPortal ? 'is-near' : '',
                ].join(' ')}
                type="button"
                style={{ left: `${exitPortal.x}px`, top: `${exitPortal.y}px` }}
                onPointerDown={(event) => {
                  event.preventDefault()
                  finishLevel()
                }}
                aria-label="Finish Level 1"
              >
                <img src={fxFrames.portal[portalFrame]} alt="" draggable="false" />
              </button>

              {game.nearPortal ? (
                <div
                  className="pixel-game__prompt pixel-level__prompt"
                  style={{ left: `${exitPortal.x}px`, top: `${exitPortal.y - 92}px` }}
                >
                  {readyForExit ? 'E: enter portal' : 'Locked: keys + proof'}
                </div>
              ) : null}

              {game.nearSwitch ? (
                <div
                  className="pixel-game__prompt pixel-level__prompt"
                  style={{ left: `${switches[0].x}px`, top: `${switches[0].y - 52}px` }}
                >
                  Step here
                </div>
              ) : null}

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
            </div>

            {progress.complete ? (
              <div className="pixel-level__clear-card">
                <span>Level clear</span>
                <strong>System Builder</strong>
                <p>
                  You learned that I turn scattered ideas, school chaos, product
                  pressure, and tiny details into systems that can actually ship.
                </p>
                <button type="button" onClick={resetLevel}>
                  Replay
                </button>
              </div>
            ) : null}
          </div>
        </div>

        <aside className="pixel-game__hud pixel-level__hud" aria-label="Level 1 status">
          <div className="pixel-game__stat-row">
            <div className="pixel-game__chip">
              <span>Notes</span>
              <strong>
                {progress.notes.size}/{NOTES_REQUIRED}
              </strong>
            </div>
            <div className="pixel-game__chip">
              <span>Coins</span>
              <strong>
                {progress.coins.size}/{COINS_REQUIRED}
              </strong>
            </div>
            <div className="pixel-game__chip">
              <span>Keys</span>
              <strong>
                {progress.keys.size}/{KEYS_REQUIRED}
              </strong>
            </div>
          </div>

          <div className="pixel-game__objective" key={hudVersion}>
            <span>Objective</span>
            <p>{hud.objective}</p>
          </div>

          {activeNote ? (
            <section className="pixel-game__drawer pixel-level__note-card">
              <div className="pixel-game__drawer-head">
                <span>{activeNote.title}</span>
                <button type="button" onClick={() => setActiveNoteId(null)}>
                  X
                </button>
              </div>
              <img src={activeNote.icon} alt="" draggable="false" />
              <p>{activeNote.text}</p>
            </section>
          ) : (
            <section className="pixel-game__drawer pixel-level__note-card">
              <div className="pixel-game__drawer-head">
                <span>What this level teaches</span>
              </div>
              <p>
                This is the first post-portal stage: a bottomless parkour chamber
                about how I turn messy inputs into usable systems while moving.
              </p>
              {progress.notes.size > 0 ? (
                <ul className="pixel-level__unlocked-notes">
                  {fieldNotes.map((note) =>
                    progress.notes.has(note.id) ? <li key={note.id}>{note.title}</li> : null,
                  )}
                </ul>
              ) : null}
            </section>
          )}

          <div className="pixel-game__controls">
            <span>A/D or arrows move</span>
            <span>Space jump</span>
            <span>W/up climb or jump</span>
            <span>S/down sit</span>
            <span>E finish at portal</span>
            <span>R reset level</span>
          </div>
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
            finishLevel()
          }}
        >
          Use
        </button>
        <button type="button" {...holdProps('down')}>
          Sit
        </button>
      </div>
    </main>
  )
}

export default PortalLevelOne
