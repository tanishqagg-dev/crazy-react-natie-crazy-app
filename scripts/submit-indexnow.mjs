import { SITE_ORIGIN, routeDefinitions } from '../src/content/siteContent.js'

const key = '438984dd2788b1cf76ff838fc980fa2f'
const host = new URL(SITE_ORIGIN).host
const urlList = routeDefinitions
  .filter((route) => !route.noindex)
  .map((route) => `${SITE_ORIGIN}${route.path}`)

const response = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'content-type': 'application/json; charset=utf-8' },
  body: JSON.stringify({
    host,
    key,
    keyLocation: `${SITE_ORIGIN}/${key}.txt`,
    urlList,
  }),
})

if (!response.ok) {
  throw new Error(`IndexNow submission failed: ${response.status} ${await response.text()}`)
}

console.log(`Submitted ${urlList.length} canonical URLs to IndexNow (${response.status}).`)
