var PerformanceOptimizer = (function() {
    var lazyLoadObserver = null;
    var imageCache = new Map();
    var isInitialized = false;

    function init() {
        if (isInitialized) return;
        isInitialized = true;

        initLazyLoading();
        initImagePreloading();
        initOfflineCache();
        initPerformanceMonitoring();
        
        console.log('PerformanceOptimizer 初始化完成');
    }

    function initLazyLoading() {
        if ('IntersectionObserver' in window) {
            lazyLoadObserver = new IntersectionObserver(function(entries) {
                entries.forEach(function(entry) {
                    if (entry.isIntersecting) {
                        var img = entry.target;
                        if (img.dataset.src) {
                            loadImage(img);
                            lazyLoadObserver.unobserve(img);
                        }
                    }
                });
            }, {
                rootMargin: '50px 0px',
                threshold: 0.01
            });

            observeImages();
        } else {
            loadAllImages();
        }
    }

    function observeImages() {
        document.querySelectorAll('img[data-src]').forEach(function(img) {
            lazyLoadObserver.observe(img);
        });
    }

    function loadImage(img) {
        var src = img.dataset.src;
        if (!src) return;

        if (imageCache.has(src)) {
            img.src = imageCache.get(src);
            img.classList.add('loaded');
            img.removeAttribute('data-src');
            return;
        }

        img.classList.add('lazy-image');

        var tempImg = new Image();
        tempImg.onload = function() {
            img.src = src;
            img.classList.remove('lazy-image');
            img.classList.add('loaded');
            img.removeAttribute('data-src');
            imageCache.set(src, src);
        };

        tempImg.onerror = function() {
            img.src = 'data:image/svg+xml,' + encodeURIComponent(
                '<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200">' +
                '<rect fill="#f5f5f5" width="200" height="200"/>' +
                '<text fill="#999" font-family="sans-serif" font-size="14" x="50%" y="50%" text-anchor="middle" dy=".3em">加载失败</text>' +
                '</svg>'
            );
            img.classList.remove('lazy-image');
            img.removeAttribute('data-src');
        };

        tempImg.src = src;
    }

    function loadAllImages() {
        document.querySelectorAll('img[data-src]').forEach(function(img) {
            loadImage(img);
        });
    }

    function initImagePreloading() {
        var criticalImages = [
            'src/images/banners/today-recommend.jpg',
            'src/images/banners/random-pick.jpg'
        ];

        criticalImages.forEach(function(src) {
            var img = new Image();
            img.src = src;
        });
    }

    function preloadRestaurantImages(restaurants, count) {
        if (!restaurants || !restaurants.length) return;
        
        var preloadCount = count || 5;
        restaurants.slice(0, preloadCount).forEach(function(restaurant) {
            if (restaurant.image) {
                var img = new Image();
                img.src = restaurant.image;
            }
            if (restaurant.gallery && restaurant.gallery.length) {
                restaurant.gallery.slice(0, 2).forEach(function(galleryImg) {
                    var img = new Image();
                    img.src = galleryImg;
                });
            }
        });
    }

    function initOfflineCache() {
        if ('serviceWorker' in navigator) {
            window.addEventListener('load', function() {
                registerServiceWorker();
            });
        }

        initLocalStorageCache();
    }

    function registerServiceWorker() {
        navigator.serviceWorker.register('sw.js')
            .then(function(registration) {
                console.log('ServiceWorker 注册成功:', registration.scope);
            })
            .catch(function(error) {
                console.log('ServiceWorker 注册失败:', error);
            });
    }

    function initLocalStorageCache() {
        var cacheVersion = 'v1.0.0';
        var storedVersion = localStorage.getItem('cache_version');
        
        if (storedVersion !== cacheVersion) {
            clearOldCache();
            localStorage.setItem('cache_version', cacheVersion);
        }
    }

    function clearOldCache() {
        var keysToRemove = [];
        for (var i = 0; i < localStorage.length; i++) {
            var key = localStorage.key(i);
            if (key && key.startsWith('cache_')) {
                keysToRemove.push(key);
            }
        }
        keysToRemove.forEach(function(key) {
            localStorage.removeItem(key);
        });
    }

    function cacheData(key, data, expiration) {
        var cacheItem = {
            data: data,
            timestamp: Date.now(),
            expiration: expiration || 3600000
        };
        
        try {
            localStorage.setItem('cache_' + key, JSON.stringify(cacheItem));
        } catch (e) {
            console.warn('缓存存储失败:', e);
            clearOldCache();
        }
    }

    function getCachedData(key) {
        try {
            var item = localStorage.getItem('cache_' + key);
            if (!item) return null;

            var cacheItem = JSON.parse(item);
            var now = Date.now();

            if (now - cacheItem.timestamp > cacheItem.expiration) {
                localStorage.removeItem('cache_' + key);
                return null;
            }

            return cacheItem.data;
        } catch (e) {
            return null;
        }
    }

    function initPerformanceMonitoring() {
        if (!window.performance) return;

        window.addEventListener('load', function() {
            setTimeout(function() {
                var timing = performance.timing;
                var loadTime = timing.loadEventEnd - timing.navigationStart;
                var domReady = timing.domContentLoadedEventEnd - timing.navigationStart;
                
                console.log('页面加载时间:', loadTime + 'ms');
                console.log('DOM就绪时间:', domReady + 'ms');

                if (loadTime > 3000) {
                    console.warn('页面加载时间过长，建议优化');
                }
            }, 0);
        });
    }

    function debounce(func, wait) {
        var timeout;
        return function() {
            var context = this;
            var args = arguments;
            clearTimeout(timeout);
            timeout = setTimeout(function() {
                func.apply(context, args);
            }, wait);
        };
    }

    function throttle(func, limit) {
        var inThrottle;
        return function() {
            var context = this;
            var args = arguments;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(function() {
                    inThrottle = false;
                }, limit);
            }
        };
    }

    function requestIdleCallback(callback) {
        if ('requestIdleCallback' in window) {
            return window.requestIdleCallback(callback);
        } else {
            return setTimeout(callback, 1);
        }
    }

    function cancelIdleCallback(id) {
        if ('cancelIdleCallback' in window) {
            return window.cancelIdleCallback(id);
        } else {
            return clearTimeout(id);
        }
    }

    function optimizeScrollPerformance(element, callback) {
        var ticking = false;
        
        element.addEventListener('scroll', function() {
            if (!ticking) {
                requestAnimationFrame(function() {
                    callback();
                    ticking = false;
                });
                ticking = true;
            }
        }, { passive: true });
    }

    return {
        init: init,
        observeImages: observeImages,
        loadImage: loadImage,
        preloadRestaurantImages: preloadRestaurantImages,
        cacheData: cacheData,
        getCachedData: getCachedData,
        debounce: debounce,
        throttle: throttle,
        requestIdleCallback: requestIdleCallback,
        cancelIdleCallback: cancelIdleCallback,
        optimizeScrollPerformance: optimizeScrollPerformance
    };
})();

if (typeof window !== 'undefined') {
    window.PerformanceOptimizer = PerformanceOptimizer;
}
