// Ancien service worker de la version gratuite à la racine : il se désinscrit
// pour laisser /gratuit/ et /payant/ être deux applications distinctes.
self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', (event) => {
  event.waitUntil(self.registration.unregister().then(() => self.clients.claim()))
})
