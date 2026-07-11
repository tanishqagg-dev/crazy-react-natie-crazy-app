import { useEffect } from 'react'
import './SeoSite.css'
import {
  LAST_UPDATED,
  SITE_ORIGIN,
  absoluteUrl,
  buildSchema,
  claimRegistry,
  getClaims,
  getNote,
  getProject,
  notes,
  person,
  profileSections,
  projects,
} from './content/siteContent.js'

const formatDate = (date) =>
  new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(`${date}T00:00:00+05:30`))

function setMeta(selector, attributes) {
  let element = document.head.querySelector(selector)
  if (!element) {
    element = document.createElement('meta')
    document.head.appendChild(element)
  }
  Object.entries(attributes).forEach(([key, value]) => element.setAttribute(key, value))
}

function ClientSeo({ route }) {
  useEffect(() => {
    const canonical = absoluteUrl(route.path)
    document.title = route.title
    setMeta('meta[name="description"]', { name: 'description', content: route.description })
    setMeta('meta[name="robots"]', {
      name: 'robots',
      content: route.noindex
        ? 'noindex, follow, max-image-preview:large'
        : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    })
    setMeta('meta[property="og:title"]', { property: 'og:title', content: route.title })
    setMeta('meta[property="og:description"]', {
      property: 'og:description',
      content: route.description,
    })
    setMeta('meta[property="og:url"]', { property: 'og:url', content: canonical })
    setMeta('meta[property="og:image"]', {
      property: 'og:image',
      content: absoluteUrl(route.image),
    })
    setMeta('meta[name="twitter:title"]', { name: 'twitter:title', content: route.title })
    setMeta('meta[name="twitter:description"]', {
      name: 'twitter:description',
      content: route.description,
    })
    setMeta('meta[name="twitter:image"]', {
      name: 'twitter:image',
      content: absoluteUrl(route.image),
    })

    let canonicalLink = document.head.querySelector('link[rel="canonical"]')
    if (!canonicalLink) {
      canonicalLink = document.createElement('link')
      canonicalLink.rel = 'canonical'
      document.head.appendChild(canonicalLink)
    }
    canonicalLink.href = canonical

    let jsonLd = document.head.querySelector('script[data-route-schema]')
    if (!jsonLd) {
      jsonLd = document.createElement('script')
      jsonLd.type = 'application/ld+json'
      jsonLd.dataset.routeSchema = 'true'
      document.head.appendChild(jsonLd)
    }
    jsonLd.textContent = JSON.stringify(buildSchema(route))
  }, [route])

  return null
}

function SiteHeader() {
  return (
    <header className="site-header">
      <a className="site-wordmark" href="/" aria-label="Tanishq Aggarwal home">
        <span>TA</span>
        <strong>Tanishq Aggarwal</strong>
      </a>
      <nav aria-label="Primary navigation">
        <a href="/#projects">Projects</a>
        <a href="/about/tanishq-aggarwal/">Profile</a>
        <a href="/notes/">Notes</a>
        <a className="game-link" href="/game/">Play</a>
      </nav>
    </header>
  )
}

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div>
        <strong>Tanishq Aggarwal</strong>
        <p>Student founder and product builder in Delhi.</p>
      </div>
      <div className="footer-links">
        <a href={`mailto:${person.email}`}>Email</a>
        <a href={person.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        <a href={person.github} target="_blank" rel="noreferrer">GitHub</a>
      </div>
      <p className="footer-meta">Last updated {formatDate(LAST_UPDATED)}</p>
    </footer>
  )
}

function SiteShell({ route, children }) {
  return (
    <div className="seo-site">
      <ClientSeo route={route} />
      <SiteHeader />
      {children}
      <SiteFooter />
    </div>
  )
}

