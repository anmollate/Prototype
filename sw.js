const CACHE_NAME = 'firstaid-pro-v1';
const ASSETS = [
    './',
    './index.html',
    './style.css',
    './main.js',
    './data.js',
    './manifest.json',
    'https://unpkg.com/lucide@latest'
];

self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => cache.addAll(ASSETS))
    );
});

self.addEventListener('fetch', event => {
    event.respondWith(
        caches.match(event.request)
            .then(response => response || fetch(event.request))
    );
});
