import { mkdir, writeFile } from 'node:fs/promises'
import { join } from 'node:path'

const outDir = join(process.cwd(), 'public', 'assets', 'game')

const c = {
  ink: '#17140f',
  paper: '#fffaf0',
  grid: '#f0e8d8',
  line: '#d8ccb6',
  hair: '#111111',
  hair2: '#2b2926',
  skin: '#c8834f',
  skin2: '#9f6239',
  blush: '#f0a07f',
  suit: '#171b22',
  suit2: '#2a3038',
  shirt: '#fff9ee',
  shoe: '#101010',
  yellow: '#ffd45a',
  blue: '#6bb6ff',
  green: '#8bd59a',
  orange: '#ff8a4a',
  red: '#ef5d54',
  gray: '#8d8a82',
  pale: '#f2ead8',
  lab: '#dff4ff',
}

const r = (x, y, w, h, fill = c.ink, extra = '') =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" ${extra}/>`

const l = (x1, y1, x2, y2, stroke = c.ink, width = 3) =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${width}" stroke-linecap="square"/>`

const hair = (x = 0, y = 0) => `
  ${r(x + 14, y + 4, 30, 7, c.hair)}
  ${r(x + 10, y + 9, 39, 8, c.hair)}
  ${r(x + 7, y + 14, 44, 8, c.hair)}
  ${r(x + 12, y + 0, 8, 8, c.hair)}
  ${r(x + 22, y - 4, 8, 10, c.hair)}
  ${r(x + 33, y - 2, 8, 10, c.hair)}
  ${r(x + 44, y + 4, 7, 14, c.hair)}
  ${r(x + 5, y + 9, 7, 13, c.hair)}
  ${r(x + 18, y + 9, 24, 6, c.hair2)}
`

