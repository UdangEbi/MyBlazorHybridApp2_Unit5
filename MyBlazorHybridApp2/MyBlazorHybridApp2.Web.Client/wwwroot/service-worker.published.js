self.addEventListener('install', event => {
  console.log('Service Worker installing.');
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  console.log('Service Worker activated.');
});

self.addEventListener('fetch', event => {
  // Very small example: try network first, fallback to cache (not fully implemented)
  event.respondWith(fetch(event.request).catch(() => caches.match(event.request)));
});
