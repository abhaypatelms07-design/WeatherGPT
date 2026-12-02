/**
 * WeatherGPT Service Worker
 * Team NEXUS — SIH26068
 *
 * Strategy:
 *   - Cache ONLY the static shell (HTML, CSS, JS, icons, manifest).
 *   - NEVER cache API responses from the Render backend.
 *   - NEVER cache /api/* requests (weather, forecast, alerts, chat, predict, climate).
 *   - Network-first for all API calls so live data is always fresh.
 *   - Cache-first for static assets so the app shell loads offline.
 *
 * This keeps user location, weather data, and AI chat responses
 * entirely outside the cache — no sensitive data is stored.
 */

const CACHE_NAME = 'weathergpt-shell-v1';

const SHELL_ASSETS = [
  '/',
  '/index.html',
  '/css/style.css',
  '/js/api.js',
  '/js/navigation.js',
  '/js/app.js',
  '/manifest.json',
  '/assets/icon-192.png',
  '/assets/icon-512.png',
  '/assets/weathergpt_logo.png'
];

// Install: pre-cache the app shell
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(SHELL_ASSETS))
  );
  self.skipWaiting();
});

// Activate: remove old caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

// Fetch: network-first for /api/*, cache-first for static shell
self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);

  // Always go to network for API calls — never cache live weather/AI data
  if (
    url.hostname.includes('onrender.com') ||
    url.pathname.startsWith('/api/')
  ) {
    event.respondWith(fetch(event.request));
    return;
  }

  // Also pass through external CDN requests (Leaflet, unpkg)
  if (
    url.hostname.includes('unpkg.com') ||
    url.hostname.includes('openstreetmap.org') ||
    url.hostname.includes('tile.openstreetmap')
  ) {
    event.respondWith(fetch(event.request));
    return;
  }

  // Cache-first for static shell assets
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((response) => {
        // Only cache successful same-origin responses
        if (
          response &&
          response.status === 200 &&
          response.type === 'basic'
        ) {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return response;
      });
    })
  );
});