const avatarFrame = ({
  id,
  x,
  y,
  pose = 'idle',
  eyes = 'open',
  hairShift = 0,
  walk = 0,
  item = '',
}) => {
  const jump = pose === 'jump'
  const sit = pose === 'sit'
  const sleep = pose === 'sleep'
  const point = pose === 'point'
  const talk = pose === 'talk'
  const laptop = pose === 'laptop'
  const notebook = pose === 'notebook'
  const idea = pose === 'idea'
  const present = pose === 'present'
  const scan = pose === 'scan'
  const celebrate = pose === 'celebrate'
  const box = pose === 'box'
  const yOff = jump ? -7 : 0
  const blink = eyes === 'blink' || sleep
  const headY = 10 + yOff
  const bodyY = 37 + yOff
  const footY = 61 + yOff
  const step = walk % 2 === 0 ? 0 : 3

  return `
  <g id="${id}" transform="translate(${x} ${y})" class="asset-frame">
    ${r(14, 70, 42, 4, 'rgba(23,20,15,.15)')}
    ${r(25, bodyY, 24, sit ? 19 : 25, c.suit)}
    ${r(30, bodyY, 13, sit ? 17 : 23, c.shirt)}
    ${r(20, bodyY + 2, 8, 24, c.suit2)}
    ${r(46, bodyY + 2, 8, 24, c.suit2)}
    ${r(31, bodyY + 5, 10, 3, c.ink)}
    ${r(30, headY + 18, 17, 16, c.skin)}
    ${r(24, headY + 14, 29, 22, c.skin)}
    ${r(20, headY + 20, 5, 8, c.skin2)}
    ${r(53, headY + 20, 5, 8, c.skin2)}
    ${hair(15 + hairShift, headY)}
    ${blink ? r(31, headY + 25, 5, 2, c.ink) : r(31, headY + 22, 5, 6, c.ink)}
    ${blink ? r(43, headY + 25, 5, 2, c.ink) : r(43, headY + 22, 5, 6, c.ink)}
    ${r(37, headY + 26, 3, 3, c.skin2)}
    ${talk ? r(35, headY + 31, 10, 3, c.ink) : r(36, headY + 32, 8, 2, c.ink)}
    ${r(26, headY + 27, 3, 3, c.blush)}
    ${r(50, headY + 27, 3, 3, c.blush)}
    ${celebrate ? `${l(22, bodyY + 6, 12, bodyY - 8, c.suit, 5)}${l(51, bodyY + 6, 62, bodyY - 8, c.suit, 5)}` : ''}
    ${point ? l(51, bodyY + 8, 69, bodyY + 1, c.suit, 5) : ''}
    ${!point && !celebrate ? l(23, bodyY + 9, 14, bodyY + 19 + step, c.suit, 5) : ''}
    ${!point && !celebrate ? l(51, bodyY + 9, 59, bodyY + 18 - step, c.suit, 5) : ''}
    ${r(24 + step, footY, 12, 7, c.shoe)}
    ${r(42 - step, footY + (sleep ? -4 : 0), 12, 7, c.shoe)}
    ${sleep ? `${r(18, footY - 12, 38, 16, c.blue)}${r(23, footY - 16, 16, 5, c.pale)}${r(56, headY + 2, 4, 4, c.ink)}${r(62, headY - 3, 5, 5, c.ink)}${r(70, headY - 10, 6, 6, c.ink)}` : ''}
    ${laptop ? `${r(17, bodyY + 20, 38, 16, c.suit2)}${r(21, bodyY + 23, 30, 7, c.blue)}${r(33, bodyY + 25, 5, 4, c.yellow)}` : ''}
    ${notebook ? `${r(53, bodyY + 14, 15, 18, c.blue)}${l(57, bodyY + 18, 64, bodyY + 18, c.paper, 2)}${l(57, bodyY + 23, 64, bodyY + 23, c.paper, 2)}` : ''}
    ${idea ? `${r(56, headY - 9, 12, 12, c.yellow)}${r(59, headY + 3, 6, 4, c.orange)}` : ''}
    ${present ? `${r(58, bodyY + 1, 26, 22, c.paper)}${r(58, bodyY + 1, 26, 3, c.ink)}${l(64, bodyY + 10, 76, bodyY + 7, c.blue, 2)}${l(64, bodyY + 16, 78, bodyY + 17, c.green, 2)}` : ''}
    ${scan ? `${r(56, bodyY + 9, 13, 16, c.lab)}${l(70, bodyY + 11, 87, bodyY + 5, c.blue, 2)}${l(70, bodyY + 17, 90, bodyY + 17, c.blue, 2)}${l(70, bodyY + 23, 87, bodyY + 29, c.blue, 2)}` : ''}
    ${box ? `${r(18, bodyY + 18, 38, 23, c.yellow)}${l(18, bodyY + 28, 56, bodyY + 28)}${l(37, bodyY + 18, 37, bodyY + 41)}` : ''}
    ${item}
  </g>`
}

const icon = (id, x, y, body) => `
  <g id="${id}" transform="translate(${x} ${y})" class="asset-frame">
    ${r(1, 1, 46, 46, c.paper)}
    ${r(1, 1, 46, 3, c.ink)}
    ${r(1, 44, 46, 3, c.ink)}
    ${r(1, 1, 3, 46, c.ink)}
    ${r(44, 1, 3, 46, c.ink)}
    ${body}
  </g>`

const badge = (id, x, y, body) => `
  <g id="${id}" transform="translate(${x} ${y})" class="asset-frame">
    ${r(10, 2, 28, 6, c.ink)}
    ${r(5, 8, 38, 30, c.ink)}
    ${r(10, 38, 28, 6, c.ink)}
    ${r(9, 9, 30, 28, c.suit)}
    ${body}
  </g>`

const prop = (id, x, y, body) => `<g id="${id}" transform="translate(${x} ${y})" class="asset-frame">${body}</g>`

