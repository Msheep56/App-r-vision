// Logique commune des service workers (gratuit et Pro).
const CONFIG_SW = self.__SW_CONFIG__ || {}
const CACHE = CONFIG_SW.cache
const PREFIXE_CACHE = CONFIG_SW.prefix || 'majormind-'
const PREFIXES_CACHE_ANCIENS = ['studymaster-']
const PRECACHE = CONFIG_SW.precache || []

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => Promise.all(PRECACHE.map((url) =>
        cache.add(new Request(url, { cache: 'reload' })).catch(() => null)
      )))
      .then(() => self.skipWaiting())
  )
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys
        .filter((key) => key !== CACHE && (
          key.startsWith(PREFIXE_CACHE) ||
          PREFIXES_CACHE_ANCIENS.some((prefixe) => key.startsWith(prefixe))
        ))
        .map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  )
})

self.addEventListener('fetch', (event) => {
  const { request } = event
  if (request.method !== 'GET') return
  event.respondWith(
    fetch(request, { cache: 'no-store' })
      .then((response) => {
        if (response.ok || response.type === 'opaque') {
          const copy = response.clone()
          caches.open(CACHE).then((cache) => cache.put(request, copy))
        }
        return response
      })
      .catch(() =>
        caches.open(CACHE)
          .then((cache) => cache.match(request, { ignoreSearch: true })
            .then((cached) => cached || (request.mode === 'navigate' && cache.match('./'))))
          .then((cached) => (cached ? cleanRedirect(cached) : Response.error()))
      )
  )
})

self.addEventListener('notificationclick', (event) => {
  event.notification.close()
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clients) => {
      for (const client of clients) {
        if ('focus' in client) return client.focus()
      }
      if (self.clients.openWindow) return self.clients.openWindow(new URL('flashcards/', self.registration.scope).href)
    })
  )
})

// Browsers refuse a redirected response as the answer to a navigation
// (e.g. /profile cached after a redirect to /profile/), so strip the flag.
function cleanRedirect (response) {
  if (!response.redirected || response.type === 'opaque' || response.status === 0) return response
  return response.blob().then((body) => new Response(body, {
    status: response.status,
    statusText: response.statusText,
    headers: response.headers
  }))
}
