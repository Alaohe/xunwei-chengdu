var TouchGestures = (function() {
    var swipeThreshold = 50;
    var swipeVelocityThreshold = 0.3;
    var longPressDelay = 500;

    function init() {
        initSwipeGestures();
        initLongPress();
        initPinchZoom();
        console.log('TouchGestures 初始化完成');
    }

    function initSwipeGestures() {
        var touchStartX = 0;
        var touchStartY = 0;
        var touchEndX = 0;
        var touchEndY = 0;
        var touchStartTime = 0;
        var isSwiping = false;

        document.addEventListener('touchstart', function(e) {
            if (e.touches.length === 1) {
                touchStartX = e.touches[0].clientX;
                touchStartY = e.touches[0].clientY;
                touchStartTime = Date.now();
                isSwiping = true;
            }
        }, { passive: true });

        document.addEventListener('touchmove', function(e) {
            if (!isSwiping || e.touches.length !== 1) return;
            
            touchEndX = e.touches[0].clientX;
            touchEndY = e.touches[0].clientY;
        }, { passive: true });

        document.addEventListener('touchend', function(e) {
            if (!isSwiping) return;
            isSwiping = false;

            var deltaX = touchEndX - touchStartX;
            var deltaY = touchEndY - touchStartY;
            var deltaTime = Date.now() - touchStartTime;
            var velocity = Math.sqrt(deltaX * deltaX + deltaY * deltaY) / deltaTime;

            if (Math.abs(deltaX) > swipeThreshold && Math.abs(deltaX) > Math.abs(deltaY)) {
                var direction = deltaX > 0 ? 'right' : 'left';
                var event = new CustomEvent('swipe', {
                    detail: {
                        direction: direction,
                        deltaX: deltaX,
                        velocity: velocity
                    }
                });
                document.dispatchEvent(event);
                handleSwipe(direction, deltaX, velocity);
            } else if (Math.abs(deltaY) > swipeThreshold && Math.abs(deltaY) > Math.abs(deltaX)) {
                var direction = deltaY > 0 ? 'down' : 'up';
                var event = new CustomEvent('swipe', {
                    detail: {
                        direction: direction,
                        deltaY: deltaY,
                        velocity: velocity
                    }
                });
                document.dispatchEvent(event);
            }

            touchStartX = 0;
            touchStartY = 0;
            touchEndX = 0;
            touchEndY = 0;
        }, { passive: true });
    }

    function handleSwipe(direction, delta, velocity) {
        var activePage = document.querySelector('.page.active');
        if (!activePage) return;

        if (direction === 'right' && delta > 80) {
            if (activePage.id === 'page-detail') {
                if (window.App && window.App.goBack) {
                    window.App.goBack();
                    if (window.MobileApp) {
                        window.MobileApp.vibrate(10);
                    }
                }
            }
        }

        if (activePage.id === 'page-map') {
            var slider = document.getElementById('map-card-slider');
            if (slider && window.MapModule) {
                if (direction === 'left') {
                    window.MapModule.moveNext();
                } else if (direction === 'right') {
                    window.MapModule.movePrev();
                }
            }
        }
    }

    var longPressTimer = null;
    var longPressTarget = null;

    function initLongPress() {
        document.addEventListener('touchstart', function(e) {
            if (e.touches.length === 1) {
                longPressTarget = e.target;
                longPressTimer = setTimeout(function() {
                    if (longPressTarget) {
                        var event = new CustomEvent('longpress', {
                            detail: {
                                target: longPressTarget,
                                x: e.touches[0].clientX,
                                y: e.touches[0].clientY
                            }
                        });
                        longPressTarget.dispatchEvent(event);
                        
                        if (window.MobileApp) {
                            window.MobileApp.vibrate(30);
                        }
                    }
                }, longPressDelay);
            }
        }, { passive: true });

        document.addEventListener('touchend', function() {
            if (longPressTimer) {
                clearTimeout(longPressTimer);
                longPressTimer = null;
            }
            longPressTarget = null;
        }, { passive: true });

        document.addEventListener('touchmove', function() {
            if (longPressTimer) {
                clearTimeout(longPressTimer);
                longPressTimer = null;
            }
        }, { passive: true });

        document.addEventListener('longpress', function(e) {
            var card = e.detail.target.closest('.restaurant-card');
            if (card) {
                var id = card.getAttribute('data-id');
                if (id && window.Storage) {
                    var isFav = window.Storage.isFavorite(parseInt(id));
                    if (isFav) {
                        window.Storage.removeFavorite(parseInt(id));
                        if (window.App && window.App.showNotification) {
                            window.App.showNotification('已取消收藏');
                        }
                    } else {
                        window.Storage.addFavorite(parseInt(id));
                        if (window.App && window.App.showNotification) {
                            window.App.showNotification('已添加到收藏');
                        }
                    }
                    if (window.App && window.App.initHomePage) {
                        window.App.initHomePage();
                    }
                }
            }
        });
    }

    function initPinchZoom() {
        var mapContainer = document.getElementById('map-container');
        if (!mapContainer) return;

        var initialDistance = 0;
        var currentScale = 1;

        mapContainer.addEventListener('touchstart', function(e) {
            if (e.touches.length === 2) {
                initialDistance = getDistance(
                    e.touches[0].clientX, e.touches[0].clientY,
                    e.touches[1].clientX, e.touches[1].clientY
                );
            }
        }, { passive: true });

        mapContainer.addEventListener('touchmove', function(e) {
            if (e.touches.length === 2) {
                var currentDistance = getDistance(
                    e.touches[0].clientX, e.touches[0].clientY,
                    e.touches[1].clientX, e.touches[1].clientY
                );
                
                if (initialDistance > 0) {
                    var scale = currentDistance / initialDistance;
                    var event = new CustomEvent('pinch', {
                        detail: {
                            scale: scale,
                            center: {
                                x: (e.touches[0].clientX + e.touches[1].clientX) / 2,
                                y: (e.touches[0].clientY + e.touches[1].clientY) / 2
                            }
                        }
                    });
                    mapContainer.dispatchEvent(event);
                }
            }
        }, { passive: true });

        mapContainer.addEventListener('touchend', function(e) {
            if (e.touches.length < 2) {
                initialDistance = 0;
            }
        }, { passive: true });
    }

    function getDistance(x1, y1, x2, y2) {
        return Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2));
    }

    function addSwipeListener(element, callback) {
        var touchStartX = 0;
        var touchStartY = 0;
        var isSwiping = false;

        element.addEventListener('touchstart', function(e) {
            if (e.touches.length === 1) {
                touchStartX = e.touches[0].clientX;
                touchStartY = e.touches[0].clientY;
                isSwiping = true;
            }
        }, { passive: true });

        element.addEventListener('touchend', function(e) {
            if (!isSwiping) return;
            isSwiping = false;

            var touchEndX = e.changedTouches[0].clientX;
            var touchEndY = e.changedTouches[0].clientY;
            var deltaX = touchEndX - touchStartX;
            var deltaY = touchEndY - touchStartY;

            if (Math.abs(deltaX) > swipeThreshold && Math.abs(deltaX) > Math.abs(deltaY)) {
                callback({
                    direction: deltaX > 0 ? 'right' : 'left',
                    deltaX: deltaX
                });
            } else if (Math.abs(deltaY) > swipeThreshold && Math.abs(deltaY) > Math.abs(deltaX)) {
                callback({
                    direction: deltaY > 0 ? 'down' : 'up',
                    deltaY: deltaY
                });
            }
        }, { passive: true });
    }

    return {
        init: init,
        addSwipeListener: addSwipeListener
    };
})();

if (typeof window !== 'undefined') {
    window.TouchGestures = TouchGestures;
}
