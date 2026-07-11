export const SITE_ORIGIN = 'https://tanishq.work'
export const PERSON_ID = `${SITE_ORIGIN}/#tanishq-aggarwal`
export const LAST_UPDATED = '2026-07-11'

export const person = {
  name: 'Tanishq Aggarwal',
  shortDescription: 'Student founder and product builder',
  description:
    'Tanishq Aggarwal is a Delhi-based Class 12 student founder and product builder working across education technology, student innovation programs, interface design, automation, and early health-tech prototypes.',
  headline:
    'Student founder building learning products, innovation programs, playful interfaces, and useful systems.',
  location: 'Delhi, India',
  school: 'Bal Bharati Public School, Pitampura',
  email: 'tanishqaggarwal.work@gmail.com',
  linkedin: 'https://www.linkedin.com/in/tanishq-aggarwal-/',
  github: 'https://github.com/tanishqagg-dev',
  sameAs: [
    'https://www.linkedin.com/in/tanishq-aggarwal-/',
    'https://github.com/tanishqagg-dev',
  ],
  knowsAbout: [
    'Education technology',
    'Student innovation programs',
    'Product design',
    'Game mechanics',
    'AI-assisted workflows',
    'Automation systems',
    'Health-tech prototyping',
  ],
  images: {
    square: '/assets/seo/tanishq-aggarwal-student-founder-1x1.jpg',
    fourThree: '/assets/seo/tanishq-aggarwal-product-builder-4x3.jpg',
    wide: '/assets/seo/tanishq-aggarwal-portfolio-16x9.jpg',
    openGraph: '/assets/seo/tanishq-aggarwal-open-graph.jpg',
  },
}

export const claimRegistry = {
  studentFounder: {
    id: 'student-founder',
    category: 'role',
    wording: 'Class 12 student founder based in Delhi, India.',
    evidence: 'private',
    proofLabel: 'School and identity documentation held privately',
    verifiedAt: LAST_UPDATED,
  },
  topperlyFounder: {
    id: 'topperly-founder',
    category: 'role',
    wording: 'Founder and CEO of Topperly.',
    evidence: 'private',
    proofLabel: 'Founder documentation held privately',
    verifiedAt: LAST_UPDATED,
  },
  gridCofounder: {
    id: 'grid-cofounder',
    category: 'role',
    wording: 'Co-founder and CTO of Project GRID.',
    evidence: 'private',
    proofLabel: 'Organization records held privately',
    verifiedAt: LAST_UPDATED,
  },
  gridParticipants: {
    id: 'aurora-devpost-participants',
    category: 'impact',
    wording: 'Aurora Global Hackathon publicly lists 264 participants on Devpost.',
    evidence: 'public',
    href: 'https://aurora-global-hackathon-grid.devpost.com/',
    proofLabel: 'Aurora Global Hackathon on Devpost',
    verifiedAt: LAST_UPDATED,
  },
  gridFormat: {
    id: 'aurora-format',
    category: 'program',
    wording:
      'Aurora used a multi-stage format with four tracks, a 200-team shortlist, and a top-20 finalist round.',
    evidence: 'public',
    href: 'https://aurora.projectgrid.org/',
    proofLabel: 'Official Aurora program site',
    verifiedAt: LAST_UPDATED,
  },
  gridPartners: {
    id: 'aurora-partners',
    category: 'partner',
    wording:
      'The official Aurora site names Apple and Featherless AI as program partners.',
    evidence: 'public',
    href: 'https://aurora.projectgrid.org/',
    proofLabel: 'Official Aurora partners section',
    verifiedAt: LAST_UPDATED,
  },
  metamorphosisRole: {
    id: 'metamorphosis-role',
    category: 'role',
    wording:
      'Organizing-team member for Metamorphosis, with Project GRID participating in outreach work.',
    evidence: 'private',
    proofLabel: 'Organizing and outreach documentation held privately',
    verifiedAt: LAST_UPDATED,
  },
  aestrumCofounder: {
    id: 'aestrum-cofounder',
    category: 'role',
    wording: 'Co-founder and CTO of Aestrum.',
    evidence: 'private',
    proofLabel: 'Founder documentation held privately',
    verifiedAt: LAST_UPDATED,
  },
  oroscanRole: {
    id: 'oroscan-role',
    category: 'role',
    wording: 'Founding member and co-developer of the Oroscan prototype.',
    evidence: 'private',
    proofLabel: 'Project documentation held privately',
    verifiedAt: LAST_UPDATED,
  },
  oroscanTesting: {
    id: 'oroscan-testing',
    category: 'project',
    wording:
      'The Oroscan prototype was explored in a hospital-testing context; no clinical efficacy claim is made.',
    evidence: 'private',
    proofLabel: 'Testing documentation held privately',
    verifiedAt: LAST_UPDATED,
  },
  changemakerWinner: {
    id: 'young-changemaker-winner',
    category: 'award',
    wording: 'Winner, Young Changemaker Bootcamp Season 6 at IIT Delhi.',
    evidence: 'private',
    proofLabel: 'Award documentation held privately',
    verifiedAt: LAST_UPDATED,
  },
  cesRunnerUp: {
    id: 'ces-runner-up',
    category: 'award',
    wording: 'Runner-up, CES BBPS Hackathon 2.0.',
    evidence: 'private',
    proofLabel: 'Award documentation held privately',
    verifiedAt: LAST_UPDATED,
  },
  pwsatScholarship: {
    id: 'pwsat-scholarship',
    category: 'award',
    wording: 'PWSAT scholarship recipient.',
    evidence: 'private',
    proofLabel: 'Scholarship documentation held privately',
    verifiedAt: LAST_UPDATED,
  },
}