const frames = [
  avatarFrame({ id: 'avatar-idle-01', x: 40, y: 90 }),
  avatarFrame({ id: 'avatar-idle-02', x: 118, y: 90, hairShift: 1 }),
  avatarFrame({ id: 'avatar-idle-03', x: 196, y: 90, eyes: 'blink' }),
  avatarFrame({ id: 'avatar-idle-04', x: 274, y: 90, hairShift: -1 }),
  avatarFrame({ id: 'avatar-walk-01', x: 352, y: 90, walk: 1 }),
  avatarFrame({ id: 'avatar-walk-02', x: 430, y: 90, walk: 2, hairShift: 1 }),
  avatarFrame({ id: 'avatar-walk-03', x: 508, y: 90, walk: 3 }),
  avatarFrame({ id: 'avatar-walk-04', x: 586, y: 90, walk: 4, hairShift: -1 }),
  avatarFrame({ id: 'avatar-jump-01', x: 664, y: 90, pose: 'jump' }),
  avatarFrame({ id: 'avatar-jump-02', x: 742, y: 90, pose: 'jump', hairShift: 1 }),
  avatarFrame({ id: 'avatar-point-01', x: 820, y: 90, pose: 'point' }),
  avatarFrame({ id: 'avatar-talk-01', x: 898, y: 90, pose: 'talk' }),
  avatarFrame({ id: 'avatar-sit-01', x: 976, y: 90, pose: 'sit' }),
  avatarFrame({ id: 'avatar-sleep-01', x: 1054, y: 90, pose: 'sleep' }),
  avatarFrame({ id: 'avatar-laptop-01', x: 1132, y: 90, pose: 'laptop' }),
  avatarFrame({ id: 'avatar-notebook-01', x: 1210, y: 90, pose: 'notebook' }),
  avatarFrame({ id: 'avatar-idea-01', x: 1288, y: 90, pose: 'idea' }),
  avatarFrame({ id: 'avatar-present-01', x: 1366, y: 90, pose: 'present' }),
  avatarFrame({ id: 'avatar-scan-01', x: 1444, y: 90, pose: 'scan' }),
  avatarFrame({ id: 'avatar-celebrate-01', x: 1522, y: 90, pose: 'celebrate' }),
  avatarFrame({ id: 'avatar-box-01', x: 40, y: 182, pose: 'box' }),
]

const inventory = [
  icon('skill-compass', 40, 310, `${r(14, 14, 20, 20, c.yellow)}${l(24, 15, 16, 31)}${l(24, 15, 31, 28, c.blue)}${r(22, 22, 5, 5)}`),
  icon('skill-lightbulb', 100, 310, `${r(20, 11, 10, 14, c.yellow)}${r(18, 24, 14, 5, c.yellow)}${r(21, 31, 8, 4)}${l(13, 18, 8, 14, c.yellow, 2)}${l(35, 18, 40, 14, c.yellow, 2)}`),
  icon('skill-ai-cube', 160, 310, `${r(16, 13, 17, 17, c.blue)}${l(16, 13, 25, 7)}${l(33, 13, 40, 8)}${l(33, 30, 40, 24)}${l(25, 7, 40, 8)}${l(40, 8, 40, 24)}${l(25, 7, 25, 24, c.blue)}`),
  icon('skill-pencil', 220, 310, `${l(15, 34, 34, 15, c.yellow, 7)}${l(31, 12, 36, 17, c.ink, 5)}${r(12, 35, 6, 6, c.orange)}`),
  icon('skill-gear', 280, 310, `${r(20, 10, 9, 28)}${r(10, 20, 28, 9)}${r(15, 15, 18, 18, c.gray)}${r(21, 21, 6, 6, c.paper)}`),
  icon('skill-code', 340, 310, `${l(18, 15, 10, 24)}${l(10, 24, 18, 33)}${l(30, 15, 38, 24)}${l(38, 24, 30, 33)}${l(26, 12, 21, 36, c.blue, 3)}`),
  icon('skill-growth', 400, 310, `${r(11, 31, 5, 5, c.green)}${r(20, 25, 5, 11, c.green)}${r(29, 17, 5, 19, c.green)}${l(11, 28, 22, 21, c.blue, 3)}${l(22, 21, 34, 11, c.blue, 3)}`),
  icon('skill-book', 460, 310, `${r(11, 13, 13, 24, c.blue)}${r(25, 13, 13, 24, c.blue)}${l(24, 13, 24, 37)}${l(15, 19, 21, 19, c.paper, 2)}${l(28, 19, 34, 19, c.paper, 2)}`),
  icon('skill-health', 520, 310, `${r(13, 15, 22, 24, c.lab)}${r(19, 9, 10, 8, c.blue)}${r(21, 22, 7, 2, c.green)}${r(23, 17, 3, 12, c.green)}`),
  icon('skill-screen', 580, 310, `${r(12, 12, 24, 19, c.suit)}${r(15, 15, 18, 11, c.green)}${r(20, 34, 8, 4)}${l(17, 22, 22, 18, c.ink, 2)}${l(22, 18, 28, 23, c.ink, 2)}`),
  icon('skill-controller', 640, 310, `${r(12, 20, 25, 15, c.suit)}${r(16, 16, 6, 6, c.suit)}${r(28, 16, 6, 6, c.suit)}${r(17, 25, 10, 3, c.paper)}${r(20, 22, 3, 9, c.paper)}${r(31, 24, 4, 4, c.yellow)}`),
  icon('skill-plane', 700, 310, `${l(9, 26, 39, 13, c.blue, 5)}${l(39, 13, 29, 35, c.blue, 5)}${l(18, 25, 29, 35, c.ink, 2)}`),
]