function PortraitPicture({ variant = 'wide', className = '', priority = false }) {
  const isSquare = variant === 'square'
  const isFourThree = variant === 'fourThree'
  const baseName = isSquare
    ? 'tanishq-aggarwal-student-founder-1x1'
    : isFourThree
      ? 'tanishq-aggarwal-product-builder-4x3'
      : 'tanishq-aggarwal-portfolio-16x9'
  const dimensions = isSquare
    ? { width: 1200, height: 1200 }
    : isFourThree
      ? { width: 1200, height: 900 }
      : { width: 1600, height: 900 }

  return (
    <picture className={className}>
      <source
        type="image/avif"
        srcSet={`/assets/seo/${baseName}-400.avif 400w, /assets/seo/${baseName}-800.avif 800w, /assets/seo/${baseName}.avif ${dimensions.width}w`}
      />
      <source
        type="image/webp"
        srcSet={`/assets/seo/${baseName}-400.webp 400w, /assets/seo/${baseName}-800.webp 800w, /assets/seo/${baseName}.webp ${dimensions.width}w`}
      />
      <img
        src={`/assets/seo/${baseName}.jpg`}
        srcSet={`/assets/seo/${baseName}-400.jpg 400w, /assets/seo/${baseName}-800.jpg 800w, /assets/seo/${baseName}.jpg ${dimensions.width}w`}
        sizes={isSquare ? '(max-width: 720px) 92vw, 560px' : '100vw'}
        width={dimensions.width}
        height={dimensions.height}
        alt="Tanishq Aggarwal, student founder and product builder in Delhi"
        fetchPriority={priority ? 'high' : 'auto'}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
      />
    </picture>
  )
}

function SectionLabel({ children }) {
  return <p className="section-label">{children}</p>
}

function ProjectDirectory() {
  return (
    <div className="project-directory">
      {projects.map((project, index) => (
        <a href={`/projects/${project.slug}/`} className="project-directory__row" key={project.slug}>
          <span className="project-index">0{index + 1}</span>
          <span>
            <strong>{project.name}</strong>
            <small>{project.role}</small>
          </span>
          <p>{project.summary}</p>
          <span className="row-arrow" aria-hidden="true">↗</span>
        </a>
      ))}
    </div>
  )
}

function HomePage({ route }) {
  return (
    <SiteShell route={route}>
      <main>
        <section className="identity-hero" aria-labelledby="home-title">
          <PortraitPicture className="identity-hero__image" priority />
          <div className="identity-hero__shade" aria-hidden="true" />
          <div className="identity-hero__content">
            <SectionLabel>Official portfolio / Delhi, India</SectionLabel>
            <h1 id="home-title">Tanishq<br />Aggarwal</h1>
            <p>{person.headline}</p>
            <div className="hero-actions">
              <a className="primary-action" href="#projects">Explore projects</a>
              <a href="/game/">Enter the pixel portfolio</a>
            </div>
          </div>
          <p className="identity-hero__caption">
            Tanishq Aggarwal, Class 12 student founder and product builder.
          </p>
        </section>

        <section className="answer-band" aria-labelledby="identity-answer">
          <SectionLabel>Who is Tanishq Aggarwal?</SectionLabel>
          <div>
            <h2 id="identity-answer">A student building from inside the problem.</h2>
            <p>{person.description}</p>
            <a className="text-link" href="/about/tanishq-aggarwal/">Read the full profile</a>
          </div>
        </section>

        <section className="projects-band" id="projects" aria-labelledby="projects-title">
          <div className="section-heading">
            <SectionLabel>Selected work</SectionLabel>
            <h2 id="projects-title">Four systems. Four different kinds of pressure.</h2>
          </div>
          <ProjectDirectory />
        </section>

        <section className="proof-band" aria-labelledby="proof-title">
          <div className="section-heading">
            <SectionLabel>Selected proof</SectionLabel>
            <h2 id="proof-title">Claims stay attached to evidence.</h2>
          </div>
          <div className="proof-lines">
            {['gridParticipants', 'gridFormat', 'changemakerWinner', 'cesRunnerUp'].map((id) => {
              const claim = claimRegistry[id]
              return (
                <div className="proof-line" key={id}>
                  <strong>{claim.category}</strong>
                  <p>{claim.wording}</p>
                  {claim.href ? (
                    <a href={claim.href} target="_blank" rel="noreferrer">Public source</a>
                  ) : (
                    <span>Private documentation</span>
                  )}
                </div>
              )
            })}
          </div>
        </section>

        <section className="notes-band" aria-labelledby="notes-title">
          <div className="section-heading">
            <SectionLabel>Build notes</SectionLabel>
            <h2 id="notes-title">How I think while making things.</h2>
          </div>
          <div className="notes-list">
            {notes.slice(0, 3).map((note) => (
              <a href={`/notes/${note.slug}/`} key={note.slug}>
                <time dateTime={note.datePublished}>{formatDate(note.datePublished)}</time>
                <strong>{note.title}</strong>
                <p>{note.summary}</p>
              </a>
            ))}
          </div>
          <a className="text-link" href="/notes/">View all build notes</a>
        </section>

        <section className="game-invitation" aria-label="Interactive portfolio">
          <div>
            <SectionLabel>The memorable version</SectionLabel>
            <h2>The facts are here. The worlds are in the game.</h2>
          </div>
          <a className="primary-action" href="/game/">Play the portfolio</a>
        </section>
      </main>
    </SiteShell>
  )
}

