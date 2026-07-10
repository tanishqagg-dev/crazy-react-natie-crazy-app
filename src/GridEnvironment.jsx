import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import GridSignalCore from './GridSignalCore.jsx'
import './GridEnvironment.css'

const WORLD = { width: 1672, height: 941 }
const gridAsset = (name) => `/assets/imagegen-game/animated-svg/${name}.svg`

const scenes = [
  {
    id: 'power',
    index: '01',
    kicker: 'WHAT GRID IS',
    action: 'Power the room',
    shortAction: 'Power',
    title: 'A student initiative built to move ideas forward',
    body:
      'Project GRID creates programs where students identify problems, build prototypes, pitch live, and keep developing strong ideas.',
    role: 'Co-founder / CTO: I worked on the technical systems and program structure that connected those stages.',
    icon: 'skill-idea-lightbulb',
    hotspot: { x: 1552, y: 792 },
    camera: { x: 1510, y: 700 },
    sources: [
      { label: 'Project GRID LinkedIn', href: 'https://www.linkedin.com/company/project-grid-global' },
    ],
  },
  {
    id: 'problem',
    index: '02',
    kicker: 'PROGRAM STEP 1',
    action: 'Pin the challenge',
    shortAction: 'Problem',
    title: 'The work began with a problem, not a pitch deck',
    body:
      'In Aurora, teams first had to explain who faced the problem, why it mattered, and what made their approach different.',
    role: 'I helped shape challenge briefs and the submission workflow that moved students from problem definition into building.',
    icon: 'skill-learning-path-map',
    hotspot: { x: 360, y: 675 },
    camera: { x: 360, y: 570 },
    sources: [
      { label: 'Aurora rules', href: 'https://aurora-global-hackathon-grid.devpost.com/' },
    ],
  },
  {
    id: 'route',
    index: '03',
    kicker: 'PROGRAM STEP 2',
    action: 'Route the builders',
    shortAction: 'Route',
    title: 'Ideas moved through a real pipeline',
    body:
      '200 ideas advanced into prototyping. From there, 20 finalists reached live pitches and Project GRID incubation.',
    role: 'I helped design the operating path between idea review, prototype building, finalist selection, and follow-on support.',
    icon: 'skill-community-people',
    hotspot: { x: 790, y: 642 },
    camera: { x: 790, y: 560 },
    sources: [
      { label: 'Aurora process', href: 'https://aurora-global-hackathon-grid.devpost.com/' },
      { label: 'Aurora site', href: 'https://aurora.projectgrid.org/' },
    ],
  },
  {
    id: 'judge',
    index: '04',
    kicker: 'PROGRAM STEP 3',
    action: 'Open judging',
    shortAction: 'Judge',
    title: 'Teams were judged on execution',
    body:
      'Evaluation covered business merit, originality, prototype quality, and presentation, so a polished idea alone was not enough.',
    role: 'I worked on technical planning, partner-facing systems, and the evaluation flow.',
    icon: 'skill-judging-clipboard',
    hotspot: { x: 1292, y: 470 },
    camera: { x: 1300, y: 420 },
    sources: [
      { label: 'Judging criteria', href: 'https://aurora-global-hackathon-grid.devpost.com/' },
    ],
  },
  {
    id: 'stage',
    index: '05',
    kicker: 'PROGRAM STEP 4',
    action: 'Raise the stage',
    shortAction: 'Launch',
    title: 'The program reached a global student audience',
    body:
      'Aurora drew students from 30+ countries and hundreds of ideas. Apple and Featherless AI were listed as official partners.',
    role: 'I helped connect the systems behind submissions, prototyping, judging, partners, and the final public stage.',
    icon: 'detail-project-grid-stage',
    hotspot: { x: 903, y: 352 },
    camera: { x: 910, y: 360 },
    sources: [
      { label: 'Public recap', href: 'https://www.linkedin.com/company/project-grid-global' },
      { label: 'Partners', href: 'https://aurora.projectgrid.org/' },
    ],
  },
]