export const profileSections = {
  profile: [
    {
      label: 'Student founder',
      text: 'I build from inside the student world I want to improve. School is not background context; it is where I see the friction, test ideas, and learn which features survive real pressure.',
    },
    {
      label: 'Work style',
      text: 'I move between product direction, prototyping, interface design, program architecture, outreach, and automation. I like being close enough to the work to turn a rough thought into something people can use.',
    },
    {
      label: 'Design instinct',
      text: 'I care about systems that explain themselves. A product should make the next action obvious, reward progress, and still feel considered when the novelty wears off.',
    },
  ],
  interests: [
    {
      label: 'Making things since Scratch',
      text: 'Scratch games taught me to think in sprites, states, scenes, loops, and instant feedback. That playful logic still shapes how I build products and explain complicated systems.',
    },
    {
      label: 'Game-dev brain',
      text: 'I am drawn to progression, constraints, scoring, pacing, and tiny interactions. Good products also need rhythm, reward, and a reason to continue.',
    },
    {
      label: 'Student learning systems',
      text: 'I keep returning to the messy reality of planning, practice, revision, resources, question banks, mock papers, and daily academic execution.',
    },
    {
      label: 'Youth innovation',
      text: 'I like environments where students build, pitch, get judged, receive feedback, and face enough execution pressure to discover whether an idea is real.',
    },
    {
      label: 'AI as a working layer',
      text: 'I use AI for research, interface exploration, automation, content systems, and implementation speed. It is useful when it improves the workflow, not when it is only a label.',
    },
    {
      label: 'Visual product storytelling',
      text: 'I enjoy turning a product or program into a page, demo, graphic, or interaction that makes its logic legible quickly without flattening the details.',
    },
  ],
  skills: [
    'Product direction',
    'Full-stack prototyping',
    'Interface and UX design',
    'Creative coding',
    'Scratch and game prototyping',
    'Game mechanics and progression design',
    'Program architecture',
    'Hackathon and challenge design',
    'Judging and evaluation flows',
    'AI-assisted execution',
    'Research synthesis',
    'Product copy',
    'Automation systems',
    'Operations cleanup',
    'Partnership outreach',
    'Community coordination',
    'Learning architecture',
    'Health-tech product thinking',
    'Founder-brand systems',
    'Evidence-led storytelling',
  ],
}

