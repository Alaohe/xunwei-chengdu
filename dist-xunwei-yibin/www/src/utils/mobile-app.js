var MobileApp = (function() {
    var isNative = false;
    var platform = 'web';
    var isInitialized = false;

    function init() {
        if (isInitialized) return;
        isInitialized = true;

        checkPlatform();
        
        if (isNative) {
            initNativeFeatures();
        }

        initSafeArea();
        initTouchOptimizations();
        initPullToRefresh();
        
        console.log('MobileApp 初始化完成 - 平台:', platform);
    }

    function checkPlatform() {
        if (typeof Capacitor !== 'undefined') {
            isNative = true;
            platform = Capacitor.getPlatform();
        } else {
            isNative = false;
            platform = 'web';
        }
        
        document.body.classList.add('platform-' + platform);
        
        if (isNative) {
            document.body.classList.add('native-app');
        }
    }

    async function initNativeFeatures() {
        try {
            if (Capacitor.Plugins.StatusBar) {
                await Capacitor.Plugins.StatusBar.setStyle({ style: 'Light' });
                await Capacitor.Plugins.StatusBar.setBackgroundColor({ color: '#FFF8E7' });
            }

            if (Capacitor.Plugins.SplashScreen) {
                await Capacitor.Plugins.SplashScreen.hide();
            }

            if (platform === 'android') {
                document.body.classList.add('android-device');
            } else if (platform === 'ios') {
                document.body.classList.add('ios-device');
            }
        } catch (error) {
            console.warn('原生功能初始化失败:', error);
        }
    }

    function initSafeArea() {
        var style = document.createElement('style');
        style.textContent = '\
            .safe-area-top {\
                padding-top: env(safe-area-inset-top, 0px);\
            }\
            .safe-area-bottom {\
                padding-bottom: env(safe-area-inset-bottom, 0px);\
            }\
            .safe-area-left {\
                padding-left: env(safe-area-inset-left, 0px);\
            }\
            .safe-area-right {\
                padding-right: env(safe-area-inset-right, 0px);\
            }\
            @supports (padding: env(safe-area-inset-top)) {\
                body.native-app .page {\
                    padding-top: calc(16px + env(safe-area-inset-top, 0px));\
                }\
                body.native-app .bottom-nav {\
                    padding-bottom: env(safe-area-inset-bottom, 0px);\
                }\
                body.native-app .page-detail .detail-header {\
                    padding-top: env(safe-area-inset-top, 0px);\
                }\
                body.native-app .map-bottom-card {\
                    padding-bottom: calc(16px + env(safe-area-inset-bottom, 0px));\
                }\
            }\
        ';
        document.head.appendChild(style);
    }

    function initTouchOptimizations() {
        document.addEventListener('touchstart', function() {}, { passive: true });
        
        var style = document.createElement('style');
        style.textContent = '\
            * {\
                -webkit-tap-highlight-color: transparent;\
                -webkit-touch-callout: none;\
            }\
            input, textarea, select {\
                -webkit-touch-callout: default;\
            }\
            a, button, .clickable {\
                touch-action: manipulation;\
            }\
        ';
        document.head.appendChild(style);

        preventZoom();
    }

    function preventZoom() {
        document.addEventListener('gesturestart', function(e) {
            e.preventDefault();
        });

        document.addEventListener('gesturechange', function(e) {
            e.preventDefault();
        });

        document.addEventListener('gestureend', function(e) {
            e.preventDefault();
        });

        var lastTouchEnd = 0;
        document.addEventListener('touchend', function(e) {
            var now = Date.now();
            if (now - lastTouchEnd <= 300) {
                e.preventDefault();
            }
            lastTouchEnd = now;
        }, { passive: false });
    }

    function initPullToRefresh() {
        if (!isNative) return;

        var startY = 0;
        var currentY = 0;
        var isPulling = false;
        var threshold = 80;
        var refreshIndicator = null;

        function createRefreshIndicator() {
            if (refreshIndicator) return refreshIndicator;
            
            refreshIndicator = document.createElement('div');
            refreshIndicator.className = 'pull-refresh-indicator';
            refreshIndicator.innerHTML = '\
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">\
                    <path d="M12 4V1L8 5L12 9V6C15.31 6 18 8.69 18 12C18 13.01 17.75 13.97 17.3 14.8L18.76 16.26C19.54 15.03 20 13.57 20 12C20 7.58 16.42 4 12 4Z" fill="#E53935"/>\
                    <path d="M12 18C8.69 18 6 15.31 6 12C6 10.99 6.25 10.03 6.7 9.2L5.24 7.74C4.46 8.97 4 10.43 4 12C4 16.42 7.58 20 12 20V23L16 19L12 15V18Z" fill="#E53935"/>\
                </svg>\
            ';
            
            var style = document.createElement('style');
            style.textContent = '\
                .pull-refresh-indicator {\
                    position: fixed;\
                    top: 60px;\
                    left: 50%;\
                    transform: translateX(-50%) translateY(-60px);\
                    width: 40px;\
                    height: 40px;\
                    background: white;\
                    border-radius: 50%;\
                    display: flex;\
                    align-items: center;\
                    justify-content: center;\
                    box-shadow: 0 2px 8px rgba(0,0,0,0.15);\
                    transition: transform 0.2s ease, opacity 0.2s ease;\
                    opacity: 0;\
                    z-index: 9999;\
                }\
                .pull-refresh-indicator.visible {\
                    opacity: 1;\
                }\
                .pull-refresh-indicator.refreshing {\
                    animation: spin 0.8s linear infinite;\
                }\
                @keyframes spin {\
                    from { transform: translateX(-50%) rotate(0deg); }\
                    to { transform: translateX(-50%) rotate(360deg); }\
                }\
            ';
            document.head.appendChild(style);
            document.body.appendChild(refreshIndicator);
            
            return refreshIndicator;
        }

        document.addEventListener('touchstart', function(e) {
            var activePage = document.querySelector('.page.active');
            if (!activePage || activePage.scrollTop > 0) return;
            
            startY = e.touches[0].clientY;
            isPulling = true;
        }, { passive: true });

        document.addEventListener('touchmove', function(e) {
            if (!isPulling) return;
            
            currentY = e.touches[0].clientY;
            var diff = currentY - startY;
            
            if (diff > 0 && diff < threshold * 2) {
                var indicator = createRefreshIndicator();
                indicator.classList.add('visible');
                indicator.style.transform = 'translateX(-50%) translateY(' + (diff - 60) + 'px)';
            }
        }, { passive: true });

        document.addEventListener('touchend', function(e) {
            if (!isPulling) return;
            isPulling = false;
            
            var diff = currentY - startY;
            var indicator = createRefreshIndicator();
            
            if (diff > threshold) {
                indicator.classList.add('refreshing');
                indicator.style.transform = 'translateX(-50%) translateY(0)';
                
                setTimeout(function() {
                    if (window.App && window.App.refreshCurrentPage) {
                        window.App.refreshCurrentPage();
                    }
                    
                    setTimeout(function() {
                        indicator.classList.remove('visible', 'refreshing');
                        indicator.style.transform = 'translateX(-50%) translateY(-60px)';
                    }, 500);
                }, 800);
            } else {
                indicator.classList.remove('visible');
                indicator.style.transform = 'translateX(-50%) translateY(-60px)';
            }
            
            startY = 0;
            currentY = 0;
        }, { passive: true });
    }

    async function getCurrentPosition() {
        if (isNative && Capacitor.Plugins.Geolocation) {
            try {
                var result = await Capacitor.Plugins.Geolocation.getCurrentPosition({
                    enableHighAccuracy: true,
                    timeout: 10000
                });
                return {
                    latitude: result.coords.latitude,
                    longitude: result.coords.longitude
                };
            } catch (error) {
                console.warn('原生定位失败，使用模拟位置:', error);
                return getSimulatedPosition();
            }
        }
        
        return new Promise(function(resolve, reject) {
            if (navigator.geolocation) {
                navigator.geolocation.getCurrentPosition(
                    function(position) {
                        resolve({
                            latitude: position.coords.latitude,
                            longitude: position.coords.longitude
                        });
                    },
                    function(error) {
                        console.warn('浏览器定位失败，使用模拟位置:', error);
                        resolve(getSimulatedPosition());
                    },
                    {
                        enableHighAccuracy: true,
                        timeout: 10000,
                        maximumAge: 60000
                    }
                );
            } else {
                resolve(getSimulatedPosition());
            }
        });
    }

    function getSimulatedPosition() {
        return {
            latitude: 28.7519,
            longitude: 104.6308
        };
    }

    function isNativeApp() {
        return isNative;
    }

    function getPlatform() {
        return platform;
    }

    function vibrate(duration) {
        if (isNative && Capacitor.Plugins.Haptics) {
            Capacitor.Plugins.Haptics.impact({ style: 'light' });
        } else if (navigator.vibrate) {
            navigator.vibrate(duration || 10);
        }
    }

    return {
        init: init,
        isNativeApp: isNativeApp,
        getPlatform: getPlatform,
        getCurrentPosition: getCurrentPosition,
        vibrate: vibrate
    };
})();

if (typeof window !== 'undefined') {
    window.MobileApp = MobileApp;
}