const badges = [
  badge('badge-trophy', 40, 410, `${r(19, 13, 10, 15, c.yellow)}${r(14, 15, 5, 7, c.yellow)}${r(29, 15, 5, 7, c.yellow)}${r(21, 28, 6, 5, c.yellow)}`),
  badge('badge-star', 100, 410, `${r(22, 11, 5, 22, c.yellow)}${r(14, 18, 21, 5, c.yellow)}${r(17, 14, 15, 15, c.yellow)}`),
  badge('badge-team', 160, 410, `${r(14, 19, 7, 7, c.yellow)}${r(27, 19, 7, 7, c.yellow)}${r(10, 28, 14, 7, c.blue)}${r(24, 28, 14, 7, c.blue)}`),
  badge('badge-globe', 220, 410, `${r(13, 13, 22, 22, c.blue)}${l(13, 24, 35, 24, c.green, 2)}${l(24, 13, 24, 35, c.green, 2)}${l(17, 17, 31, 31, c.green, 2)}`),
  badge('badge-handshake', 280, 410, `${r(12, 21, 10, 7, c.yellow)}${r(26, 21, 10, 7, c.yellow)}${l(20, 24, 30, 24, c.yellow, 5)}`),
  badge('badge-heart', 340, 410, `${r(15, 16, 7, 7, c.red)}${r(26, 16, 7, 7, c.red)}${r(19, 22, 10, 10, c.red)}${r(23, 15, 3, 20, c.paper)}`),
  badge('badge-certificate', 400, 410, `${r(13, 14, 22, 20, c.paper)}${l(17, 19, 31, 19, c.ink, 2)}${l(17, 24, 29, 24, c.ink, 2)}${r(27, 28, 7, 7, c.yellow)}`),
  badge('badge-lab', 460, 410, `${r(20, 12, 8, 10, c.blue)}${r(17, 22, 14, 13, c.green)}${l(17, 29, 31, 29, c.paper, 2)}`),
  badge('badge-shield', 520, 410, `${r(14, 13, 20, 8, c.yellow)}${r(16, 21, 16, 12, c.yellow)}${r(21, 26, 6, 6, c.ink)}`),
  badge('badge-crown', 580, 410, `${r(13, 24, 23, 9, c.yellow)}${r(15, 16, 5, 8, c.yellow)}${r(23, 12, 5, 12, c.yellow)}${r(31, 16, 5, 8, c.yellow)}`),
]

