var CACHE_NAME = 'xunwei-yibin-v1.0.0';
var STATIC_ASSETS = [
    './',
    './index.html',
    './src/styles/main.css',
    './src/styles/mobile.css',
    './src/scripts/main.js',
    './src/utils/mobile-app.js',
    './src/utils/touch-gestures.js',
    './src/utils/performance.js',
    './src/utils/storage.js',
    './src/utils/location.js',
    './src/data/yibin-restaurants.js',
    './src/components/detail-page.js',
    './src/components/search-modal.js',
    './src/components/rating-modal.js',
    './src/components/filter-dropdown.js',
    './src/components/image-gallery.js',
    './src/components/skeleton-loader.js',
    './src/modules/map-module.js',
    './src/modules/recommend-module.js',
    './src/modules/random-pick-module.js',
    './src/pages/favorite.js',
    './src/pages/profile.js',
    './src/images/banners/today-recommend.jpg',
    './src/images/banners/random-pick.jpg'
];

self.addEventListener('install', function(event) {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(function(cache) {
                console.log('缓存静态资源');
                return cache.addAll(STATIC_ASSETS);
            })
            .then(function() {
                return self.skipWaiting();
            })
    );
});

self.addEventListener('activate', function(event) {
    event.waitUntil(
        caches.keys()
            .then(function(cacheNames) {
                return Promise.all(
                    cacheNames
                        .filter(function(cacheName) {
                            return cacheName !== CACHE_NAME;
                        })
                        .map(function(cacheName) {
                            console.log('删除旧缓存:', cacheName);
                            return caches.delete(cacheName);
                        })
                );
            })
            .then(function() {
                return self.clients.claim();
            })
    );
});

self.addEventListener('fetch', function(event) {
    var request = event.request;
    
    if (request.method !== 'GET') {
        return;
    }

    if (request.url.includes('webapi.amap.com') || 
        request.url.includes('restapi.amap.com')) {
        event.respondWith(
            fetch(request)
                .catch(function() {
                    return new Response('{"status": "offline"}', {
                        headers: { 'Content-Type': 'application/json' }
                    });
                })
        );
        return;
    }

    event.respondWith(
        caches.match(request)
            .then(function(cachedResponse) {
                if (cachedResponse) {
                    fetchAndCache(request);
                    return cachedResponse;
                }

                return fetchAndCache(request);
            })
            .catch(function() {
                if (request.destination === 'image') {
                    return caches.match('./src/images/placeholder.png');
                }
                return new Response('离线状态', { status: 503 });
            })
    );
});

function fetchAndCache(request) {
    return fetch(request)
        .then(function(response) {
            if (!response || response.status !== 200 || response.type !== 'basic') {
                return response;
            }

            var responseToCache = response.clone();
            caches.open(CACHE_NAME)
                .then(function(cache) {
                    cache.put(request, responseToCache);
                });

            return response;
        });
}

self.addEventListener('message', function(event) {
    if (event.data && event.data.type === 'SKIP_WAITING') {
        self.skipWaiting();
    }
});

self.addEventListener('sync', function(event) {
    if (event.tag === 'sync-data') {
        event.waitUntil(syncData());
    }
});

function syncData() {
    return Promise.resolve();
}
