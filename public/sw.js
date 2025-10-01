// Basic service worker for PWA
self.addEventListener('install', (event) => {
  console.log('Service Worker: Installing...');
  // You can pre-cache assets here
});

self.addEventListener('activate', (event) => {
  console.log('Service Worker: Activating...');
  // Clean up old caches here
});

self.addEventListener('fetch', (event) => {
  // Offline strategy can be implemented here (e.g., cache-first)
  // For now, it will just pass through requests.
  event.respondWith(fetch(event.request));
});
