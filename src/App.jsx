import { lazy, Suspense } from 'react'
import SeoSite, { NotFoundPage } from './SeoSite.jsx'
import { getRoute, person } from './content/siteContent.js'

const PixelPortfolioGame = lazy(() => import('./PixelPortfolioGame.jsx'))

const notFoundRoute = {
  path: '/404.html',
  kind: 'not-found',
  title: `Page not found | ${person.name}`,
  description: 'Return to the official portfolio of Tanishq Aggarwal.',
  image: person.images.openGraph,
  noindex: true,
}

function GameLoading() {
  return (
    <main
      style={{
        minHeight: '100dvh',
        display: 'grid',
        placeItems: 'center',
        background: '#07172b',
        color: '#ffffff',
        fontFamily: 'var(--mono)',
      }}
    >
      <p>Opening the pixel portfolio...</p>
    </main>
  )
}

function App({ initialPath }) {
  const pathname = initialPath || (typeof window !== 'undefined' ? window.location.pathname : '/')
  const route = getRoute(pathname)

  if (route?.kind === 'game') {
    return (
      <Suspense fallback={<GameLoading />}>
        <PixelPortfolioGame />
      </Suspense>
    )
  }

  if (route) return <SeoSite route={route} />

  return <NotFoundPage route={notFoundRoute} />
}

export default App
