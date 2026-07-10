const actions = {
  walk: { label: 'Walk', fps: 10, frameWidth: 256, frameHeight: 347, usedFallback: false },
  jump: { label: 'Jump', fps: 9, frameWidth: 263, frameHeight: 538, usedFallback: false },
  run: { label: 'Run', fps: 13, frameWidth: 256, frameHeight: 308, usedFallback: false },
  'idle-click': { label: 'Idle + click reaction', fps: 7, frameWidth: 256, frameHeight: 360, usedFallback: false },
  'sitting-secret': { label: 'Sitting secret', fps: 6, frameWidth: 256, frameHeight: 335, usedFallback: false },
  fall: { label: 'Fall', fps: 9, frameWidth: 269, frameHeight: 389, usedFallback: false },
  'climb-back': { label: 'Back-view climb', fps: 8, frameWidth: 256, frameHeight: 371, usedFallback: false },
}

Object.entries(actions).forEach(([key, action]) => {
  action.compiledSheet = `./compiled/${key}.png`
  action.frames = Array.from({ length: 10 }, (_, index) => ({
    png: `./frames/${key}/${key}-${String(index + 1).padStart(2, '0')}.png`,
  }))
})

const grid = document.querySelector('#animationGrid')
const state = new Map()

function makeCard(key, action) {
  const card = document.createElement('article')
  card.className = 'animation-card'

  const head = document.createElement('div')
  head.className = 'animation-head'

  const title = document.createElement('h2')
  title.textContent = action.label

  const meta = document.createElement('span')
  meta.className = 'meta'
  meta.textContent = `${action.frames.length} frames / ${action.fps} fps`

  const stage = document.createElement('div')
  stage.className = 'stage'

  const sprite = document.createElement('img')
  sprite.alt = ''
  sprite.draggable = false
  sprite.src = action.frames[0].png

  const stripWrap = document.createElement('div')
  stripWrap.className = 'strip-wrap'

  const strip = document.createElement('img')
  strip.alt = ''
  strip.draggable = false
  strip.src = action.compiledSheet

  const notes = document.createElement('div')
  notes.className = 'notes'
  notes.innerHTML = `
    <span>${action.frameWidth}x${action.frameHeight}</span>
    <span>${action.usedFallback ? 'fallback slots' : 'detected slots'}</span>
    <span>${key}</span>
  `

  head.append(title, meta)
  stage.append(sprite)
  stripWrap.append(strip)
  card.append(head, stage, stripWrap, notes)

  state.set(key, {
    action,
    sprite,
    frame: 0,
    nextAt: performance.now() + 1000 / action.fps,
  })

  return card
}

Object.entries(actions).forEach(([key, action]) => {
  grid.append(makeCard(key, action))
})

function tick(now) {
  state.forEach((preview) => {
    if (now < preview.nextAt) return
    preview.frame = (preview.frame + 1) % preview.action.frames.length
    preview.sprite.src = preview.action.frames[preview.frame].png
    preview.nextAt = now + 1000 / preview.action.fps
  })

  requestAnimationFrame(tick)
}

requestAnimationFrame(tick)
