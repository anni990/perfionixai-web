// Perfionix AI — Service Worker
// Bump CACHE_VERSION whenever you deploy to auto-delete old caches

const CACHE_VERSION = 'v3'
const STATIC_CACHE = `perfionix-static-${CACHE_VERSION}`
const PAGE_CACHE   = `perfionix-pages-${CACHE_VERSION}`

const PRECACHE_ASSETS = [
  '/PerfioNix logo.png',
  '/cropped_circle_image.png',
  '/manifest.json',
]

// ── Install: precache key assets ──────────────────────────────────────────────
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(STATIC_CACHE)
      .then(cache => cache.addAll(PRECACHE_ASSETS))
      .catch(() => {}) // don't fail install if an asset is missing
  )
  self.skipWaiting()
})

// ── Activate: delete ALL old cache versions automatically ─────────────────────
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys
          .filter(key =>
            !key.endsWith(CACHE_VERSION) // anything that isn't current version
          )
          .map(key => {
            console.log('[SW] Deleting old cache:', key)
            return caches.delete(key)
          })
      )
    ).then(() => self.clients.claim())
  )
})

// ── Fetch: smart caching strategy ─────────────────────────────────────────────
self.addEventListener('fetch', (event) => {
  const { request } = event
  const url = new URL(request.url)

  // Only handle GET from same origin
  if (request.method !== 'GET') return
  if (url.origin !== self.location.origin) return

  // Bypass SW caching on localhost so dev/local rebuilds are never stale
  if (url.hostname === 'localhost' || url.hostname === '127.0.0.1') return

  // Skip API routes — always go to network
  if (url.pathname.startsWith('/api/')) return

  // Skip Next.js internals
  if (url.pathname.startsWith('/_next/webpack-hmr')) return

  // ── Static assets: Cache-First (immutable files) ──
  const isStatic =
    url.pathname.startsWith('/_next/static/') ||
    url.pathname.match(/\.(jpg|jpeg|png|gif|ico|svg|webp|avif|woff|woff2|ttf|otf)$/)

  if (isStatic) {
    event.respondWith(
      caches.match(request).then(cached => {
        if (cached) return cached
        return fetch(request).then(response => {
          if (response.ok) {
            const clone = response.clone()
            caches.open(STATIC_CACHE).then(cache => cache.put(request, clone))
          }
          return response
        }).catch(() => cached) // fallback to stale if offline
      })
    )
    return
  }

  // ── HTML pages: Network-First, fall back to cache ──
  event.respondWith(
    fetch(request)
      .then(response => {
        if (response.ok) {
          const clone = response.clone()
          caches.open(PAGE_CACHE).then(cache => cache.put(request, clone))
        }
        return response
      })
      .catch(() => caches.match(request))
  )
})