const props = [
  prop('prop-desk', 40, 520, `${r(6, 24, 48, 6)}${r(11, 30, 5, 20)}${r(45, 30, 5, 20)}${r(18, 11, 20, 12, c.suit)}${r(21, 14, 14, 6, c.blue)}`),
  prop('prop-plant', 110, 520, `${r(23, 32, 14, 17, c.yellow)}${l(30, 34, 30, 13, c.green, 4)}${l(30, 22, 18, 13, c.green, 4)}${l(30, 21, 43, 12, c.green, 4)}`),
  prop('prop-board', 180, 520, `${r(6, 5, 52, 34, c.paper)}${r(6, 5, 52, 4)}${r(6, 35, 52, 4)}${r(6, 5, 4, 34)}${r(54, 5, 4, 34)}${l(16, 18, 31, 14, c.blue, 2)}${l(18, 27, 44, 24, c.green, 2)}`),
  prop('prop-stage', 250, 520, `${r(4, 34, 56, 12, c.suit)}${r(10, 24, 44, 10, c.blue)}${l(17, 24, 17, 10, c.yellow, 3)}${l(47, 24, 47, 10, c.yellow, 3)}${r(14, 6, 36, 5, c.yellow)}`),
  prop('prop-books', 320, 520, `${r(10, 34, 36, 6, c.blue)}${r(14, 27, 31, 7, c.orange)}${r(8, 21, 35, 6, c.yellow)}${r(17, 15, 25, 6, c.green)}`),
  prop('prop-filing', 390, 520, `${r(15, 8, 34, 43, c.suit2)}${r(18, 14, 28, 12, c.gray)}${r(18, 31, 28, 12, c.gray)}${r(27, 19, 10, 3)}${r(27, 36, 10, 3)}`),
  prop('prop-microscope', 460, 520, `${r(24, 8, 8, 30, c.suit)}${r(15, 35, 30, 5)}${l(29, 12, 42, 22, c.suit, 5)}${r(39, 20, 7, 7, c.blue)}${r(18, 26, 17, 5, c.gray)}`),
  prop('prop-scanner', 530, 520, `${r(12, 16, 38, 24, c.paper)}${r(15, 19, 32, 8, c.green)}${l(18, 33, 44, 33, c.blue, 2)}${r(21, 45, 20, 5)}`),
  prop('prop-portal', 600, 520, `${r(19, 7, 25, 7, c.ink)}${r(14, 14, 35, 37, c.ink)}${r(20, 17, 23, 34, '#bde4ff')}${l(20, 17, 43, 49, c.blue, 2)}${l(43, 17, 20, 49, c.blue, 2)}`),
  prop('prop-ladder', 670, 520, `${l(18, 7, 18, 52, c.ink, 4)}${l(43, 7, 43, 52, c.ink, 4)}${l(18, 17, 43, 17)}${l(18, 28, 43, 28)}${l(18, 39, 43, 39)}`),
  prop('prop-window', 740, 520, `${r(8, 8, 44, 38, c.paper)}${r(8, 8, 44, 4)}${r(8, 42, 44, 4)}${r(8, 8, 4, 38)}${r(48, 8, 4, 38)}${l(30, 8, 30, 46, c.ink, 2)}${l(8, 27, 52, 27, c.ink, 2)}${r(13, 13, 14, 11, '#bde4ff')}`),
  prop('prop-door', 810, 520, `${r(16, 7, 30, 47, c.suit)}${r(20, 12, 22, 42, c.pale)}${r(36, 32, 4, 4, c.yellow)}${r(21, 12, 20, 6, c.ink)}`),
]

