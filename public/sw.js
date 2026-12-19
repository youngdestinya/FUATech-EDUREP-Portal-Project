const CACHE_NAME = 'fuatech-pwa-v47';
const PRECACHE_URLS = [
  '/',
  '/index.html',
  '/site.webmanifest',
  '/manifest.webmanifest',
  '/manifest-portal.webmanifest',
  '/fuatech-logo.png',
  '/og-fuatech-share.jpg',
  '/og-fuatech-portal.jpg',
  '/fuatech-banner.jpg',
  '/fuatech-news-release-banner.jpg',
  '/images/visitor-tinubu.jpg',
  '/images/vc-essien.jpg',
  '/images/vc-essien-welcome.jpg',
  '/images/partner-tetfund.png',
  '/images/nigeria-coat-of-arms.png',
  '/icons/icon-192-v2.png',
  '/icons/icon-512-v2.png',
  '/icons/icon-maskable-512-v2.png',
  '/icons/apple-touch-icon-v2.png',
  '/icons/splash-portrait-main.png',
  '/icons/splash-landscape-main.png',
  '/icons/splash-portrait-portal.png',
  '/icons/splash-landscape-portal.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_URLS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Never intercept live PHP CMS or upload API calls
  if (url.pathname.startsWith('/api/')) return;

  // Navigation requests (SPA deep links): Network-first with offline index.html fallback
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request, { cache: 'no-cache' })
        .then((response) => {
          if (response && response.status === 200) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put('/index.html', copy));
          }
          return response;
        })
        .catch(() => caches.match('/index.html'))
    );
    return;
  }

  // JavaScript, CSS & Web Manifests: Network-first so cPanel deployments appear immediately
  if (/\.(js|css|webmanifest)$/i.test(url.pathname)) {
    event.respondWith(
      fetch(request, { cache: 'no-cache' })
        .then((response) => {
          if (response && response.status === 200) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => caches.match(request))
    );
    return;
  }

  // Images & icons: Stale-while-revalidate for fast loading
  event.respondWith(
    caches.match(request).then((cached) => {
      const networkFetch = fetch(request)
        .then((response) => {
          if (response && response.status === 200) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => cached);
      return cached || networkFetch;
    })
  );
});
