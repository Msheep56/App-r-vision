// Service worker: makes the app usable offline.
// Strategy: network-first, falling back to the cache. Every successful GET
// refreshes the cache, so the app updates implicitly whenever the network is
// available and keeps working with the last known version when it is not.

const CACHE = 'studymaster-payant-v43'

// Files fetched at install time so the app works offline right after the first visit.
const PRECACHE = [
  './',
  './index.html',
  './manifest.json',
  './favicon.ico',
  './favicon-pro.ico',
  './icon-192x192.png',
  './icon-512x512.png',
  './icon-pro-192x192.png',
  './icon-pro-512x512.png',
  './logo.png',
  './core.css',
  './core.js',
  './flashcards/',
  './flashcards/index.js',
  './flashcards/decks.js',
  './fiches/',
  './fiches/index.js',
  './fiches/preloaded.js',
  './compte-a-rebours/',
  './compte-a-rebours/index.js',
  './planificateur/',
  './planificateur/index.js',
  './quiz/',
  './quiz/index.js',
  './defi/',
  './defi/index.js',
  './statistiques/',
  './statistiques/index.js',
  './dons/',
  './dons/index.js',
  './feedback/',
  './feedback/index.js',
  'https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4',
  'https://unpkg.com/alpinejs'
]

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE)
      // cache: 'reload' force le réseau pour ne pas précacher une ancienne version,
      // et un échec sur un fichier (ex. CDN) ne bloque pas l'installation.
      .then((cache) => Promise.all(PRECACHE.map((url) =>
        cache.add(new Request(url, { cache: 'reload' })).catch(() => null)
      )))
      .then(() => self.skipWaiting())
  )
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE && key.startsWith('studymaster-payant-')).map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  )
})

self.addEventListener('fetch', (event) => {
  const { request } = event
  if (request.method !== 'GET') return

  event.respondWith(
    // no-store ignore le cache HTTP de GitHub Pages (max-age=600) : les mises à jour arrivent tout de suite.
    fetch(request, { cache: 'no-store' })
      .then((response) => {
        if (response.ok || response.type === 'opaque') {
          const copy = response.clone()
          caches.open(CACHE).then((cache) => cache.put(request, copy))
        }
        return response
      })
      .catch(() =>
        caches.match(request, { ignoreSearch: true })
          .then((cached) => cached || (request.mode === 'navigate' && caches.match('./')))
          .then((cached) => (cached ? cleanRedirect(cached) : Response.error()))
      )
  )
})

// Browsers refuse a redirected response as the answer to a navigation
// (e.g. /profile cached after a redirect to /profile/), so strip the flag.
function cleanRedirect (response) {
  if (response.redirected) return response
  return response.blob().then((body) => new Response(body, {
    status: response.status,
    statusText: response.statusText,
    headers: response.headers
  }))
}