export const projects = [
  {
    slug: 'topperly',
    name: 'Topperly',
    role: 'Founder and CEO',
    status: 'Active product work',
    summary:
      'Topperly is a student-first learning system for turning academic pressure into a clearer loop of planning, practice, revision, resources, and mock testing.',
    problem:
      'Students rarely struggle because one isolated resource is missing. The harder problem is coordination: deciding what to study, locating useful material, practising at the right difficulty, revisiting mistakes, and knowing whether progress is real.',
    contribution:
      'I shaped the product from the student side of the problem. My role covers product direction, workflow design, interface decisions, prototyping, and deciding which ideas create useful daily behaviour instead of another overloaded study dashboard.',
    mechanics: [
      'A daily home layer that makes the next useful action visible.',
      'Chapter-aware practice and feedback rather than disconnected question lists.',
      'Revision routes that turn mistakes into work to revisit.',
      'Resources and mock-paper workflows designed around Class 12 pressure.',
      'Toppu as a conversational guide inside the learning loop.',
    ],
    decisions: [
      'Treat the product as a learning loop, not a pile of features.',
      'Design from actual student behaviour: delay, panic, forgetting, recovery, and momentum.',
      'Keep AI behind useful actions instead of making a chatbot the entire product.',
    ],
    outcomes: [
      'A coherent product direction spanning planning, practice, revision, resources, and mock testing.',
      'A working interactive Topperly OS interpretation inside this portfolio game.',
      'A stronger understanding of how student workflows break under real academic pressure.',
    ],
    claimIds: ['topperlyFounder'],
    externalUrl: 'https://topperly.app/',
    image: {
      source: '/assets/topperly-os/generated/topperly-os-wallpaper.png',
      src: '/assets/seo/topperly-case-study.jpg',
      webp: '/assets/seo/topperly-case-study.webp',
      width: 1600,
      height: 900,
      alt: 'Pixel-art Topperly OS workspace representing Tanishq Aggarwal’s student learning product',
      caption:
        'The portfolio translates Topperly into a playable operating system. It is an interpretive product scene, not a screenshot of the production application.',
    },
    secondaryImages: [],
    ogImage: '/assets/seo/topperly-by-tanishq-aggarwal.jpg',
  },
  {
    slug: 'project-grid',
    name: 'Project GRID',
    role: 'Co-founder and CTO',
    status: 'Student innovation initiative',
    summary:
      'Project GRID is a student-run innovation initiative that gives young builders structured programs, real problem statements, judging, technical direction, and a path beyond the pitch deck.',
    metaDescription:
      'How Tanishq Aggarwal helped shape Project GRID and Aurora through program architecture, technical planning, challenge design, judging, and outreach.',
    problem:
      'Many student innovation events generate excitement but provide little structure after the initial idea. Builders need clearer challenge framing, selection stages, technical expectations, feedback, and a credible reason to keep executing.',
    contribution:
      'My CTO role extends beyond code. I work across program architecture, technical planning, challenge structures, judging flows, outreach systems, collaborator communication, and the digital environments used to explain the program.',
    mechanics: [
      'Aurora Global Hackathon: a staged online build, prototype, and pitch program.',
      'Metamorphosis: organizing and outreach work around student innovation.',
      'Project Learn: practical community learning tied to making and problem discovery.',
      'GRID Community: peer-led momentum for student builders.',
      'Challenge planning based on clearer civic and community problem statements.',
    ],
    decisions: [
      'Use stages and explicit submission requirements to turn ambition into execution.',
      'Make judging criteria visible so students can build toward something concrete.',
      'Treat outreach, operations, technical systems, and program design as one product.',
    ],
    outcomes: [
      'Devpost publicly lists 264 participants for Aurora Global Hackathon.',
      'The official program describes four tracks, a 200-team shortlist, and 20 finalists.',
      'The official Aurora site names Apple and Featherless AI as program partners.',
    ],
    claimIds: [
      'gridCofounder',
      'gridParticipants',
      'gridFormat',
      'gridPartners',
      'metamorphosisRole',
    ],
    externalUrl: 'https://aurora.projectgrid.org/',
    image: {
      source: '/assets/grid-environment/grid-backstage-base.png',
      src: '/assets/seo/project-grid-case-study.jpg',
      webp: '/assets/seo/project-grid-case-study.webp',
      width: 1600,
      height: 900,
      alt: 'Pixel-art Project GRID planning room with a challenge wall, judging table, stage, and program controls',
      caption:
        'The Project GRID portfolio environment turns program architecture into a backstage control room: define the problem, route builders, judge work, then open the stage.',
    },
    secondaryImages: [],
    ogImage: '/assets/seo/project-grid-by-tanishq-aggarwal.jpg',
  },
  {
    slug: 'aestrum',
    name: 'Aestrum',
    role: 'Co-founder and CTO',
    status: 'Product and interface studio',
    summary:
      'Aestrum is product, interface, and automation work focused on making digital systems clearer, more intentional, and easier to trust.',
    problem:
      'A large amount of digital work technically functions but never becomes legible. The interface, copy, workflow, and underlying system are often treated as separate jobs, producing products that feel assembled instead of designed.',
    contribution:
      'I work across technical implementation and creative direction: shaping the interaction model, building the surface, tightening the story, and connecting automation or AI only where it improves the actual workflow.',
    mechanics: [
      'Product and portfolio interfaces with a strong information hierarchy.',
      'Automation flows that remove repeated manual work.',
      'AI-assisted research and execution systems.',
      'Rapid prototypes used to test visual and interaction directions.',
    ],
    decisions: [
      'Begin with the job and narrative, not a stock page template.',
      'Use motion to explain state or reward interaction rather than decorate empty space.',
      'Keep the technical system close to the interface so each can improve the other.',
    ],
    outcomes: [
      'A growing body of interface studies, automation concepts, and working web prototypes.',
      'A repeatable approach for moving from rough brief to designed, testable surface.',
      'The visual and interaction direction used across this portfolio.',
    ],
    claimIds: ['aestrumCofounder'],
    image: {
      source: '/assets/ta-spatial-product-lab.png',
      src: '/assets/seo/aestrum-case-study.jpg',
      webp: '/assets/seo/aestrum-case-study.webp',
      width: 1600,
      height: 900,
      alt: 'Aestrum spatial product interface study by Tanishq Aggarwal',
      caption:
        'An exploratory interface study used to test hierarchy, spatial composition, and product storytelling. The screens are design research, not production analytics.',
    },
    secondaryImages: [
      {
        source: '/assets/ta-dark-video-timeline.png',
        src: '/assets/seo/aestrum-interface-study.jpg',
        webp: '/assets/seo/aestrum-interface-study.webp',
        width: 1600,
        height: 900,
        alt: 'Dark Aestrum portfolio timeline and responsive interface study',
        caption:
          'A second visual direction exploring a darker system, timeline navigation, and responsive storytelling.',
      },
    ],
    ogImage: '/assets/seo/aestrum-by-tanishq-aggarwal.jpg',
  },
  {
    slug: 'oroscan',
    name: 'Oroscan',
    role: 'Founding member and co-developer',
    status: 'Early health-tech prototype',
    summary:
      'Oroscan is an early oral-screening prototype that introduced me to clinical-context constraints, careful claims, and the difference between a compelling demo and validated healthcare technology.',
    metaDescription:
      'How Tanishq Aggarwal contributed to Oroscan, an early oral-screening prototype, while learning to design carefully around clinical context and claims.',
    problem:
      'Screening workflows need to be understandable, testable, and careful about uncertainty. A health-tech prototype must communicate what it can support without presenting an experimental result as a diagnosis.',
    contribution:
      'I contributed as a founding member and co-developer, working on early product and prototype thinking. The most important lesson was not to overstate what a prototype proves, especially when the context is healthcare.',
    mechanics: [
      'An early screening-oriented workflow rather than a public diagnostic claim.',
      'Product thinking around image capture, review, and clinical context.',
      'Testing conversations used to identify workflow and communication constraints.',
    ],
    decisions: [
      'Describe the work as a prototype and avoid clinical efficacy language.',
      'Separate technical possibility from medical validation.',
      'Treat hospital-context feedback as a learning signal, not certification.',
    ],
    outcomes: [
      'Experience designing more carefully around risk, uncertainty, and sensitive claims.',
      'A prototype direction connected to oral-screening workflows.',
      'A clearer standard for how health-tech work should be presented publicly.',
    ],
    claimIds: ['oroscanRole', 'oroscanTesting'],
    image: {
      source: '/assets/imagegen-game/animated-svg/room-oroscan-health-lab.svg',
      src: '/assets/seo/oroscan-case-study.jpg',
      webp: '/assets/seo/oroscan-case-study.webp',
      width: 1600,
      height: 900,
      alt: 'Pixel-art Oroscan health lab representing Tanishq Aggarwal’s early oral-screening prototype work',
      caption:
        'A portfolio illustration of the Oroscan project space. It communicates the health-tech context without presenting the artwork as a clinical device.',
    },
    secondaryImages: [],
    ogImage: '/assets/seo/oroscan-by-tanishq-aggarwal.jpg',
  },
]

