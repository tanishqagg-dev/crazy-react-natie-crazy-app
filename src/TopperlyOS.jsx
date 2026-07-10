import { useEffect, useRef, useState } from 'react'
import './TopperlyOS.css'

const sprite = (name) => `/assets/topperly-os/sprites/${name}.png`
const characterFrame =
  '/assets/imagegen-game/pixel-avatar/user-animation-sheets/frames/idle-click/idle-click-01.png'

const sidebarApps = [
  { id: 'main', label: 'Topperly', icon: 'app-topperly' },
  { id: 'toppu', label: 'Toppu', icon: 'app-toppu' },
  { id: 'practice', label: 'Practice', icon: 'app-practice' },
  { id: 'revision', label: 'Revision', icon: 'app-revision' },
  { id: 'mock', label: 'Mock', icon: 'app-mock' },
  { id: 'resources', label: 'Resources', icon: 'app-resources' },
]

const dockApps = [
  { id: 'finder', label: 'Finder', icon: 'app-finder' },
  { id: 'main', label: 'Topperly OS', icon: 'app-topperly' },
  { id: 'toppu', label: 'Toppu', icon: 'app-toppu' },
  { id: 'practice', label: 'Practice', icon: 'app-practice' },
  { id: 'revision', label: 'Revision', icon: 'app-revision' },
  { id: 'mock', label: 'Mock', icon: 'app-mock' },
  { id: 'resources', label: 'Resources', icon: 'app-resources' },
  { id: 'terminal', label: 'System Map', icon: 'terminal' },
  { id: 'settings', label: 'Dashboard', icon: 'settings-gear' },
  { id: 'trash', label: 'Reset Desktop', icon: 'trash' },
]

const infoCards = [
  {
    id: 'origin',
    title: 'Why I Started',
    shortTitle: 'Origin',
    icon: 'green-book',
    accent: 'blue',
    summary: 'I am a Class 12 student building from inside the academic workflow Topperly is meant to fix.',
    points: [
      'Students know they should study, but the next useful move is often unclear.',
      'Planning, resources, practice, revision, mocks, practicals, and CS work stay scattered.',
      'Topperly began as a product decision to connect that daily workflow.',
    ],
    proof: 'The student insight is lived: I am building the system while using the same kind of workflow myself.',
  },
  {
    id: 'what',
    title: 'What Topperly Is',
    shortTitle: 'Product',
    icon: 'book-spark',
    accent: 'green',
    summary: 'A Class 12-focused study operating system, not another disconnected education tab.',
    points: [
      'Plans the next useful study move.',
      'Connects learning, practice, revision, mocks, and resources.',
      'Keeps chapters, weak areas, practical work, and CS support in context.',
    ],
    proof: 'The product is designed as one connected loop instead of a folder of features.',
  },
  {
    id: 'built',
    title: 'What I Built',
    shortTitle: 'Build',
    icon: 'ai-cube',
    accent: 'blue',
    summary: 'The product architecture and student workflows behind the operating-system idea.',
    points: [
      'Home control room, courses, and chapter-centered learning flows.',
      'Question practice, mock papers, revision, resources, practical work, and CS support.',
      'Toppu as a contextual helper and learning compiler.',
    ],
    proof: 'Every surface is meant to hand useful state to the next surface.',
  },
  {
    id: 'crazy',
    title: "Why It's Different",
    shortTitle: 'System',
    icon: 'bolt',
    accent: 'purple',
    summary: 'A mistake is not a dead score. It becomes the start of the next repair route.',
    points: [
      'Learn, practice, fail, repair, test, remember.',
      'Weak questions become revision material.',
      'Toppu, resources, and practice share the same context.',
    ],
    proof: 'The impressive part is the loop between pages, not the number of pages.',
  },
  {
    id: 'role',
    title: 'My Role',
    shortTitle: 'Role',
    icon: 'founder-avatar',
    accent: 'gold',
    summary: 'CEO / Founder and student-user shaping the product from the inside of the problem.',
    points: [
      'Product direction: deciding the use case, priorities, and what should ship.',
      'System and interface design across connected student workflows.',
      'Turning rough product ideas into working surfaces, including Toppu and the learning loop.',
    ],
    proof: 'I decide what should connect, what students need next, and what actually deserves to ship.',
  },
]