const ui = [
  icon('ui-play', 40, 635, `${r(15, 12, 20, 24, c.yellow)}${r(22, 18, 5, 5)}${r(27, 21, 5, 5)}${r(22, 24, 5, 5)}`),
  icon('ui-check', 100, 635, `${r(9, 12, 30, 26, c.green)}${l(16, 26, 22, 32, c.paper, 4)}${l(22, 32, 35, 17, c.paper, 4)}`),
  icon('ui-close', 160, 635, `${r(9, 12, 30, 26, c.red)}${l(17, 19, 32, 34, c.paper, 4)}${l(32, 19, 17, 34, c.paper, 4)}`),
  icon('ui-info', 220, 635, `${r(9, 12, 30, 26, c.blue)}${r(22, 18, 5, 5, c.paper)}${r(22, 26, 5, 10, c.paper)}`),
  icon('ui-dialog', 280, 635, `${r(8, 11, 31, 21, c.paper)}${r(13, 32, 6, 6, c.paper)}${r(8, 11, 31, 3)}${r(8, 29, 31, 3)}${r(8, 11, 3, 21)}${r(36, 11, 3, 21)}`),
  icon('ui-map', 340, 635, `${r(10, 12, 9, 24, c.yellow)}${r(19, 9, 10, 24, c.green)}${r(29, 13, 9, 24, c.blue)}${l(18, 13, 18, 35, c.ink, 2)}${l(29, 10, 29, 36, c.ink, 2)}`),
  icon('ui-lock', 400, 635, `${r(16, 21, 18, 15, c.yellow)}${r(20, 13, 10, 11, c.paper)}${l(20, 21, 20, 15)}${l(30, 21, 30, 15)}${r(23, 27, 4, 5)}`),
  icon('ui-settings', 460, 635, `${r(20, 10, 9, 28, c.gray)}${r(10, 20, 28, 9, c.gray)}${r(16, 16, 17, 17, c.ink)}${r(22, 22, 5, 5, c.paper)}`),
]

const particles = [
  prop('particle-spark-yellow', 560, 642, `${r(22, 12, 4, 28, c.yellow)}${r(10, 24, 28, 4, c.yellow)}${r(16, 18, 5, 5, c.yellow)}${r(29, 31, 5, 5, c.yellow)}`),
  prop('particle-spark-blue', 620, 642, `${r(22, 12, 4, 28, c.blue)}${r(10, 24, 28, 4, c.blue)}${r(16, 18, 5, 5, c.blue)}${r(29, 31, 5, 5, c.blue)}`),
  prop('particle-spark-green', 680, 642, `${r(22, 12, 4, 28, c.green)}${r(10, 24, 28, 4, c.green)}${r(16, 18, 5, 5, c.green)}${r(29, 31, 5, 5, c.green)}`),
  prop('particle-dot-trail', 740, 642, `${r(8, 27, 5, 5, c.blue)}${r(20, 23, 5, 5, c.blue)}${r(32, 19, 5, 5, c.yellow)}${r(44, 15, 5, 5, c.green)}`),
  prop('particle-dust', 800, 642, `${r(10, 32, 5, 5, c.gray)}${r(22, 28, 4, 4, c.gray)}${r(34, 34, 3, 3, c.gray)}${r(44, 26, 5, 5, c.gray)}`),
  prop('particle-confetti', 860, 642, `${r(12, 14, 5, 5, c.yellow)}${r(26, 21, 5, 5, c.blue)}${r(39, 13, 5, 5, c.green)}${r(18, 34, 5, 5, c.orange)}${r(34, 35, 5, 5, c.red)}`),
]

const tiles = [
  prop('tile-paper-floor', 40, 750, `${r(0, 0, 74, 34, c.pale)}${l(0, 32, 74, 32, c.line, 2)}${l(18, 0, 18, 34, c.line, 1)}${l(36, 0, 36, 34, c.line, 1)}${l(54, 0, 54, 34, c.line, 1)}`),
  prop('tile-grass-floor', 128, 750, `${r(0, 0, 74, 34, '#6a4a2c')}${r(0, 0, 74, 9, c.green)}${r(6, 9, 6, 5, c.green)}${r(28, 9, 8, 6, c.green)}${r(55, 9, 7, 5, c.green)}`),
  prop('tile-stone-floor', 216, 750, `${r(0, 0, 74, 34, '#3b414a')}${l(0, 12, 74, 12, '#22272f', 2)}${l(0, 24, 74, 24, '#22272f', 2)}${l(20, 0, 20, 12, '#22272f', 2)}${l(44, 12, 44, 24, '#22272f', 2)}`),
  prop('tile-wood-floor', 304, 750, `${r(0, 0, 74, 34, '#9a6b38')}${l(0, 11, 74, 11, '#5b381d', 2)}${l(0, 23, 74, 23, '#5b381d', 2)}${l(24, 0, 24, 11, '#5b381d', 2)}${l(52, 12, 52, 23, '#5b381d', 2)}`),
  prop('tile-lab-wall', 392, 750, `${r(0, 0, 74, 34, c.lab)}${l(0, 17, 74, 17, '#a6c7dc', 2)}${l(18, 0, 18, 34, '#a6c7dc', 1)}${l(54, 0, 54, 34, '#a6c7dc', 1)}`),
  prop('tile-portal-floor', 480, 750, `${r(0, 0, 74, 34, '#171b26')}${r(7, 7, 14, 5, c.blue)}${r(28, 18, 14, 5, c.green)}${r(52, 9, 10, 5, c.yellow)}`),
]