export const notes = [
  {
    slug: 'designing-topperly-from-inside-the-student-workflow',
    title: 'Designing Topperly from inside the student workflow',
    seoTitle: 'Designing Topperly Around Student Workflows | Tanishq',
    summary:
      'Why the most useful learning product decisions start with the coordination problems students face every day, not with a longer feature list.',
    datePublished: LAST_UPDATED,
    relatedProject: 'topperly',
    image: '/assets/seo/topperly-by-tanishq-aggarwal.jpg',
    sections: [
      {
        heading: 'The real problem is coordination',
        paragraphs: [
          'When I describe Topperly, it is tempting to list practice, revision, resources, mock papers, and AI. That list is accurate but it misses the reason I care about the product. The student problem is usually not the complete absence of content. It is the daily coordination failure between knowing what matters, finding the right material, starting on time, noticing mistakes, and returning before the exam turns everything urgent.',
          'I experience that problem directly as a Class 12 student. That proximity is useful because weak ideas become obvious quickly. A feature can look impressive in a presentation and still be useless at 11:30 PM when a student needs one clear next action. My product standard is therefore behavioural: does the system reduce uncertainty, make useful work easier to begin, and help the student recover after falling behind?',
        ],
      },
      {
        heading: 'Build a loop, not a dashboard',
        paragraphs: [
          'The strongest Topperly direction is a loop. The home surface identifies the next useful action. Practice produces feedback. Mistakes create revision work. Revision changes what should happen next. Mock tests reveal whether the loop is working. Resources support each step without becoming the whole product. AI can help explain, route, and adapt, but it should remain inside that system rather than replace it with an open-ended chat box.',
          'This changes interface decisions. Progress is not decorative. A score should tell the student what to repair. A missed question should not disappear into history. A plan should respond to what actually happened. Designing this way is slower than collecting features, but it creates a product with a point of view: learning improves when the system preserves context between actions.',
        ],
      },
    ],
  },
  {
    slug: 'what-project-grid-taught-me-about-student-programs',
    title: 'What Project GRID taught me about student builder programs',
    seoTitle: 'What Project GRID Taught Me | Tanishq Aggarwal',
    summary:
      'A student innovation program becomes credible when its stages, expectations, judging, and follow-through are designed as one system.',
    datePublished: LAST_UPDATED,
    relatedProject: 'project-grid',
    image: '/assets/seo/project-grid-by-tanishq-aggarwal.jpg',
    sections: [
      {
        heading: 'An event is also a product',
        paragraphs: [
          'Project GRID changed how I think about events. A hackathon is not only a date, a theme, and a registration form. It is a product with users moving through uncertain states. Students need to understand the problem, know what is expected, find teammates or support, submit the right evidence, receive credible evaluation, and see a path after the final pitch. If any stage is vague, motivation leaks out of the system.',
          'My CTO role therefore reaches beyond software. It includes challenge framing, submission mechanics, judging criteria, communications, outreach, digital surfaces, and the operational details that keep a program moving. Those parts cannot be designed independently. The website sets an expectation that the judging process must fulfil. The challenge brief affects the mentors needed. The submission format changes what judges can evaluate fairly.',
        ],
      },
      {
        heading: 'Pressure needs structure',
        paragraphs: [
          'Students often benefit from real deadlines and public evaluation, but pressure without structure mostly creates confusion. Aurora used staged progression to make the next level concrete: move from an idea to a prototype, then communicate the work in a live finalist setting. Public program materials describe four tracks, a 200-team shortlist, and 20 finalists, while Devpost lists 264 participants. Those numbers matter less to me than the mechanism behind them.',
          'The larger lesson is that credibility comes from visible rules and follow-through. Builders should know how work will be assessed. Judges need criteria that separate novelty, feasibility, design, execution, and impact. Partners need a clear role. Organizers need systems that survive last-minute changes. Designing all of that made program architecture feel much closer to product design than event management.',
        ],
      },
    ],
  },
  {
    slug: 'why-game-mechanics-influence-my-product-design',
    title: 'Why game mechanics influence my product design',
    seoTitle: 'Game Mechanics in My Product Design | Tanishq Aggarwal',
    summary:
      'Progression, feedback, pacing, and playful reactions can make serious products easier to understand without turning them into gimmicks.',
    datePublished: LAST_UPDATED,
    relatedProject: 'aestrum',
    image: '/assets/seo/aestrum-by-tanishq-aggarwal.jpg',
    sections: [
      {
        heading: 'Scratch was product training',
        paragraphs: [
          'I started making things through Scratch-style logic: a sprite has a state, an action changes the state, the environment reacts, and the player immediately sees the result. That taught me something I still use in serious interface work. A person should understand what their action changed. Progress should be visible. The next possibility should arrive at the right time. A system becomes easier to learn when feedback is built into the interaction rather than explained in a paragraph.',
          'This does not mean adding points and badges to everything. Gamification becomes shallow when the reward is detached from the real job. The useful ideas are more fundamental: progression, constraints, pacing, challenge, recovery, and surprise. A revision system can reveal a repaired weak area. A portfolio can let someone walk through the projects. A complex workflow can become a sequence of understandable states rather than one intimidating screen.',
        ],
      },
      {
        heading: 'Playfulness needs restraint',
        paragraphs: [
          'The pixel character in this portfolio is memorable because it belongs to the experience. It walks, jumps, opens project worlds, and turns browsing into discovery. The searchable profile pages are quieter because their job is different: make facts, roles, and proof legible. Good design does not apply one visual trick everywhere. It chooses the right level of play for the task.',
          'My favourite microinteractions are small acts of acknowledgement: an object responds when touched, an animation resolves when work is complete, or a route becomes available after the visitor learns something. These moments create personality, but they also explain cause and effect. The standard is simple: if an interaction does not improve understanding, reward a meaningful action, or express the product’s character, it probably does not need to move.',
        ],
      },
    ],
  },
  {
    slug: 'turning-founder-chaos-into-systems',
    title: 'Turning founder chaos into systems',
    seoTitle: 'Turning Founder Chaos into Systems | Tanishq Aggarwal',
    summary:
      'How I move from scattered ideas, outreach threads, screenshots, and feature lists toward a system that can actually ship.',
    datePublished: LAST_UPDATED,
    relatedProject: 'aestrum',
    image: '/assets/seo/tanishq-aggarwal-open-graph.jpg',
    sections: [
      {
        heading: 'Mess is a signal, not a strategy',
        paragraphs: [
          'Early work rarely arrives as a clean brief. It arrives as screenshots, messages, feature wishes, half-written documents, partner conversations, and a strong feeling that something should exist. I enjoy that stage, but I do not romanticize it. Founder chaos is useful only until it reveals the real decisions. After that, the job is to create a structure that other people can understand and that I can continue executing without rebuilding the context every morning.',
          'I usually begin by separating facts, assumptions, promises, and ideas. Facts need sources. Assumptions need tests. Promises need owners and dates. Ideas need a reason to survive. That sorting process is product work, operations work, and storytelling at the same time. It exposes contradictions early: a feature without a user, a partner claim without proof, a page with no action, or an automation that makes a broken workflow faster.',
        ],
      },
      {
        heading: 'Make the next action visible',
        paragraphs: [
          'A useful system does not need to feel bureaucratic. It needs to preserve context and make the next action obvious. For a product, that may mean a small backlog tied to user outcomes. For a program, it may mean a stage map connecting outreach, submissions, judging, and follow-up. For a public portfolio, it means keeping claims, sources, images, metadata, and visible copy in one registry so they cannot quietly disagree.',
          'This is also how I use AI. It can compress research, compare drafts, generate implementation paths, or help transform repetitive work into a pipeline. It cannot decide what should be true, what is defensible, or what deserves attention. I want AI inside a clear system with human judgment at the boundaries. Speed matters, but speed becomes leverage only when the direction is coherent.',
        ],
      },
    ],
  },
]

