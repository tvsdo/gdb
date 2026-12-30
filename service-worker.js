const CACHE_NAME = 'mgf-static-v1';
const STATIC_ASSETS = [
  './index.html',
  './about.html',
  './services.html',
  './membership.html',
  './loan.html',
  './contact.html',
  './style.css',
  './app.js',
  './api.js',
  './auth.js',
  './manifest.json'
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(STATIC_ASSETS)));
});

self.addEventListener('fetch', event => {
  if (event.request.url.includes('script.google.com') || event.request.method !== 'GET') {
    return;
  }
  event.respondWith(
    caches.match(event.request).then(cached => cached || fetch(event.request))
  );
});