const roomCards = [
  prop('room-profile', 590, 730, `${r(0, 0, 135, 72, c.paper)}${r(0, 0, 135, 4)}${r(0, 68, 135, 4)}${r(0, 0, 4, 72)}${r(131, 0, 4, 72)}${r(15, 38, 55, 8, c.pale)}${r(20, 20, 35, 18, c.suit)}${r(82, 21, 22, 34, c.yellow)}${r(88, 14, 10, 9, c.green)}`),
  prop('room-topperly', 740, 730, `${r(0, 0, 135, 72, c.paper)}${r(0, 0, 135, 4)}${r(0, 68, 135, 4)}${r(0, 0, 4, 72)}${r(131, 0, 4, 72)}${r(14, 40, 45, 14, c.blue)}${r(19, 25, 26, 14, c.yellow)}${r(78, 19, 30, 38, c.pale)}${l(83, 29, 103, 29, c.ink, 2)}`),
  prop('room-grid', 890, 730, `${r(0, 0, 135, 72, c.paper)}${r(0, 0, 135, 4)}${r(0, 68, 135, 4)}${r(0, 0, 4, 72)}${r(131, 0, 4, 72)}${r(16, 36, 102, 15, c.suit)}${r(32, 24, 18, 12, c.yellow)}${r(61, 18, 18, 18, c.blue)}${r(90, 24, 18, 12, c.green)}`),
  prop('room-aestrum', 1040, 730, `${r(0, 0, 135, 72, c.paper)}${r(0, 0, 135, 4)}${r(0, 68, 135, 4)}${r(0, 0, 4, 72)}${r(131, 0, 4, 72)}${r(20, 18, 37, 30, c.suit)}${r(25, 23, 27, 15, c.green)}${r(72, 18, 38, 38, c.pale)}${l(77, 27, 104, 27, c.blue, 2)}`),
  prop('room-oroscan', 1190, 730, `${r(0, 0, 135, 72, c.paper)}${r(0, 0, 135, 4)}${r(0, 68, 135, 4)}${r(0, 0, 4, 72)}${r(131, 0, 4, 72)}${r(20, 22, 28, 31, c.pale)}${r(25, 28, 18, 9, c.green)}${r(77, 18, 30, 34, c.lab)}${l(73, 35, 113, 35, c.blue, 2)}`),
]

const extras = [
  prop('extra-backpack-yellow', 40, 835, `${r(13, 17, 31, 29, c.yellow)}${r(18, 11, 19, 10, c.yellow)}${r(19, 25, 10, 8, c.orange)}${r(31, 25, 7, 8, c.ink)}`),
  prop('extra-backpack-blue', 100, 835, `${r(13, 17, 31, 29, c.blue)}${r(18, 11, 19, 10, c.blue)}${r(19, 25, 10, 8, '#bde4ff')}${r(31, 25, 7, 8, c.ink)}`),
  prop('extra-glasses', 160, 835, `${r(8, 22, 14, 8, c.ink)}${r(30, 22, 14, 8, c.ink)}${l(22, 26, 30, 26)}${l(8, 22, 2, 18)}${l(44, 22, 52, 18)}`),
  prop('extra-clock', 220, 835, `${r(16, 10, 26, 26, c.paper)}${r(16, 10, 26, 4)}${r(16, 32, 26, 4)}${r(16, 10, 4, 26)}${r(38, 10, 4, 26)}${l(29, 23, 29, 15)}${l(29, 23, 36, 28)}`),
  prop('extra-medal', 280, 835, `${r(21, 11, 7, 16, c.blue)}${r(28, 11, 7, 16, c.red)}${r(19, 26, 20, 20, c.yellow)}${r(25, 32, 8, 8, c.ink)}`),
  prop('extra-satchel', 340, 835, `${r(16, 18, 30, 25, c.suit2)}${r(21, 13, 20, 8, c.suit2)}${r(20, 27, 22, 5, c.yellow)}${l(16, 18, 46, 43, c.ink, 2)}`),
]