export const routeDefinitions = [
  {
    path: '/',
    kind: 'home',
    title: 'Tanishq Aggarwal | Student Founder & Product Builder',
    description:
      'Official portfolio of Tanishq Aggarwal, a Delhi-based student founder building Topperly, Project GRID, Aestrum, and early health-tech prototypes.',
    image: person.images.openGraph,
    changefreq: 'weekly',
    priority: 1,
  },
  {
    path: '/about/tanishq-aggarwal/',
    kind: 'about',
    title: 'About Tanishq Aggarwal | Student Founder in Delhi',
    description:
      'Biography, interests, skills, education, verified roles, and official profiles for Tanishq Aggarwal, student founder and product builder in Delhi.',
    image: person.images.wide,
    changefreq: 'monthly',
    priority: 0.9,
  },
  ...projects.map((project) => ({
    path: `/projects/${project.slug}/`,
    kind: 'project',
    slug: project.slug,
    title: `${project.name} by Tanishq Aggarwal | Project Case Study`,
    description: project.metaDescription || project.summary,
    image: project.ogImage,
    changefreq: 'monthly',
    priority: 0.8,
  })),
  {
    path: '/notes/',
    kind: 'notes',
    title: 'Build Notes by Tanishq Aggarwal',
    description:
      'First-person notes by Tanishq Aggarwal about education products, student programs, game mechanics, interface design, and founder systems.',
    image: person.images.openGraph,
    changefreq: 'monthly',
    priority: 0.7,
  },
  ...notes.map((note) => ({
    path: `/notes/${note.slug}/`,
    kind: 'note',
    slug: note.slug,
    title: note.seoTitle,
    description: note.summary,
    image: note.image,
    changefreq: 'yearly',
    priority: 0.6,
  })),
  {
    path: '/game/',
    kind: 'game',
    title: 'Play Tanishq Aggarwal’s Pixel Portfolio',
    description:
      'Explore an interactive pixel-art portfolio game featuring Tanishq Aggarwal’s projects and product worlds.',
    image: '/assets/seo/tanishq-aggarwal-pixel-portfolio.jpg',
    noindex: true,
  },
]