const routeWindows = [
  {
    id: 'practice',
    title: 'Practice Engine',
    shortTitle: 'Practice',
    icon: 'practice-target',
    accent: 'green',
    summary: 'Question practice becomes diagnostic state, not a disposable score.',
    points: ['Filter by chapter and weak area', 'Instant feedback', 'Mistakes route into revision'],
  },
  {
    id: 'revision',
    title: 'Revision Library',
    shortTitle: 'Revision',
    icon: 'revision-monitor',
    accent: 'blue',
    summary: 'A personal repair system built from missed concepts, wrong questions, and exam traps.',
    points: ['Weak-area cards', 'Short repair paths', 'Last-day recall layer'],
  },
  {
    id: 'mock',
    title: 'Mock Paper',
    shortTitle: 'Mock',
    icon: 'mock-timer',
    accent: 'gold',
    summary: 'Timed exam simulation that ends with a repair plan, not just a percentage.',
    points: ['Real exam pressure', 'Section-level analysis', 'Post-paper next actions'],
  },
  {
    id: 'resources',
    title: 'Resource Library',
    shortTitle: 'Resources',
    icon: 'bookshelf',
    accent: 'purple',
    summary: 'Trusted study material organized to launch the next action instead of collecting dust.',
    points: ['Chapter organization', 'Formula and revision material', 'Routes into learn and practice'],
  },
]

const dashboardStats = [
  { label: 'Role', value: 'Founder', suffix: 'CEO / product direction', icon: 'founder-avatar' },
  { label: 'User lens', value: 'Student', suffix: 'Class 12 workflow', icon: 'green-book' },
  { label: 'System', value: 'Study OS', suffix: 'connected product', icon: 'ai-cube' },
  { label: 'Execution', value: 'End-to-end', suffix: 'product + UX + build', icon: 'bolt' },
]

const menuGroups = {
  File: ['Open project note', 'New study loop', 'Export proof'],
  Edit: ['Copy summary', 'Clear selection'],
  View: ['Show desktop grid', 'Reduce motion'],
  Go: ['Topperly', 'Toppu', 'Practice', 'Revision', 'Mock', 'Resources'],
  Window: ['Minimize active', 'Restore all', 'Close active'],
  Help: ['What is Topperly?', 'My role', 'Contact'],
}

const baseWindows = {
  main: { open: true, minimized: false, maximized: false, x: 24, y: 7.4, w: 50, h: 59, z: 8 },
  toppu: { open: true, minimized: false, maximized: false, x: 8.2, y: 8.8, w: 14.3, h: 49.5, z: 6 },
  dashboard: { open: true, minimized: false, maximized: false, x: 24, y: 67.6, w: 50, h: 20, z: 5 },
  activity: { open: true, minimized: false, maximized: false, x: 75.5, y: 8.8, w: 23, h: 50.5, z: 4 },
  actions: { open: true, minimized: false, maximized: false, x: 75.5, y: 61, w: 23, h: 26, z: 3 },
  practice: { open: false, minimized: false, maximized: false, x: 26, y: 13, w: 48, h: 58, z: 2 },
  revision: { open: false, minimized: false, maximized: false, x: 27, y: 14, w: 48, h: 58, z: 2 },
  mock: { open: false, minimized: false, maximized: false, x: 28, y: 15, w: 48, h: 58, z: 2 },
  resources: { open: false, minimized: false, maximized: false, x: 29, y: 16, w: 48, h: 58, z: 2 },
}

const initialWindows = () =>
  Object.fromEntries(Object.entries(baseWindows).map(([id, state]) => [id, { ...state }]))

function Sprite({ name, className = '', alt = '', ...props }) {
  return <img className={`topperly-os__sprite ${className}`} src={sprite(name)} alt={alt} {...props} />
}