const allAssets = [...frames, ...inventory, ...badges, ...props, ...ui, ...particles, ...tiles, ...roomCards, ...extras]

const gridLines = [
  ...Array.from({ length: 101 }, (_, i) => l(i * 16, 0, i * 16, 920, c.grid, 1)),
  ...Array.from({ length: 58 }, (_, i) => l(0, i * 16, 1600, i * 16, c.grid, 1)),
].join('')

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="920" viewBox="0 0 1600 920" shape-rendering="crispEdges">
  <style>
    .label { font: 700 16px ui-monospace, SFMono-Regular, Menlo, monospace; fill: ${c.ink}; letter-spacing: 0; }
    .small { font: 700 11px ui-monospace, SFMono-Regular, Menlo, monospace; fill: ${c.gray}; }
    .asset-frame:hover { opacity: .82; }
  </style>
  ${r(0, 0, 1600, 920, c.paper)}
  ${gridLines}
  <text class="label" x="40" y="42">tanishq-inspired portfolio game asset atlas</text>
  <text class="small" x="40" y="64">80 SVG assets: human avatar animation frames, skills, badges, props, UI, particles, tiles, rooms, extras</text>
  <text class="small" x="40" y="82">avatar traits: spiky dark hair, black blazer, white shirt, slim student-founder look</text>
  <text class="label" x="40" y="112">character animation frames</text>
  <text class="label" x="40" y="298">skills / inventory</text>
  <text class="label" x="40" y="398">proof badges</text>
  <text class="label" x="40" y="510">project props</text>
  <text class="label" x="40" y="625">ui / particles</text>
  <text class="label" x="40" y="735">room tiles / project rooms</text>
  ${allAssets.join('\n')}
</svg>
`

const sprite = `<svg xmlns="http://www.w3.org/2000/svg" width="1680" height="120" viewBox="0 0 1680 120" shape-rendering="crispEdges">
  ${r(0, 0, 1680, 120, 'transparent')}
  ${frames.map((frame, index) => frame.replace(/translate\([^)]*\)/, `translate(${index * 78 + 8} 22)`)).join('\n')}
</svg>
`

const manifest = {
  count: 80,
  style: 'Original minimal doodle-pixel human avatar based on Tanishq headshot traits.',
  avatarTraits: ['spiky dark hair', 'black blazer', 'white shirt', 'slim face', 'warm student-founder expression'],
  characterAnimations: [
    'idle-4',
    'walk-4',
    'jump-2',
    'point',
    'talk',
    'sit',
    'sleep',
    'laptop',
    'notebook',
    'idea',
    'present',
    'scan',
    'celebrate',
    'box',
  ],
  assetGroups: {
    characterFrames: 21,
    skillInventory: 12,
    proofBadges: 10,
    projectProps: 12,
    uiControls: 8,
    particles: 6,
    roomTiles: 6,
    projectRooms: 5,
    extras: 6,
  },
  files: [
    '/assets/game/portfolio-game-asset-atlas.svg',
    '/assets/game/portfolio-avatar-sprite-sheet.svg',
    '/assets/game/portfolio-game-assets-manifest.json',
    '/assets/game/portfolio-game-asset-atlas-preview.png',
  ],
}

await mkdir(outDir, { recursive: true })
await writeFile(join(outDir, 'portfolio-game-asset-atlas.svg'), svg)
await writeFile(join(outDir, 'portfolio-avatar-sprite-sheet.svg'), sprite)
await writeFile(join(outDir, 'portfolio-game-assets-manifest.json'), `${JSON.stringify(manifest, null, 2)}\n`)

console.log(`Generated ${manifest.count} Tanishq-inspired assets in ${outDir}`)