export function normalizePath(pathname = '/') {
  const clean = pathname.split('?')[0].split('#')[0]
  if (clean === '/') return '/'
  return `${clean.replace(/\/+$/, '')}/`
}

export function getRoute(pathname = '/') {
  const normalized = normalizePath(pathname)
  return routeDefinitions.find((route) => route.path === normalized) || null
}

export function getProject(slug) {
  return projects.find((project) => project.slug === slug)
}

export function getNote(slug) {
  return notes.find((note) => note.slug === slug)
}

export function absoluteUrl(path) {
  return path.startsWith('http') ? path : `${SITE_ORIGIN}${path}`
}

export function getClaims(ids = []) {
  return ids.map((id) => claimRegistry[id]).filter(Boolean)
}

function breadcrumbSchema(items) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  }
}

function imageObject({ path, width, height, caption, id, representative = false }) {
  return {
    '@type': 'ImageObject',
    '@id': `${absoluteUrl(path)}#${id}`,
    url: absoluteUrl(path),
    contentUrl: absoluteUrl(path),
    width,
    height,
    caption,
    creditText: 'Tanishq Aggarwal portfolio',
    copyrightNotice: 'Copyright 2026 Tanishq Aggarwal',
    representativeOfPage: representative,
  }
}

export function buildSchema(route) {
  const portraitImages = [
    imageObject({
      path: person.images.square,
      width: 1200,
      height: 1200,
      caption: 'Tanishq Aggarwal, student founder and product builder in Delhi',
      id: 'square-portrait',
      representative: true,
    }),
    imageObject({
      path: person.images.fourThree,
      width: 1200,
      height: 900,
      caption: 'Official profile portrait of Tanishq Aggarwal',
      id: 'four-three-portrait',
    }),
    imageObject({
      path: person.images.wide,
      width: 1600,
      height: 900,
      caption: 'Wide portfolio portrait of Tanishq Aggarwal',
      id: 'wide-portrait',
    }),
  ]
  const personSchema = {
    '@type': 'Person',
    '@id': PERSON_ID,
    name: person.name,
    url: `${SITE_ORIGIN}/about/tanishq-aggarwal/`,
    description: person.description,
    jobTitle: 'Student Founder and Product Builder',
    homeLocation: {
      '@type': 'Place',
      name: person.location,
    },
    affiliation: {
      '@type': 'EducationalOrganization',
      name: person.school,
    },
    image: portraitImages,
    sameAs: person.sameAs,
    knowsAbout: person.knowsAbout,
  }

  const websiteSchema = {
    '@type': 'WebSite',
    '@id': `${SITE_ORIGIN}/#website`,
    url: `${SITE_ORIGIN}/`,
    name: person.name,
    description: person.description,
    publisher: { '@id': PERSON_ID },
    inLanguage: 'en-IN',
  }

  const graph = [personSchema, websiteSchema]

  if (route.kind === 'home' || route.kind === 'about') {
    graph.push({
      '@type': 'ProfilePage',
      '@id': `${absoluteUrl(route.path)}#profile`,
      url: absoluteUrl(route.path),
      name: route.title,
      description: route.description,
      dateModified: LAST_UPDATED,
      mainEntity: { '@id': PERSON_ID },
      primaryImageOfPage: { '@id': portraitImages[route.kind === 'about' ? 1 : 2]['@id'] },
      isPartOf: { '@id': `${SITE_ORIGIN}/#website` },
    })
  }

  if (route.kind === 'about') {
    graph.push(
      breadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'About Tanishq Aggarwal', path: route.path },
      ]),
    )
  }

  if (route.kind === 'project') {
    const project = getProject(route.slug)
    const projectImage = imageObject({
      path: project.image.src,
      width: project.image.width,
      height: project.image.height,
      caption: project.image.caption,
      id: `${project.slug}-case-study-image`,
      representative: true,
    })
    graph.push(
      {
        '@type': 'CreativeWork',
        '@id': `${absoluteUrl(route.path)}#project`,
        url: absoluteUrl(route.path),
        name: project.name,
        headline: route.title,
        description: project.summary,
        creator: { '@id': PERSON_ID },
        contributor: { '@id': PERSON_ID },
        image: projectImage,
        dateModified: LAST_UPDATED,
        inLanguage: 'en-IN',
        mainEntityOfPage: absoluteUrl(route.path),
        ...(project.externalUrl ? { sameAs: project.externalUrl } : {}),
      },
      breadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Projects', path: '/#projects' },
        { name: project.name, path: route.path },
      ]),
    )
  }

  if (route.kind === 'notes') {
    graph.push({
      '@type': 'CollectionPage',
      '@id': `${absoluteUrl(route.path)}#notes`,
      url: absoluteUrl(route.path),
      name: route.title,
      description: route.description,
      author: { '@id': PERSON_ID },
      hasPart: notes.map((note) => ({
        '@type': 'Article',
        headline: note.title,
        url: `${SITE_ORIGIN}/notes/${note.slug}/`,
      })),
    })
  }

  if (route.kind === 'note') {
    const note = getNote(route.slug)
    const noteImage = imageObject({
      path: note.image,
      width: 1200,
      height: 630,
      caption: `${note.title}, written by Tanishq Aggarwal.`,
      id: `${note.slug}-image`,
      representative: true,
    })
    graph.push(
      {
        '@type': 'Article',
        '@id': `${absoluteUrl(route.path)}#article`,
        headline: note.title,
        description: note.summary,
        image: noteImage,
        datePublished: note.datePublished,
        dateModified: note.datePublished,
        author: { '@id': PERSON_ID },
        publisher: { '@id': PERSON_ID },
        mainEntityOfPage: absoluteUrl(route.path),
        inLanguage: 'en-IN',
      },
      breadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Build notes', path: '/notes/' },
        { name: note.title, path: route.path },
      ]),
    )
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  }
}