function WindowControls({ windowId, onMinimize, onMaximize, onClose }) {
  return (
    <div className="topperly-os__controls" aria-label="Window controls">
      <button
        className="topperly-os__control topperly-os__control--close"
        type="button"
        onPointerDown={(event) => event.stopPropagation()}
        onDoubleClick={(event) => event.stopPropagation()}
        onClick={(event) => onClose(windowId, event)}
        aria-label="Close window"
        title="Close"
        data-window-control="close"
      >
        <span aria-hidden="true" />
      </button>
      <button
        className="topperly-os__control topperly-os__control--minimize"
        type="button"
        onPointerDown={(event) => event.stopPropagation()}
        onDoubleClick={(event) => event.stopPropagation()}
        onClick={(event) => onMinimize(windowId, event)}
        aria-label="Minimize window"
        title="Minimize"
        data-window-control="minimize"
      >
        <span aria-hidden="true" />
      </button>
      <button
        className="topperly-os__control topperly-os__control--maximize"
        type="button"
        onPointerDown={(event) => event.stopPropagation()}
        onDoubleClick={(event) => event.stopPropagation()}
        onClick={(event) => onMaximize(windowId, event)}
        aria-label="Maximize or restore window"
        title="Maximize"
        data-window-control="maximize"
      >
        <span aria-hidden="true" />
      </button>
    </div>
  )
}

function PixelWindow({
  id,
  title,
  children,
  className = '',
  state,
  activeWindow,
  onFocus,
  onMinimize,
  onMaximize,
  onClose,
  onBeginDrag,
}) {
  if (!state?.open || state.minimized) return null

  return (
    <section
      className={[
        'topperly-os__window',
        `topperly-os__window--${id}`,
        activeWindow === id ? 'is-active' : '',
        state.maximized ? 'is-maximized' : '',
        state.dragging ? 'is-dragging' : '',
        className,
      ].join(' ')}
      style={{
        '--window-x': `${state.x}%`,
        '--window-y': `${state.y}%`,
        '--window-w': `${state.w}%`,
        '--window-h': `${state.h}%`,
        zIndex: state.z,
      }}
      onPointerDown={() => onFocus(id)}
      data-window-id={id}
      aria-label={`${title || id} window`}
    >
      <div
        className="topperly-os__titlebar"
        onPointerDown={(event) => onBeginDrag(id, event)}
        onDoubleClick={(event) => onMaximize(id, event)}
      >
        <WindowControls
          windowId={id}
          onMinimize={onMinimize}
          onMaximize={onMaximize}
          onClose={onClose}
        />
        <strong>{title}</strong>
        <span className="topperly-os__titlebar-grip" aria-hidden="true" />
      </div>
      <div className="topperly-os__window-body">{children}</div>
    </section>
  )
}

