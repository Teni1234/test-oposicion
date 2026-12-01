// Caché exclusiva de la versión de desarrollo.
const CACHE_NAME = 'tai-2027-dev-v1';
const ASSETS = ['./index.html', './style.css?v=2027-1', './app.js?v=2027-1', './manifest.json', './icon.jpg'];
self.addEventListener('install', event => {
    event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS)));
});
self.addEventListener('fetch', event => {
    if (event.request.method !== 'GET' || new URL(event.request.url).origin !== self.location.origin) return;
    event.respondWith((async () => {
        const cache = await caches.open(CACHE_NAME);
        try {
            const response = await fetch(event.request);
            if (response.ok) await cache.put(event.request, response.clone());
            return response;
        } catch (error) {
            const cached = await cache.match(event.request);
            if (cached) return cached;
            if (event.request.mode === 'navigate') {
                const index = await cache.match('./index.html');
                if (index) return index;
            }
            return Response.error();
        }
    })());
});
