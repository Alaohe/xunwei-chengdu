/**
 * 骨架屏加载组件
 * 提供加载状态的占位显示
 */

var SkeletonLoader = (function() {
    function showRestaurantCard(container) {
        if (!container) return;
        container.innerHTML = '';
        
        for (var i = 0; i < 3; i++) {
            var skeleton = document.createElement('div');
            skeleton.className = 'restaurant-card-skeleton';
            skeleton.innerHTML = 
                '<div class="skeleton-image"></div>' +
                '<div class="skeleton-content">' +
                    '<div class="skeleton-title"></div>' +
                    '<div class="skeleton-text"></div>' +
                    '<div class="skeleton-text short"></div>' +
                '</div>';
            container.appendChild(skeleton);
        }
    }
    
    function showMapCard(container) {
        if (!container) return;
        container.innerHTML = '';
        
        var skeleton = document.createElement('div');
        skeleton.className = 'map-card-skeleton';
        skeleton.innerHTML = 
            '<div class="skeleton-image"></div>' +
            '<div class="skeleton-content">' +
                '<div class="skeleton-title"></div>' +
                '<div class="skeleton-text"></div>' +
            '</div>';
        container.appendChild(skeleton);
    }
    
    function showGallery(container) {
        if (!container) return;
        container.innerHTML = '';
        
        for (var i = 0; i < 4; i++) {
            var skeleton = document.createElement('div');
            skeleton.className = 'gallery-skeleton';
            container.appendChild(skeleton);
        }
    }
    
    function showDetailHeader(container) {
        if (!container) return;
        container.innerHTML = '';
        
        var skeleton = document.createElement('div');
        skeleton.className = 'detail-header-skeleton';
        container.appendChild(skeleton);
    }
    
    function hide(container) {
        if (container) {
            container.innerHTML = '';
        }
    }
    
    // 全局加载遮罩
    function showOverlay() {
        var overlay = document.getElementById('loading-overlay');
        if (!overlay) {
            overlay = document.createElement('div');
            overlay.id = 'loading-overlay';
            overlay.className = 'loading-overlay';
            overlay.innerHTML = 
                '<div class="loading-spinner">' +
                    '<div class="spinner"></div>' +
                    '<p class="loading-text">加载中...</p>' +
                '</div>';
            document.body.appendChild(overlay);
        }
        overlay.style.display = 'flex';
    }
    
    function hideOverlay() {
        var overlay = document.getElementById('loading-overlay');
        if (overlay) {
            overlay.style.display = 'none';
        }
    }
    
    return {
        showRestaurantCard: showRestaurantCard,
        showMapCard: showMapCard,
        showGallery: showGallery,
        showDetailHeader: showDetailHeader,
        hide: hide,
        showOverlay: showOverlay,
        hideOverlay: hideOverlay
    };
})();

window.SkeletonLoader = SkeletonLoader;