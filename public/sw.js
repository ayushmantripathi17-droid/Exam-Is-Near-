// ══════════════════════════════════════════════════════════
// Service Worker — Exam Is Near by ArkSetu
// Version: v9 — public/js/ replaced by real ES modules under public/src/
// (Vite build). Cache bumped so returning users' service workers evict
// ALL previously cached script URLs (which no longer exist under the new
// structure) and fetch the new app fresh. See MIGRATION_NOTES.md.
// ══════════════════════════════════════════════════════════

const CACHE_NAME = 'exam-is-near-v14';
const CACHE_STATIC = 'ein-static-v13';

// Core assets to pre-cache on install — NO external URLs (they fail in SW context)
const PRECACHE_ASSETS = [
  './index.html',
  './app.html',
  './manifest.json',
  './offline.html',
];

// ── INSTALL: pre-cache static assets ──
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_STATIC)
      .then(cache => cache.addAll(PRECACHE_ASSETS))
      .then(() => self.skipWaiting())
      .catch(() => self.skipWaiting())
  );
});

// ── ACTIVATE: clear old caches ──
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys
          .filter(k => k !== CACHE_NAME && k !== CACHE_STATIC)
          .map(k => caches.delete(k))
      )
    ).then(() => self.clients.claim())
  );
});

// ── FETCH: smart caching strategy ──
self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);

  // Only handle GET requests
  if (event.request.method !== 'GET') return;

  // ── ALWAYS pass through to network (no SW interception): ──
  const networkOnly = [
    // Firebase auth & Google OAuth — critical, must never be intercepted
    'accounts.google.com',
    'firebaseapp.com',
    'firebase.google.com',
    // Firebase services
    'firebaseio.com',
    'firestore.googleapis.com',
    'identitytoolkit.googleapis.com',
    'securetoken.googleapis.com',
    'firebaseinstallations.googleapis.com',
    // Google APIs & fonts
    'apis.google.com',
    'gstatic.com',
    'fonts.googleapis.com',
    'fonts.gstatic.com',
    // Ads & analytics
    'pagead2.googlesyndication.com',
    'googletagmanager.com',
    'google-analytics.com',
    'analytics.google.com',
    'google-analytics.com',
    'analytics.google.com',
    'adtrafficquality.google',
    'doubleclick.net',
    // App services
    'groq.com',
    'cloudinary.com',
    'razorpay.com',
    'checkout.razorpay.com',
    'cloudfunctions.net',
    'run.app',
  ];
  if (networkOnly.some(domain => url.hostname.includes(domain))) return;

  // Standalone pages — always fetch from network, never intercept or fall back to index.html
  const standalonePages = ['/console', '/admin', '/finance', '/admin.html', '/finance.html', '/console.html', '/rankNEET.html', '/rankJEE.html', '/landing.html', '/privacy.html', '/terms.html', '/404.html'];
  if (standalonePages.some(p => url.pathname.endsWith(p))) return;

  // Curated JSON data (/data/*.json): network first, so a corrected citation or answer reaches
  // students quickly; the last good copy is used offline.
  if (url.pathname.startsWith('/data/')) {
    event.respondWith(
      fetch(event.request)
        .then(res => {
          if (res.ok) { const copy = res.clone(); caches.open(CACHE_STATIC).then(c => c.put(event.request, copy)); }
          return res;
        })
        .catch(() => caches.match(event.request))
    );
    return;
  }

  // Clean URL aliases for rank pages
  const staticPages = ['/neet/rank', '/jee/rank'];
  if (staticPages.includes(url.pathname)) return;

  // App shell (index.html, manifest.json) — Network first, cache fallback
  if (url.pathname === '/' || url.pathname === '/app' || url.pathname.startsWith('/course/') || url.pathname.startsWith('/nfsu') || url.pathname.endsWith('index.html') || url.pathname.endsWith('manifest.json')) {
    event.respondWith(
      fetch(event.request)
        .then(response => {
          const clone = response.clone();
          caches.open(CACHE_STATIC).then(cache => cache.put(event.request, clone));
          return response;
        })
        .catch(() => caches.match(event.request).then(r => r || caches.match('./offline.html')))
    );
    return;
  }

  // Everything else — cache first, network fallback
  event.respondWith(
    caches.match(event.request).then(cached => {
      if (cached) return cached;
      return fetch(event.request).then(response => {
        if (!response || response.status !== 200 || response.type === 'opaque') return response;
        const clone = response.clone();
        caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
        return response;
      // Don't fall back to index.html for direct .html page requests
      }).catch(() => event.request.mode === 'navigate' ? (caches.match(url.pathname === '/' ? './index.html' : './app.html').then(r => r || caches.match('./offline.html'))) : (url.pathname.endsWith('.html') ? null : caches.match('./index.html')));
    })
  );
});

// ── MESSAGE handler ──
self.addEventListener('message', event => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

// ── PUSH (Firebase Cloud Messaging, data-only messages) ──
self.addEventListener('push', event => {
  let d = {};
  try {
    const payload = event.data ? event.data.json() : {};
    d = payload.data || payload.notification || payload || {};
  } catch (e) { /* not JSON */ }
  const title = d.title || 'Exam Is Near';
  event.waitUntil(self.registration.showNotification(title, {
    body: d.body || "Time for today's study session.",
    icon: '/assets/icons/icon-192.png',
    badge: '/assets/icons/icon-192.png',
    data: { url: d.url || '/' },
  }));
});

self.addEventListener('notificationclick', event => {
  event.notification.close();
  const target = (event.notification.data && event.notification.data.url) || '/';
  event.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    for (const c of list) { if ('focus' in c) return c.focus(); }
    return clients.openWindow(target);
  }));
});