function AboutPage({ route }) {
  const evidence = [
    'studentFounder',
    'topperlyFounder',
    'gridCofounder',
    'aestrumCofounder',
    'oroscanRole',
    'changemakerWinner',
    'cesRunnerUp',
    'pwsatScholarship',
  ].map((id) => claimRegistry[id])

  return (
    <SiteShell route={route}>
      <main className="document-page">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <a href="/">Home</a><span>/</span><span>Profile</span>
        </nav>

        <header className="document-intro">
          <SectionLabel>Definitive profile</SectionLabel>
          <h1>About Tanishq Aggarwal</h1>
          <p>{person.description}</p>
        </header>

        <figure className="profile-portrait">
          <PortraitPicture variant="fourThree" priority />
          <figcaption>
            Tanishq Aggarwal is a Class 12 student at {person.school} and a student founder based in {person.location}.
          </figcaption>
        </figure>

        <section className="document-section" aria-labelledby="profile-title">
          <SectionLabel>Profile</SectionLabel>
          <div>
            <h2 id="profile-title">Building, learning, and explaining the work.</h2>
            <div className="prose-stack">
              {profileSections.profile.map((item) => (
                <article key={item.label}>
                  <h3>{item.label}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="document-section" aria-labelledby="interests-title">
          <SectionLabel>Interests</SectionLabel>
          <div>
            <h2 id="interests-title">The ideas I keep returning to.</h2>
            <div className="prose-stack two-column">
              {profileSections.interests.map((item) => (
                <article key={item.label}>
                  <h3>{item.label}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="document-section" aria-labelledby="skills-title">
          <SectionLabel>Skills</SectionLabel>
          <div>
            <h2 id="skills-title">Capabilities demonstrated across the portfolio.</h2>
            <ol className="skills-index">
              {profileSections.skills.map((skill, index) => (
                <li key={skill}><span>{String(index + 1).padStart(2, '0')}</span>{skill}</li>
              ))}
            </ol>
          </div>
        </section>

        <section className="document-section" aria-labelledby="evidence-title">
          <SectionLabel>Evidence registry</SectionLabel>
          <div>
            <h2 id="evidence-title">What is claimed and how it is supported.</h2>
            <div className="evidence-table">
              {evidence.map((claim) => (
                <div key={claim.id}>
                  <span>{claim.category}</span>
                  <p>{claim.wording}</p>
                  {claim.href ? (
                    <a href={claim.href} target="_blank" rel="noreferrer">View public source</a>
                  ) : (
                    <small>{claim.proofLabel}</small>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="document-section" aria-labelledby="official-title">
          <SectionLabel>Official identity</SectionLabel>
          <div>
            <h2 id="official-title">Use these profiles to identify the right Tanishq Aggarwal.</h2>
            <div className="official-links">
              <a href={person.linkedin} target="_blank" rel="noreferrer"><strong>LinkedIn</strong><span>Professional profile</span></a>
              <a href={person.github} target="_blank" rel="noreferrer"><strong>GitHub</strong><span>Public code profile</span></a>
              <a href={`mailto:${person.email}`}><strong>Email</strong><span>{person.email}</span></a>
            </div>
          </div>
        </section>
      </main>
    </SiteShell>
  )
}

function EvidenceList({ claimIds }) {
  const claims = getClaims(claimIds)
  return (
    <div className="evidence-table">
      {claims.map((claim) => (
        <div key={claim.id}>
          <span>{claim.evidence === 'public' ? 'Public source' : 'Private proof'}</span>
          <p>{claim.wording}</p>
          {claim.href ? (
            <a href={claim.href} target="_blank" rel="noreferrer">Open evidence</a>
          ) : (
            <small>{claim.proofLabel}</small>
          )}
        </div>
      ))}
    </div>
  )
}

function ProjectPage({ route }) {
  const project = getProject(route.slug)
  const currentIndex = projects.findIndex((item) => item.slug === project.slug)
  const nextProject = projects[(currentIndex + 1) % projects.length]

  return (
    <SiteShell route={route}>
      <main className="case-page">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <a href="/">Home</a><span>/</span><a href="/#projects">Projects</a><span>/</span><span>{project.name}</span>
        </nav>

        <header className="case-header">
          <div>
            <SectionLabel>{project.status}</SectionLabel>
            <h1>{project.name}</h1>
          </div>
          <div>
            <strong>{project.role}</strong>
            <p>{project.summary}</p>
            {project.externalUrl ? (
              <a className="text-link" href={project.externalUrl} target="_blank" rel="noreferrer">Visit official project</a>
            ) : null}
          </div>
        </header>

        <figure className={`case-hero case-hero--${project.slug}`}>
          <picture>
            <source srcSet={project.image.webp} type="image/webp" />
            <img
              src={project.image.src}
              width={project.image.width}
              height={project.image.height}
              alt={project.image.alt}
              fetchPriority="high"
            />
          </picture>
          <figcaption>{project.image.caption}</figcaption>
        </figure>

        <section className="case-section" aria-labelledby="problem-title">
          <SectionLabel>01 / Problem</SectionLabel>
          <div><h2 id="problem-title">What needed to change</h2><p>{project.problem}</p></div>
        </section>

        <section className="case-section" aria-labelledby="role-title">
          <SectionLabel>02 / My role</SectionLabel>
          <div><h2 id="role-title">What I personally did</h2><p>{project.contribution}</p></div>
        </section>

        <section className="case-section" aria-labelledby="mechanics-title">
          <SectionLabel>03 / Mechanics</SectionLabel>
          <div>
            <h2 id="mechanics-title">How the system works</h2>
            <ol className="numbered-lines">
              {project.mechanics.map((item, index) => <li key={item}><span>0{index + 1}</span>{item}</li>)}
            </ol>
          </div>
        </section>

        <section className="case-section" aria-labelledby="decisions-title">
          <SectionLabel>04 / Decisions</SectionLabel>
          <div>
            <h2 id="decisions-title">The product judgment</h2>
            <ul className="statement-list">{project.decisions.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
        </section>

        {project.secondaryImages.map((image) => (
          <figure className="case-secondary" key={image.src}>
            <picture>
              <source srcSet={image.webp} type="image/webp" />
              <img src={image.src} width={image.width} height={image.height} alt={image.alt} loading="lazy" decoding="async" />
            </picture>
            <figcaption>{image.caption}</figcaption>
          </figure>
        ))}

        <section className="case-section" aria-labelledby="outcomes-title">
          <SectionLabel>05 / Outcomes</SectionLabel>
          <div>
            <h2 id="outcomes-title">What exists now</h2>
            <ul className="statement-list">{project.outcomes.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
        </section>

        <section className="case-section" aria-labelledby="sources-title">
          <SectionLabel>06 / Sources</SectionLabel>
          <div>
            <h2 id="sources-title">Proof and claim boundaries</h2>
            <p className="section-lede">Public links are attached directly. Private records are identified but never exposed through the site.</p>
            <EvidenceList claimIds={project.claimIds} />
          </div>
        </section>

        <aside className="next-case">
          <SectionLabel>Next project</SectionLabel>
          <a href={`/projects/${nextProject.slug}/`}><strong>{nextProject.name}</strong><span>Read case study ↗</span></a>
        </aside>
      </main>
    </SiteShell>
  )
}

function NotesPage({ route }) {
  return (
    <SiteShell route={route}>
      <main className="document-page">
        <nav className="breadcrumbs" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><span>Build notes</span></nav>
        <header className="document-intro">
          <SectionLabel>First-person field notes</SectionLabel>
          <h1>Build notes</h1>
          <p>Product decisions, program mechanics, game-design instincts, and the systems behind the public work.</p>
        </header>
        <div className="notes-archive">
          {notes.map((note, index) => (
            <a href={`/notes/${note.slug}/`} key={note.slug}>
              <span>0{index + 1}</span>
              <div><time dateTime={note.datePublished}>{formatDate(note.datePublished)}</time><h2>{note.title}</h2><p>{note.summary}</p></div>
              <i aria-hidden="true">↗</i>
            </a>
          ))}
        </div>
      </main>
    </SiteShell>
  )
}

function NotePage({ route }) {
  const note = getNote(route.slug)
  const project = getProject(note.relatedProject)
  return (
    <SiteShell route={route}>
      <main className="article-page">
        <nav className="breadcrumbs" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><a href="/notes/">Build notes</a><span>/</span><span>{note.title}</span></nav>
        <article>
          <header className="article-header">
            <SectionLabel>Build note / {formatDate(note.datePublished)}</SectionLabel>
            <h1>{note.title}</h1>
            <p>{note.summary}</p>
            <div className="byline"><strong>By Tanishq Aggarwal</strong><span>Student founder and product builder</span></div>
          </header>
          <figure className="article-image">
            <img src={note.image} width="1200" height="630" alt={`${note.title}, a build note by Tanishq Aggarwal`} fetchPriority="high" />
          </figure>
          <div className="article-body">
            {note.sections.map((section) => (
              <section key={section.heading}>
                <h2>{section.heading}</h2>
                {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </section>
            ))}
          </div>
          <footer className="article-related">
            <SectionLabel>Related project</SectionLabel>
            <a href={`/projects/${project.slug}/`}><strong>{project.name}</strong><span>{project.summary}</span></a>
          </footer>
        </article>
      </main>
    </SiteShell>
  )
}

export function NotFoundPage({ route }) {
  return (
    <SiteShell route={route}>
      <main className="not-found">
        <SectionLabel>404 / Route not found</SectionLabel>
        <h1>This room does not exist.</h1>
        <p>The profile, project files, and game portal are still one step away.</p>
        <div className="hero-actions"><a className="primary-action" href="/">Return home</a><a href="/game/">Enter the game</a></div>
      </main>
    </SiteShell>
  )
}

export default function SeoSite({ route }) {
  if (route.kind === 'home') return <HomePage route={route} />
  if (route.kind === 'about') return <AboutPage route={route} />
  if (route.kind === 'project') return <ProjectPage route={route} />
  if (route.kind === 'notes') return <NotesPage route={route} />
  if (route.kind === 'note') return <NotePage route={route} />
  return null
}

export { SITE_ORIGIN }