const introNote = {
  index: '00',
  kicker: 'START HERE',
  title: 'Project GRID turned student ideas into real builds',
  body:
    'Project GRID is a student-led education initiative. This room shows the operating path behind Aurora, its global student hackathon.',
  roleLabel: 'HOW TO EXPLORE',
  role: 'Power the room, define the problem, route builders, open judging, then launch the stage. Every step reveals a public fact and my contribution.',
  sources: [],
}

const programStamps = [
  ['Aurora', 'Global multi-stage student hackathon'],
  ['Metamorphosis', 'Organizing and outreach work'],
  ['Project Learn', 'Community learning program'],
  ['GRID Community', 'Student-builder network'],
]

const clamp = (value, min, max) => Math.max(min, Math.min(max, value))

function GridEnvironment({ completed = false, onClose, onComplete }) {
  const viewportRef = useRef(null)
  const timerRefs = useRef([])
  const reportedRef = useRef(false)
  const [done, setDone] = useState(() => new Set())
  const [selectedId, setSelectedId] = useState('intro')
  const [busyId, setBusyId] = useState(null)
  const [noteOpen, setNoteOpen] = useState(true)
  const [autoRunning, setAutoRunning] = useState(false)
  const [hint, setHint] = useState('Start at the power console on the right.')
  const [worldTransform, setWorldTransform] = useState({ scale: 1, x: 0, y: 0 })

  const doneCount = done.size
  const complete = doneCount >= scenes.length
  const nextScene = scenes[Math.min(doneCount, scenes.length - 1)]
  const selectedScene = scenes.find((scene) => scene.id === selectedId) || introNote
  const cameraScene = complete ? scenes[scenes.length - 1] : nextScene

  const clearTimers = useCallback(() => {
    timerRefs.current.forEach((timer) => window.clearTimeout(timer))
    timerRefs.current = []
  }, [])

  const finishSequence = useCallback(() => {
    if (!reportedRef.current) {
      reportedRef.current = true
      onComplete?.()
    }
  }, [onComplete])

  const activateScene = useCallback(
    (id, fromAuto = false) => {
      const index = scenes.findIndex((scene) => scene.id === id)
      if (index < 0) return

      if (done.has(id)) {
        setSelectedId(id)
        setNoteOpen(true)
        return
      }

      if (index !== done.size) {
        setHint(`First: ${scenes[done.size]?.action || 'finish the sequence'}.`)
        return
      }

      setBusyId(id)
      setSelectedId(id)
      setNoteOpen(true)
      setHint(index === scenes.length - 1 ? 'The full program path is now visible.' : `Next: ${scenes[index + 1].action}.`)
      setDone((current) => {
        const next = new Set(current)
        next.add(id)
        return next
      })

      const settleTimer = window.setTimeout(() => setBusyId(null), fromAuto ? 560 : 760)
      timerRefs.current.push(settleTimer)

      if (index === scenes.length - 1) {
        const completeTimer = window.setTimeout(finishSequence, 620)
        timerRefs.current.push(completeTimer)
      }
    },
    [done, finishSequence],
  )

  const runFullSequence = () => {
    clearTimers()
    setDone(new Set())
    setSelectedId('intro')
    setAutoRunning(true)
    setHint('Running the backstage sequence.')

    scenes.forEach((scene, index) => {
      const timer = window.setTimeout(() => {
        setBusyId(scene.id)
        setSelectedId(scene.id)
        setDone((current) => new Set([...current, scene.id]))
        if (index === scenes.length - 1) {
          setAutoRunning(false)
          setHint('The stage is live.')
          finishSequence()
        }
      }, 520 + index * 820)
      timerRefs.current.push(timer)
    })

    const settleTimer = window.setTimeout(() => setBusyId(null), 520 + scenes.length * 820)
    timerRefs.current.push(settleTimer)
  }

  useEffect(() => {
    const viewport = viewportRef.current
    if (!viewport) return undefined

    const updateCamera = () => {
      const width = viewport.clientWidth
      const height = viewport.clientHeight
      const scale = Math.max(width / WORLD.width, height / WORLD.height)
      const target = cameraScene.camera
      const worldWidth = WORLD.width * scale
      const worldHeight = WORLD.height * scale
      const x = clamp(width / 2 - target.x * scale, width - worldWidth, 0)
      const y = clamp(height * 0.42 - target.y * scale, height - worldHeight, 0)
      setWorldTransform({ scale, x, y })
    }

    updateCamera()
    const observer = new ResizeObserver(updateCamera)
    observer.observe(viewport)
    window.addEventListener('resize', updateCamera)

    return () => {
      observer.disconnect()
      window.removeEventListener('resize', updateCamera)
    }
  }, [cameraScene])

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose?.()
      if (event.key === 'Enter' && !complete && !autoRunning) activateScene(nextScene.id)
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [activateScene, autoRunning, complete, nextScene, onClose])

  useEffect(() => clearTimers, [clearTimers])

  const rootClass = useMemo(
    () => [
      'grid-env',
      done.has('power') ? 'is-powered' : '',
      done.has('problem') ? 'has-problem' : '',
      done.has('route') ? 'has-route' : '',
      done.has('judge') ? 'has-judging' : '',
      complete ? 'is-complete' : '',
      busyId ? `is-animating-${busyId}` : '',
    ].join(' '),
    [busyId, complete, done],
  )

  return (
    <section className={rootClass} aria-label="Project GRID backstage environment">
      <header className="grid-env__topbar">
        <button className="grid-env__back" type="button" onClick={onClose} aria-keyshortcuts="Escape">
          <img src="/assets/topperly-os/sprites/power-exit.png" alt="" />
          Back to game
        </button>
        <div className="grid-env__identity">
          <strong>PROJECT GRID</strong>
          <span>HOW THE PROGRAM WORKED</span>
        </div>
        <div className="grid-env__top-actions">
          <span>
            {complete
              ? 'STAGE LIVE'
              : completed && doneCount === 0
                ? 'REPLAY READY'
                : `${doneCount}/${scenes.length} SYSTEMS`}
          </span>
          <button type="button" onClick={runFullSequence} disabled={autoRunning}>
            {autoRunning ? 'Running...' : complete ? 'Replay sequence' : 'Auto tour'}
          </button>
        </div>
      </header>

      <div className="grid-env__viewport" ref={viewportRef}>
        <div
          className="grid-env__world"
          style={{
            transform: `translate3d(${worldTransform.x}px, ${worldTransform.y}px, 0) scale(${worldTransform.scale})`,
          }}
        >
          <img
            className="grid-env__background"
            src="/assets/grid-environment/grid-backstage-base.png"
            alt="Pixel-art Project GRID planning room with a challenge wall, stage, judging desk, and program table"
            draggable="false"
          />

          <svg className="grid-env__routes" viewBox="0 0 1672 941" aria-hidden="true">
            <path className="grid-env__route-base" d="M 360 675 C 465 612 545 548 640 580" />
            <path className="grid-env__route-base" d="M 640 580 C 735 624 810 665 925 610" />
            <path className="grid-env__route-base" d="M 925 610 C 1080 565 1160 500 1292 470" />
            <path className="grid-env__route-base" d="M 1292 470 C 1180 405 1080 370 903 352" />
            <path className={`grid-env__route grid-env__route--problem ${done.has('problem') ? 'is-on' : ''}`} d="M 360 675 C 465 612 545 548 640 580" pathLength="1" />
            <path className={`grid-env__route grid-env__route--builders ${done.has('route') ? 'is-on' : ''}`} d="M 640 580 C 735 624 810 665 925 610" pathLength="1" />
            <path className={`grid-env__route grid-env__route--judging ${done.has('judge') ? 'is-on' : ''}`} d="M 925 610 C 1080 565 1160 500 1292 470" pathLength="1" />
            <path className={`grid-env__route grid-env__route--stage ${complete ? 'is-on' : ''}`} d="M 1292 470 C 1180 405 1080 370 903 352" pathLength="1" />
          </svg>

          <div className="grid-env__stage-shutter" aria-hidden="true">
            <i />
            <i />
          </div>

          <div className="grid-env__world-signals" aria-hidden="true">
            {Array.from({ length: 8 }, (_, index) => <i key={index} style={{ '--signal-index': index }} />)}
          </div>

          {scenes.map((scene, index) => {
            const isDone = done.has(scene.id)
            const isActive = !complete && index === done.size
            const isLocked = !isDone && !isActive
            return (
              <button
                className={[
                  'grid-env__hotspot',
                  `grid-env__hotspot--${scene.id}`,
                  isDone ? 'is-done' : '',
                  isActive ? 'is-active' : '',
                  isLocked ? 'is-locked' : '',
                  busyId === scene.id ? 'is-busy' : '',
                ].join(' ')}
                type="button"
                key={scene.id}
                style={{ left: `${scene.hotspot.x}px`, top: `${scene.hotspot.y}px` }}
                onClick={() => activateScene(scene.id)}
                aria-label={`${scene.action}${isDone ? ', completed' : isLocked ? ', locked' : ''}`}
              >
                <span className="grid-env__hotspot-ring" aria-hidden="true" />
                <img src={gridAsset(scene.icon)} alt="" />
                <strong>{isDone ? 'OPEN' : scene.shortAction}</strong>
                <i aria-hidden="true">{isDone ? 'OK' : scene.index}</i>
              </button>
            )
          })}

          <div className="grid-env__power-wave" aria-hidden="true" />
          <div className="grid-env__stage-flash" aria-hidden="true" />
        </div>

        <GridSignalCore
          active={done.has('power')}
          finale={complete}
          energy={doneCount / scenes.length}
        />

        <div className="grid-env__core-caption" aria-live="polite">
          <span>PROGRAM PATH</span>
          <strong>{doneCount} OF {scenes.length} CONNECTED</strong>
        </div>

        <div className="grid-env__hint" role="status" aria-live="polite">
          <span>{complete ? 'COMPLETE' : 'NEXT'}</span>
          {hint}
        </div>

        <aside className={`grid-env__note ${noteOpen ? 'is-open' : ''}`} aria-live="polite">
          <button
            className="grid-env__note-toggle"
            type="button"
            onClick={() => setNoteOpen((current) => !current)}
            aria-expanded={noteOpen}
          >
            <span>STEP {selectedScene.index || '00'} / {selectedScene.kicker || 'PROJECT GUIDE'}</span>
            <strong>{noteOpen ? 'Hide' : 'Read'}</strong>
          </button>
          <div className="grid-env__note-body">
            <h2>{selectedScene.title}</h2>
            <p>{selectedScene.body}</p>
            <span className="grid-env__note-role-label">{selectedScene.roleLabel || 'MY PART'}</span>
            <blockquote>{selectedScene.role}</blockquote>
            {complete ? (
              <div className="grid-env__programs" aria-label="Project GRID programs">
                <span>OTHER PROGRAMS IN MY PROFILE</span>
                <dl>
                  {programStamps.map(([name, description]) => (
                    <div key={name}>
                      <dt>{name}</dt>
                      <dd>{description}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ) : null}
            {selectedScene.sources?.length ? (
              <div className="grid-env__source-row">
                <span>PUBLIC SOURCES</span>
                <nav className="grid-env__sources" aria-label="Public sources">
                  {selectedScene.sources.map((source) => (
                    <a href={source.href} target="_blank" rel="noreferrer" key={source.href}>
                      {source.label}
                    </a>
                  ))}
                </nav>
              </div>
            ) : null}
          </div>
        </aside>

        {complete ? (
          <div className="grid-env__final-mark" role="status">
            <img src={gridAsset('badge-global-reach')} alt="" />
            <span>Co-founder / CTO</span>
            <strong>Five-part program path complete.</strong>
          </div>
        ) : null}
      </div>

      <div className="grid-env__progress" aria-label="GRID sequence progress">
        {scenes.map((scene, index) => (
          <button
            type="button"
            className={done.has(scene.id) ? 'is-done' : index === done.size ? 'is-active' : ''}
            key={scene.id}
            onClick={() => activateScene(scene.id)}
            aria-label={`Open ${scene.title}`}
          >
            <i />
            <span>{scene.shortAction}</span>
          </button>
        ))}
      </div>
    </section>
  )
}

export default GridEnvironment
