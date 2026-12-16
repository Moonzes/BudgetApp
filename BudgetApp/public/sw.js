// Service worker: bewaart de app zelf op het toestel, zodat hij ook zonder internet opent.
// Je gegevens worden apart offline bewaard door Firebase (zie src/firebase.ts).

const CACHE = 'mijn-budget-v1'
const VASTE_BESTANDEN = [
  './',
  'manifest.webmanifest',
  'favicon.svg',
  'icons/icon-192.png',
  'icons/apple-touch-icon.png',
]

self.addEventListener('install', event => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE)
      await cache.addAll(VASTE_BESTANDEN)
      // Ook de scripts en stijlen die de pagina nu gebruikt (hun naam verandert bij elke versie)
      const html = await (await cache.match('./')).text()
      const bestanden = [...html.matchAll(/(?:src|href)="([^"]+\/assets\/[^"]+)"/g)].map(m => m[1])
      await cache.addAll(bestanden)
    })(),
  )
  self.skipWaiting()
})

self.addEventListener('activate', event => {
  event.waitUntil(
    (async () => {
      for (const naam of await caches.keys()) if (naam !== CACHE) await caches.delete(naam)
      await self.clients.claim()
    })(),
  )
})

self.addEventListener('fetch', event => {
  const {request} = event
  const url = new URL(request.url)
  // Alleen onze eigen bestanden; Firebase en Google regelen hun eigen verkeer
  if (request.method !== 'GET' || url.origin !== self.location.origin) return

  if (request.mode === 'navigate') {
    // Eerst internet, zodat je altijd de nieuwste versie krijgt; offline de bewaarde versie
    event.respondWith(
      (async () => {
        try {
          const antwoord = await fetch(request)
          const cache = await caches.open(CACHE)
          await cache.put('./', antwoord.clone())
          return antwoord
        } catch {
          return (await caches.match('./')) ?? Response.error()
        }
      })(),
    )
    return
  }

  // Scripts, stijlen, lettertypes en iconen: eerst van het toestel, anders van internet
  event.respondWith(
    (async () => {
      const bewaard = await caches.match(request)
      if (bewaard) return bewaard
      const antwoord = await fetch(request)
      if (antwoord.ok) {
        const cache = await caches.open(CACHE)
        await cache.put(request, antwoord.clone())
      }
      return antwoord
    })(),
  )
})