function TopperlyOS({ completed: completedFromGame = false, onClose, onComplete }) {
  const [booted, setBooted] = useState(false)
  const [windows, setWindows] = useState(initialWindows)
  const [activeWindow, setActiveWindow] = useState('main')
  const [activeMenu, setActiveMenu] = useState(null)
  const [selectedStory, setSelectedStory] = useState('origin')
  const [visitedCards, setVisitedCards] = useState(() => new Set())
  const [assistantText, setAssistantText] = useState(
    'I am Toppu, the contextual layer inside Topperly. Pick a command to inspect how the system thinks.',
  )
  const [bouncingApp, setBouncingApp] = useState(null)
  const [openingLink, setOpeningLink] = useState(false)
  const [exiting, setExiting] = useState(false)
  const [motionOff, setMotionOff] = useState(false)
  const [showGrid, setShowGrid] = useState(true)
  const [toast, setToast] = useState('')
  const [clock, setClock] = useState(() => new Date())
  const [bursts, setBursts] = useState([])
  const screenRef = useRef(null)
  const zRef = useRef(10)
  const burstIdRef = useRef(0)
  const toastTimerRef = useRef(null)
  const reportedCompleteRef = useRef(completedFromGame)

  const completedCount = visitedCards.size
  const proofSynced = completedFromGame || completedCount >= infoCards.length
  const activeStory = infoCards.find((item) => item.id === selectedStory) || infoCards[0]
  const activeTitle =
    routeWindows.find((item) => item.id === activeWindow)?.shortTitle ||
    ({ main: 'Topperly OS', toppu: 'Toppu', dashboard: 'Dashboard', activity: 'System Map', actions: 'Portfolio' }[
      activeWindow
    ] ?? 'Finder')

  const showToast = (message) => {
    setToast(message)
    window.clearTimeout(toastTimerRef.current)
    toastTimerRef.current = window.setTimeout(() => setToast(''), 1800)
  }

  const spawnBurst = (event) => {
    const rect = screenRef.current?.getBoundingClientRect()
    if (!rect || !event?.clientX) return
    const id = burstIdRef.current + 1
    burstIdRef.current = id
    const burst = {
      id,
      x: ((event.clientX - rect.left) / rect.width) * 100,
      y: ((event.clientY - rect.top) / rect.height) * 100,
    }
    setBursts((current) => [...current, burst])
    window.setTimeout(() => {
      setBursts((current) => current.filter((item) => item.id !== id))
    }, 480)
  }

  const nextVisibleWindow = (excludedId) =>
    Object.entries(windows)
      .filter(([id, state]) => id !== excludedId && state.open && !state.minimized)
      .sort(([, a], [, b]) => b.z - a.z)[0]?.[0] || 'main'

  const focusWindow = (id) => {
    const nextZ = zRef.current + 1
    zRef.current = nextZ
    setWindows((current) => ({
      ...current,
      [id]: { ...(baseWindows[id] || {}), ...(current[id] || {}), open: true, minimized: false, z: nextZ },
    }))
    setActiveWindow(id)
  }

  const minimizeWindow = (id, event) => {
    event?.stopPropagation()
    spawnBurst(event)
    setWindows((current) => ({
      ...current,
      [id]: { ...current[id], open: true, minimized: true, maximized: false },
    }))
    if (activeWindow === id) setActiveWindow(nextVisibleWindow(id))
    setBouncingApp(id)
    window.setTimeout(() => setBouncingApp(null), 420)
  }

  const closeWindow = (id, event) => {
    event?.stopPropagation()
    spawnBurst(event)
    setWindows((current) => ({
      ...current,
      [id]: { ...current[id], open: false, minimized: false, maximized: false },
    }))
    if (activeWindow === id) setActiveWindow(nextVisibleWindow(id))
  }

  const maximizeWindow = (id, event) => {
    event?.stopPropagation()
    spawnBurst(event)
    focusWindow(id)
    setWindows((current) => ({
      ...current,
      [id]: { ...current[id], maximized: !current[id].maximized, minimized: false, open: true },
    }))
  }

  const beginDrag = (id, event) => {
    if (event.button !== 0 || windows[id]?.maximized) return
    const screen = screenRef.current
    if (!screen) return
    const bounds = screen.getBoundingClientRect()
    if (bounds.width < 760) return

    event.preventDefault()
    focusWindow(id)
    setWindows((current) => ({
      ...current,
      [id]: { ...current[id], dragging: true },
    }))
    event.currentTarget.setPointerCapture?.(event.pointerId)
    const origin = windows[id]
    const startX = event.clientX
    const startY = event.clientY

    const move = (pointerEvent) => {
      const dx = ((pointerEvent.clientX - startX) / bounds.width) * 100
      const dy = ((pointerEvent.clientY - startY) / bounds.height) * 100
      const maxX = Math.max(0.8, 99.2 - origin.w)
      const maxY = Math.max(5.4, 88 - origin.h)
      const x = Math.min(maxX, Math.max(0.8, origin.x + dx))
      const y = Math.min(maxY, Math.max(5.4, origin.y + dy))
      setWindows((current) => ({ ...current, [id]: { ...current[id], x, y } }))
    }

    const stop = () => {
      setWindows((current) => ({
        ...current,
        [id]: { ...current[id], dragging: false },
      }))
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', stop)
    }

    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', stop, { once: true })
  }

  const restoreDesktop = () => {
    setWindows(initialWindows())
    zRef.current = 10
    setActiveWindow('main')
    setActiveMenu(null)
    showToast('Desktop restored')
  }

  const launchApp = (id, event) => {
    event?.stopPropagation()
    spawnBurst(event)
    setBouncingApp(id)
    window.setTimeout(() => setBouncingApp(null), 420)

    if (id === 'trash') {
      restoreDesktop()
      return
    }

    const windowId = id === 'finder' ? 'main' : id === 'terminal' ? 'activity' : id === 'settings' ? 'dashboard' : id
    focusWindow(windowId)
  }

  const visitStory = (id, event) => {
    spawnBurst(event)
    setSelectedStory(id)
    setVisitedCards((current) => {
      const next = new Set(current)
      next.add(id)
      return next
    })
  }

  const askToppu = (mode, event) => {
    spawnBurst(event)
    const messages = {
      explain: 'Topperly connects preparation, practice, revision, mocks, resources, practical work, and CS support around one student state.',
      quiz: 'Product check: what should happen after a missed question? The mistake should become a revision card and a clear repair route.',
      motivate: 'The idea came from a student problem: one useful next move is better than another disconnected study tab.',
    }
    setAssistantText(messages[mode])
    showToast(`Toppu ran ${mode}`)
  }

  const openTopperly = (event) => {
    spawnBurst(event)
    setOpeningLink(true)
    onComplete?.()
    window.open('https://topperly.app', '_blank', 'noopener,noreferrer')
    window.setTimeout(() => setOpeningLink(false), 520)
  }

  const handleExit = (event) => {
    spawnBurst(event)
    setExiting(true)
    window.setTimeout(() => onClose?.(), 240)
  }

  const handleMenuAction = async (group, action, event) => {
    spawnBurst(event)
    setActiveMenu(null)

    if (group === 'Go') {
      const match = sidebarApps.find((app) => app.label.toLowerCase() === action.toLowerCase())
      if (match) launchApp(match.id, event)
      return
    }

    if (group === 'Window') {
      if (action === 'Minimize active') minimizeWindow(activeWindow, event)
      if (action === 'Restore all') restoreDesktop()
      if (action === 'Close active') closeWindow(activeWindow, event)
      return
    }

    if (group === 'View') {
      if (action === 'Show desktop grid') setShowGrid((current) => !current)
      if (action === 'Reduce motion') setMotionOff((current) => !current)
      showToast(action)
      return
    }

    if (group === 'Edit' && action === 'Copy summary') {
      try {
        await navigator.clipboard.writeText(
          'Topperly is a Class 12-focused connected learning OS. Tanishq Aggarwal is its CEO / Founder, leading product direction, system design, interface decisions, and founder execution.',
        )
        showToast('Project summary copied')
      } catch {
        showToast('Copy is unavailable here')
      }
      return
    }

    if (group === 'Edit' && action === 'Clear selection') {
      setVisitedCards(new Set())
      setSelectedStory('origin')
      showToast('Proof selection cleared')
      return
    }

    if (group === 'Help' && action === 'My role') {
      focusWindow('main')
      visitStory('role', event)
      return
    }

    if ((group === 'Help' && action === 'What is Topperly?') || action === 'Open project note') {
      focusWindow('main')
      visitStory('what', event)
      return
    }

    showToast(action)
  }

  useEffect(() => {
    const bootTimer = window.setTimeout(() => setBooted(true), 1050)
    const clockTimer = window.setInterval(() => setClock(new Date()), 30000)
    return () => {
      window.clearTimeout(bootTimer)
      window.clearInterval(clockTimer)
      window.clearTimeout(toastTimerRef.current)
    }
  }, [])

  useEffect(() => {
    if (!proofSynced || reportedCompleteRef.current) return
    reportedCompleteRef.current = true
    showToast('Portfolio proof synced')
    onComplete?.()
  }, [onComplete, proofSynced])

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        if (activeMenu) {
          setActiveMenu(null)
        } else {
          handleExit()
        }
      }
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'm') {
        event.preventDefault()
        minimizeWindow(activeWindow)
      }
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'w') {
        event.preventDefault()
        closeWindow(activeWindow)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  })

  return (
    <section
      className={[
        'topperly-os',
        exiting ? 'is-exiting' : '',
        motionOff ? 'is-motion-off' : '',
        showGrid ? 'has-grid' : '',
      ].join(' ')}
      aria-label="Topperly OS"
    >
      <div
        className="topperly-os__screen"
        ref={screenRef}
        onPointerDown={(event) => {
          if (!event.target.closest('.topperly-os__menu-item')) setActiveMenu(null)
        }}
      >
        <div className="topperly-os__wallpaper" aria-hidden="true" />

        <header className="topperly-os__menubar">
          <div className="topperly-os__menubar-left">
            <Sprite name="app-topperly" className="topperly-os__menu-logo" />
            <button
              className="topperly-os__back"
              type="button"
              onClick={handleExit}
              aria-label="Back to portfolio game"
              aria-keyshortcuts="Escape"
              title="Back to game (Esc)"
            >
              <Sprite name="power-exit" />
              <span>Game</span>
            </button>
            <strong key={activeTitle}>{activeTitle}</strong>
            {Object.keys(menuGroups).map((group) => (
              <div className="topperly-os__menu-item" key={group}>
                <button
                  type="button"
                  className={activeMenu === group ? 'is-open' : ''}
                  onPointerDown={(event) => event.stopPropagation()}
                  onPointerEnter={() => activeMenu && setActiveMenu(group)}
                  onClick={() => setActiveMenu((current) => (current === group ? null : group))}
                  aria-expanded={activeMenu === group}
                >
                  {group}
                </button>
                {activeMenu === group ? (
                  <div className="topperly-os__menu-dropdown" role="menu">
                    {menuGroups[group].map((item) => (
                      <button
                        type="button"
                        role="menuitem"
                        key={item}
                        onClick={(event) => handleMenuAction(group, item, event)}
                      >
                        {item}
                        {(item === 'Show desktop grid' && showGrid) ||
                        (item === 'Reduce motion' && motionOff) ? (
                          <span aria-hidden="true">ON</span>
                        ) : null}
                      </button>
                    ))}
                  </div>
                ) : null}
              </div>
            ))}
          </div>
          <div className="topperly-os__menubar-right">
            <span className="topperly-os__status-pixel" aria-label="Online" />
            <Sprite name="battery" />
            <button type="button" onClick={(event) => launchApp('settings', event)} aria-label="Open dashboard">
              <Sprite name="settings-gear" />
            </button>
            <span>{clock.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
          </div>
        </header>

        <aside className="topperly-os__sidebar" aria-label="Topperly OS desktop apps">
          {sidebarApps.map((app, index) => (
            <button
              className={activeWindow === app.id ? 'is-active' : ''}
              type="button"
              key={app.id}
              style={{ '--item-index': index }}
              onClick={(event) => launchApp(app.id, event)}
              aria-label={`Open ${app.label}`}
            >
              <Sprite name={app.icon} />
              <span>{app.label}</span>
            </button>
          ))}
        </aside>

        <div className="topperly-os__founder-scene" aria-label="Tanishq, founder of Topperly">
          <Sprite name="plant" className="topperly-os__scene-plant" />
          <img className="topperly-os__character" src={characterFrame} alt="Pixel Tanishq" />
          <Sprite name="terminal" className="topperly-os__mini-laptop" />
          <span>building mode</span>
        </div>

        <PixelWindow
          id="toppu"
          title="Toppu"
          state={windows.toppu}
          activeWindow={activeWindow}
          onFocus={focusWindow}
          onMinimize={minimizeWindow}
          onMaximize={maximizeWindow}
          onClose={closeWindow}
          onBeginDrag={beginDrag}
        >
          <div className="topperly-os__toppu-helper">
            <Sprite name="toppu-robot" className="topperly-os__robot" />
            <div className="topperly-os__speech" key={assistantText}>{assistantText}</div>
            <div className="topperly-os__assistant-actions">
              <button type="button" onClick={(event) => askToppu('explain', event)}>
                <Sprite name="button-explain" />
                Explain
              </button>
              <button type="button" onClick={(event) => askToppu('quiz', event)}>
                <Sprite name="button-quiz" />
                Quiz me
              </button>
              <button type="button" onClick={(event) => askToppu('motivate', event)}>
                <Sprite name="button-motivate" />
                Motivate
              </button>
            </div>
          </div>
        </PixelWindow>

        <PixelWindow
          id="main"
          title="Topperly OS - Project File"
          state={windows.main}
          activeWindow={activeWindow}
          onFocus={focusWindow}
          onMinimize={minimizeWindow}
          onMaximize={maximizeWindow}
          onClose={closeWindow}
          onBeginDrag={beginDrag}
        >
          <div className="topperly-os__main-window">
            <div className="topperly-os__hero">
              <div className="topperly-os__hero-title">
                <Sprite name="app-topperly" />
                <div>
                  <span>CEO / FOUNDER · CLASS 12 STUDENT-BUILT PRODUCT</span>
                  <h1>Topperly OS</h1>
                </div>
              </div>
              <p>One connected place to learn, practice, revise, test, and decide what to do next.</p>
              <Sprite name="desk-monitor" className="topperly-os__hero-machine" />
            </div>

            <div className="topperly-os__story-browser">
              <nav className="topperly-os__story-nav" aria-label="Project story">
                {infoCards.map((item, index) => (
                  <button
                    className={[
                      selectedStory === item.id ? 'is-active' : '',
                      visitedCards.has(item.id) ? 'is-visited' : '',
                      `is-${item.accent}`,
                    ].join(' ')}
                    type="button"
                    key={item.id}
                    style={{ '--item-index': index }}
                    onClick={(event) => visitStory(item.id, event)}
                  >
                    <Sprite name={item.icon} />
                    <span className="topperly-os__story-label--full">{item.title}</span>
                    <span className="topperly-os__story-label--short">{item.shortTitle}</span>
                    <i aria-hidden="true" />
                  </button>
                ))}
              </nav>

              <article
                className={`topperly-os__story-detail is-${activeStory.accent}`}
                key={activeStory.id}
              >
                <div className="topperly-os__story-heading">
                  <div>
                    <span>{completedCount}/{infoCards.length} PROOF FILES OPENED</span>
                    <h2>{activeStory.title}</h2>
                  </div>
                  <Sprite name={activeStory.icon} />
                </div>
                <p>{activeStory.summary}</p>
                <ul>
                  {activeStory.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <blockquote>{activeStory.proof}</blockquote>
              </article>
            </div>
          </div>
        </PixelWindow>

        <PixelWindow
          id="activity"
          title="Connected Study Loop"
          state={windows.activity}
          activeWindow={activeWindow}
          onFocus={focusWindow}
          onMinimize={minimizeWindow}
          onMaximize={maximizeWindow}
          onClose={closeWindow}
          onBeginDrag={beginDrag}
        >
          <div className="topperly-os__loop-map">
            <p>Every app passes useful state forward.</p>
            {routeWindows.map((item, index) => (
              <button
                type="button"
                key={item.id}
                style={{ '--item-index': index }}
                onClick={(event) => launchApp(item.id, event)}
              >
                <Sprite name={item.icon} />
                <span>
                  <strong>{item.shortTitle}</strong>
                  <small>{index === 0 ? 'diagnose' : index === 1 ? 'repair' : index === 2 ? 'test' : 'learn'}</small>
                </span>
                <i aria-hidden="true">{index < routeWindows.length - 1 ? '›' : '↺'}</i>
              </button>
            ))}
            <div className="topperly-os__loop-result">
              <Sprite name="bolt" />
              <span>
                <strong>Not more tabs. A useful next move.</strong>
                <small>Home and Toppu route the loop using chapter and weak-area context.</small>
              </span>
            </div>
          </div>
        </PixelWindow>

        <PixelWindow
          id="dashboard"
          title="Founder Build Console"
          state={windows.dashboard}
          activeWindow={activeWindow}
          onFocus={focusWindow}
          onMinimize={minimizeWindow}
          onMaximize={maximizeWindow}
          onClose={closeWindow}
          onBeginDrag={beginDrag}
        >
          <div className="topperly-os__dashboard-grid">
            {dashboardStats.map((stat, index) => (
              <article key={stat.label} style={{ '--item-index': index }}>
                <Sprite name={stat.icon} />
                <div>
                  <span>{stat.label}</span>
                  <strong>{stat.value}</strong>
                  <em>{stat.suffix}</em>
                </div>
              </article>
            ))}
          </div>
        </PixelWindow>

        <PixelWindow
          id="actions"
          title="Portfolio Handoff"
          state={windows.actions}
          activeWindow={activeWindow}
          onFocus={focusWindow}
          onMinimize={minimizeWindow}
          onMaximize={maximizeWindow}
          onClose={closeWindow}
          onBeginDrag={beginDrag}
        >
          <div className="topperly-os__actions">
            <div className={`topperly-os__proof-status ${proofSynced ? 'is-complete' : ''}`}>
              <Sprite name={proofSynced ? 'gold-trophy' : 'ai-cube'} />
              <div>
                <strong>{proofSynced ? 'Topperly story mapped' : `${completedCount}/${infoCards.length} files inspected`}</strong>
                <span>
                  {proofSynced
                    ? 'You found why it exists, how it connects, and what Tanishq owns.'
                    : 'Inspect the origin, product, system, difference, and founder role.'}
                </span>
              </div>
            </div>
            <button className="topperly-os__open-site" type="button" onClick={openTopperly}>
              {openingLink ? 'Opening…' : 'Open topperly.app'}
              <Sprite name={openingLink ? 'spinner' : 'external-link'} />
            </button>
            <button className="topperly-os__exit-site" type="button" onClick={handleExit}>
              Back to the game
              <Sprite name="power-exit" />
            </button>
          </div>
        </PixelWindow>

        {routeWindows.map((item) => (
          <PixelWindow
            id={item.id}
            title={item.title}
            state={windows[item.id]}
            activeWindow={activeWindow}
            className={`topperly-os__feature-window is-${item.accent}`}
            key={item.id}
            onFocus={focusWindow}
            onMinimize={minimizeWindow}
            onMaximize={maximizeWindow}
            onClose={closeWindow}
            onBeginDrag={beginDrag}
          >
            <div className="topperly-os__feature-content">
              <Sprite name={item.icon} />
              <div>
                <span>CONNECTED TOPPERLY APP</span>
                <h2>{item.title}</h2>
                <p>{item.summary}</p>
              </div>
              <ul>
                {item.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <button type="button" onClick={(event) => launchApp('activity', event)}>
                See where it connects
              </button>
            </div>
          </PixelWindow>
        ))}

        <nav className="topperly-os__dock" aria-label="Topperly OS dock">
          {dockApps.map((app, index) => {
            const mappedId = app.id === 'finder' ? 'main' : app.id === 'terminal' ? 'activity' : app.id === 'settings' ? 'dashboard' : app.id
            const state = windows[mappedId]
            return (
              <button
                className={[
                  bouncingApp === app.id ? 'is-bouncing' : '',
                  state?.open ? 'is-open' : '',
                  state?.minimized ? 'is-minimized' : '',
                  activeWindow === mappedId ? 'is-active' : '',
                ].join(' ')}
                type="button"
                key={app.id}
                style={{ '--item-index': index }}
                onClick={(event) => launchApp(app.id, event)}
                aria-label={`Open ${app.label}`}
              >
                <span className="topperly-os__dock-tooltip">{app.label}</span>
                <Sprite name={app.icon} />
                <i aria-hidden="true" />
              </button>
            )
          })}
        </nav>

        {bursts.map((burst) => (
          <Sprite
            name="sparkles"
            className="topperly-os__burst"
            key={burst.id}
            style={{ left: `${burst.x}%`, top: `${burst.y}%` }}
          />
        ))}

        {toast ? (
          <div className="topperly-os__toast" role="status" aria-live="polite">
            <Sprite name="notification-badge" />
            <span>{toast}</span>
          </div>
        ) : null}

        {!booted ? (
          <div className="topperly-os__boot" aria-label="Booting Topperly OS">
            <Sprite name="app-topperly" />
            <strong>Topperly OS</strong>
            <span>restoring student state</span>
            <i aria-hidden="true"><b /></i>
          </div>
        ) : null}
      </div>
    </section>
  )
}

export default TopperlyOS
