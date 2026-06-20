
self.addEventListener('install', (e) => {
    e.waitUntil(caches.open('shelly-store').then((cache) => {
        return cache.addAll(['shelly_ai.html', 'manifest.json']);
    }));
});
self.addEventListener('fetch', (e) => {
    e.respondWith(caches.match(e.request).then((res) => res || fetch(e.request)));
});
