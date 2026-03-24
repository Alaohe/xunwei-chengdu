/**
 * 地图页面模块 - 高德地图版 
 * 优化版：简化滑动逻辑，修复鬼影和隐藏问题
 */

var MapModule = (function () {
    var map = null;
    var userMarker = null;
    var restaurantMarkers = [];
    var restaurantList = [];
    var currentIndex = 0;
    var isAnimating = false;
    var userPosition = null;

    var YIBIN_CENTER = [28.7519, 104.6308];

    /**
     * 获取屏幕宽度
     */
    function getScreenWidth() {
        return window.innerWidth || 
               document.documentElement.clientWidth || 
               document.body.clientWidth || 
               360;
    }

    function initMap() {
        if (map) return;
        var mapContainer = document.getElementById('map-container');
        if (!mapContainer) return;

        mapContainer.innerHTML = '<div style="display:flex;align-items:center;justify-content:center;height:100%;color:#888;">地图加载中...</div>';

        map = new AMap.Map('map-container', {
            zoom: 13,
            center: YIBIN_CENTER,
            mapStyle: 'amap://styles/whitesmoke',
            viewMode: '2D',
            resizeEnable: true,
            pitch: 0,
            rotation: 0,
            zoomEnable: true,
            dragEnable: true
        });

        map.on('complete', function () {
            console.log('地图加载完成');
            var loadingEl = mapContainer.querySelector('div');
            if (loadingEl) loadingEl.remove();
            setTimeout(function () {
                updateSliderPosition(false);
            }, 100);
        });

        map.on('error', function () {
            console.error('地图加载失败');
            mapContainer.innerHTML = '<div style="display:flex;align-items:center;justify-content:center;height:100%;color:#888;flex-direction:column;gap:10px;"><div>地图加载失败</div><button style="padding:8px 16px;background:#E53935;color:white;border:none;border-radius:20px;cursor:pointer;" onclick="location.reload()">重新加载</button></div>';
        });

        getUserLocation();
        loadRestaurants();
        initFilters();
        initSwipeGesture();
        window.addEventListener('resize', handleResize);
    }

    function handleResize() {
        renderCards();
        updateSliderPosition(false);
    }

    function getUserLocation() {
        AMap.plugin('AMap.Geolocation', function () {
            var geolocation = new AMap.Geolocation({
                enableHighAccuracy: true,
                timeout: 8000,
                maximumAge: 60000,
                showButton: false,
                showMarker: false,
                showCircle: false
            });

            geolocation.getCurrentPosition(function (status, result) {
                if (status === 'complete') {
                    userPosition = {
                        latitude: result.position.lat,
                        longitude: result.position.lng
                    };
                    addUserMarker(userPosition.latitude, userPosition.longitude);
                    map.setCenter([userPosition.longitude, userPosition.latitude]);
                    updateDistances();
                    console.log('定位成功:', userPosition);
                } else {
                    console.log('定位失败，使用默认位置:', result);
                    userPosition = {
                        latitude: YIBIN_CENTER[0],
                        longitude: YIBIN_CENTER[1]
                    };
                }
            });
        });
    }

    function addUserMarker(lat, lng) {
        if (userMarker) userMarker.setMap(null);
        userMarker = new AMap.Marker({
            position: [lng, lat],
            icon: new AMap.Icon({
                size: new AMap.Size(24, 24),
                image: 'data:image/svg+xml;base64,' + btoa('<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8" fill="#4A90E2" stroke="#fff" stroke-width="3"/></svg>'),
                imageSize: new AMap.Size(24, 24)
            }),
            offset: new AMap.Pixel(-12, -12),
            zIndex: 100
        });
        userMarker.setMap(map);
    }

    function loadRestaurants() {
        var restaurants = window.YibinData ? window.YibinData.getAll() : [];
        if (window.Storage && window.Storage.filterHiddenRestaurants) {
            restaurants = window.Storage.filterHiddenRestaurants(restaurants);
        }
        restaurantList = restaurants;
        currentIndex = 0;
        
        preloadImages(restaurants);
        addRestaurantMarkers();
        renderCards();
        updateIndicator();
        addNavButtons();
        setTimeout(function () {
            fitMapToMarkers();
        }, 500);
    }

    function preloadImages(restaurants) {
        restaurants.forEach(function (restaurant) {
            if (restaurant.image) {
                var img = new Image();
                img.src = restaurant.image;
            }
        });
    }

    function fitMapToMarkers() {
        if (!map || restaurantMarkers.length === 0) return;
        var bounds = new AMap.Bounds();
        restaurantMarkers.forEach(function (marker) {
            var pos = marker.getPosition();
            bounds.extend(pos);
        });
        map.setBounds(bounds, [80, 80, 80, 200]);
        setTimeout(function () {
            var currentZoom = map.getZoom();
            if (currentZoom > 14) {
                map.setZoom(14);
            }
        }, 100);
    }

    function addRestaurantMarkers() {
        restaurantMarkers.forEach(function (marker) {
            marker.setMap(null);
        });
        restaurantMarkers = [];
        
        restaurantList.forEach(function (restaurant, index) {
            var normalIcon = new AMap.Icon({
                size: new AMap.Size(28, 35),
                image: 'data:image/svg+xml;base64,' + btoa('<svg xmlns="http://www.w3.org/2000/svg" width="28" height="35" viewBox="0 0 28 35"><path d="M14 0C6.268 0 0 6.268 0 14C0 24.5 14 35 14 35C14 35 28 24.5 28 14C28 6.268 21.732 0 14 0Z" fill="#D82424"/><circle cx="14" cy="14" r="6" fill="white"/></svg>'),
                imageSize: new AMap.Size(28, 35)
            });
            var activeIcon = new AMap.Icon({
                size: new AMap.Size(36, 45),
                image: 'data:image/svg+xml;base64,' + btoa('<svg xmlns="http://www.w3.org/2000/svg" width="36" height="45" viewBox="0 0 36 45"><path d="M18 0C8.061 0 0 8.061 0 18C0 31.5 18 45 18 45C18 45 36 31.5 36 18C36 8.061 27.932 0 18 0Z" fill="#B01A1A"/><circle cx="18" cy="18" r="8" fill="white"/></svg>'),
                imageSize: new AMap.Size(36, 45)
            });
            var marker = new AMap.Marker({
                position: [restaurant.longitude, restaurant.latitude],
                icon: normalIcon,
                offset: new AMap.Pixel(-14, -35),
                zIndex: 50,
                extData: {
                    index: index,
                    normalIcon: normalIcon,
                    activeIcon: activeIcon,
                    restaurant: restaurant
                }
            });
            marker.on('click', function () {
                var idx = this.getExtData().index;
                selectRestaurant(idx);
            });
            marker.on('mouseover', function () {
                this.setzIndex(100);
            });
            marker.on('mouseout', function () {
                this.setzIndex(50);
            });
            marker.setMap(map);
            restaurantMarkers.push(marker);
        });
        updateMarkerHighlight();
    }

    function updateMarkerHighlight() {
        if (restaurantMarkers.length === 0) return;
        restaurantMarkers.forEach(function (marker, index) {
            var extData = marker.getExtData();
            if (index === currentIndex) {
                marker.setIcon(extData.activeIcon);
                marker.setOffset(new AMap.Pixel(-18, -45));
                marker.setzIndex(200);
            } else {
                marker.setIcon(extData.normalIcon);
                marker.setOffset(new AMap.Pixel(-14, -35));
                marker.setzIndex(50);
            }
        });
    }

    /**
     * 创建单个卡片HTML
     */
    function createCardHTML(restaurant) {
        var tagsHTML = restaurant.tags.map(function (t) { return '<span class="tag">' + t + '</span>'; }).join('');
        return '<div class="map-restaurant-card" data-id="' + restaurant.id + '">' +
            '<div class="card-image-wrapper">' +
            '<img src="' + restaurant.image + '" alt="' + restaurant.name + '" class="card-image" onerror="this.src=\'src/images/restaurants/hotpot.jpg\'">' +
            '</div>' +
            '<div class="card-info">' +
            '<h3 class="restaurant-name">' + restaurant.name + '</h3>' +
            '<div class="restaurant-tags">' + tagsHTML + '</div>' +
            '<div class="restaurant-meta">' +
            '<div class="restaurant-rating">' +
            '<svg class="star-icon" width="16" height="16" viewBox="0 0 24 24" fill="#FFD111"><path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"/></svg>' +
            '<span class="rating-value">' + restaurant.rating + '</span>' +
            '</div>' +
            '<span class="meta-item">' + restaurant.distance + '</span>' +
            '<span class="meta-item">' + restaurant.price + '</span>' +
            '</div>' +
            '</div></div>';
    }

    /**
     * 渲染所有卡片（水平排列）
     */
    function renderCards() {
        var slider = document.getElementById('map-card-slider');
        if (!slider || restaurantList.length === 0) return;

        var screenWidth = getScreenWidth();
        var cardWidth = Math.min(300, screenWidth - 64);
        var cardMarginLeft = (screenWidth - cardWidth) / 2;
        
        // 渲染所有卡片
        var html = '';
        restaurantList.forEach(function (restaurant) {
            html += createCardHTML(restaurant);
        });
        
        slider.innerHTML = html;
        slider.style.display = 'flex';
        slider.style.width = (screenWidth * restaurantList.length) + 'px';
        slider.style.transition = 'none';
        slider.style.transform = 'translateX(0px)';
        
        // 设置每个卡片宽度和居中边距
        slider.querySelectorAll('.map-restaurant-card').forEach(function (card) {
            card.style.width = cardWidth + 'px';
            card.style.flexShrink = '0';
            card.style.marginLeft = cardMarginLeft + 'px';
            card.style.marginRight = cardMarginLeft + 'px';
        });
        
        bindCardClickEvents();
    }

    function bindCardClickEvents() {
        var slider = document.getElementById('map-card-slider');
        if (!slider) return;
        slider.querySelectorAll('.map-restaurant-card').forEach(function (card) {
            card.addEventListener('click', function () {
                var id = this.getAttribute('data-id');
                if (window.App) window.App.showRestaurantDetail(id);
            });
        });
    }

    /**
     * 更新滑块位置
     * @param {boolean} animate - 是否使用动画
     */
    function updateSliderPosition(animate) {
        var slider = document.getElementById('map-card-slider');
        if (!slider || restaurantList.length === 0) return;

        var screenWidth = getScreenWidth();
        var offset = -currentIndex * screenWidth;

        if (animate !== false) {
            slider.style.transition = 'transform 0.3s ease-out';
        } else {
            slider.style.transition = 'none';
        }
        
        slider.style.transform = 'translateX(' + offset + 'px)';
    }

    function updateIndicator() {
        var indicator = document.getElementById('map-card-indicator');
        if (!indicator || restaurantList.length === 0) return;
        var html = '';
        var total = restaurantList.length;
        for (var i = 0; i < total; i++) {
            html += '<div class="indicator-dot' + (i === currentIndex ? ' active' : '') + '"></div>';
        }
        indicator.innerHTML = html;
    }

    function selectRestaurant(index) {
        if (isAnimating) return;
        currentIndex = index;
        updateSliderPosition(true);
        updateIndicator();
        updateMarkerHighlight();
        centerMapOnCurrent();
    }

    function centerMapOnCurrent() {
        if (!restaurantList[currentIndex] || !map) return;
        var restaurant = restaurantList[currentIndex];
        map.setCenter([restaurant.longitude, restaurant.latitude]);
    }

    /**
     * 向后切换
     */
    function moveNext() {
        if (isAnimating || restaurantList.length === 0) return;
        
        currentIndex = (currentIndex + 1) % restaurantList.length;
        updateSliderPosition(true);
        updateIndicator();
        updateMarkerHighlight();
        centerMapOnCurrent();
    }

    /**
     * 向前切换
     */
    function movePrev() {
        if (isAnimating || restaurantList.length === 0) return;
        
        currentIndex = (currentIndex - 1 + restaurantList.length) % restaurantList.length;
        updateSliderPosition(true);
        updateIndicator();
        updateMarkerHighlight();
        centerMapOnCurrent();
    }

    function addNavButtons() {
        var card = document.getElementById('map-bottom-card');
        if (!card) return;
        
        // 移除旧按钮
        var oldBtns = card.querySelectorAll('.map-card-nav');
        oldBtns.forEach(function (btn) { btn.remove(); });
        
        var prevBtn = document.createElement('button');
        prevBtn.className = 'map-card-nav map-card-nav-left';
        prevBtn.innerHTML = '<svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M11.25 3.75L5.25 9L11.25 14.25" stroke="#1F1F1F" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
        prevBtn.onclick = movePrev;
        var nextBtn = document.createElement('button');
        nextBtn.className = 'map-card-nav map-card-nav-right';
        nextBtn.innerHTML = '<svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M6.75 3.75L12.75 9L6.75 14.25" stroke="#1F1F1F" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
        nextBtn.onclick = moveNext;
        card.appendChild(prevBtn);
        card.appendChild(nextBtn);
    }

    function initSwipeGesture() {
        var container = document.getElementById('map-bottom-card');
        if (!container) return;
        
        var startX = 0;
        var startY = 0;
        var isDragging = false;
        var hasMoved = false;

        container.addEventListener('touchstart', function (e) {
            startX = e.touches[0].clientX;
            startY = e.touches[0].clientY;
            isDragging = true;
            hasMoved = false;
        }, { passive: true });

        container.addEventListener('touchmove', function (e) {
            if (!isDragging) return;
            var currentX = e.touches[0].clientX;
            var currentY = e.touches[0].clientY;
            var diffX = currentX - startX;
            var diffY = currentY - startY;

            // 水平滑动优先
            if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 5) {
                hasMoved = true;
                var slider = document.getElementById('map-card-slider');
                if (slider) {
                    var screenWidth = getScreenWidth();
                    var baseOffset = -currentIndex * screenWidth;
                    // 跟随手指移动，但有阻尼效果
                    var dragOffset = diffX * 0.5;
                    slider.style.transition = 'none';
                    slider.style.transform = 'translateX(' + (baseOffset + dragOffset) + 'px)';
                }
            }
        }, { passive: true });

        container.addEventListener('touchend', function (e) {
            if (!isDragging) return;
            isDragging = false;

            var slider = document.getElementById('map-card-slider');
            if (!slider) return;

            if (hasMoved) {
                var endX = e.changedTouches[0].clientX;
                var diff = startX - endX;

                if (Math.abs(diff) > 50) {
                    if (diff > 0) {
                        moveNext();
                    } else {
                        movePrev();
                    }
                } else {
                    // 回弹到原位
                    updateSliderPosition(true);
                }
            }
        });
    }

    function initFilters() {
        if (window.FilterDropdown) {
            window.FilterDropdown.init();
        }
    }

    function applyFilter(type) {
        var restaurants = window.YibinData ? window.YibinData.getAll() : [];
        if (type === 'distance') {
            if (userPosition) {
                var sorted = window.YibinData.getByDistance(userPosition.latitude, userPosition.longitude);
                restaurants = sorted.map(function (item) { return item.restaurant; });
            } else {
                showNotification('正在获取位置信息...');
                return;
            }
        } else if (type === 'rating') {
            restaurants = restaurants.slice().sort(function (a, b) { return b.rating - a.rating; });
        } else if (type === 'cuisine') {
            var cuisines = window.YibinData.getCuisines();
            if (cuisines && cuisines.length > 0) {
                var selected = showCuisineSelector(cuisines);
                if (selected) {
                    restaurants = window.YibinData.getByCuisine(selected);
                } else {
                    return;
                }
            }
        }
        if (window.Storage && window.Storage.filterHiddenRestaurants) {
            restaurants = window.Storage.filterHiddenRestaurants(restaurants);
        }
        if (restaurants.length === 0) {
            showNotification('没有找到符合条件的餐厅');
            return;
        }
        restaurantList = restaurants;
        currentIndex = 0;
        addRestaurantMarkers();
        renderCards();
        updateIndicator();
        setTimeout(function () {
            fitMapToMarkers();
        }, 300);
    }

    function showCuisineSelector(cuisines) {
        var html = '<div class="cuisine-selector-overlay" id="cuisine-selector">' +
            '<div class="cuisine-selector-content">' +
            '<div class="cuisine-selector-header">' +
            '<h3>选择菜系</h3>' +
            '<button class="cuisine-selector-close" onclick="MapModule.closeCuisineSelector()">✕</button>' +
            '</div>' +
            '<div class="cuisine-selector-list">' +
            cuisines.map(function (c) {
                return '<div class="cuisine-option" onclick="MapModule.selectCuisine(\'' + c + '\')">' + c + '</div>';
            }).join('') +
            '</div>' +
            '</div>' +
            '</div>';
        document.body.insertAdjacentHTML('beforeend', html);
        return null;
    }

    var selectedCuisine = null;

    function selectCuisine(cuisine) {
        selectedCuisine = cuisine;
        closeCuisineSelector();
        var restaurants = window.YibinData ? window.YibinData.getByCuisine(cuisine) : [];
        if (window.Storage && window.Storage.filterHiddenRestaurants) {
            restaurants = window.Storage.filterHiddenRestaurants(restaurants);
        }
        if (restaurants.length === 0) {
            showNotification('没有找到符合条件的餐厅');
            return;
        }
        restaurantList = restaurants;
        currentIndex = 0;
        addRestaurantMarkers();
        renderCards();
        updateIndicator();
        setTimeout(function () {
            fitMapToMarkers();
        }, 300);
    }

    function closeCuisineSelector() {
        var selector = document.getElementById('cuisine-selector');
        if (selector) selector.remove();
    }

    function showNotification(message) {
        var existing = document.querySelector('.map-notification');
        if (existing) existing.remove();
        var notification = document.createElement('div');
        notification.className = 'map-notification';
        notification.textContent = message;
        notification.style.cssText = 'position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);background:rgba(0,0,0,0.8);color:white;padding:12px 24px;border-radius:20px;z-index:10000;font-size:14px;';
        document.body.appendChild(notification);
        setTimeout(function () {
            notification.remove();
        }, 2000);
    }

    function updateDistances() {
        if (!userPosition || !window.YibinData) return;
        var sorted = window.YibinData.getByDistance(userPosition.latitude, userPosition.longitude);
        sorted.forEach(function (item) {
            item.restaurant.distance = item.distanceText;
        });
    }

    function updateRestaurants(restaurants) {
        if (!restaurants || restaurants.length === 0) return;
        restaurantList = restaurants;
        currentIndex = 0;
        addRestaurantMarkers();
        renderCards();
        updateIndicator();
        if (restaurantList[currentIndex]) {
            var first = restaurantList[currentIndex];
            map.setCenter([first.longitude, first.latitude]);
        }
    }

    function getUserPosition() {
        return userPosition;
    }

    return {
        init: initMap,
        next: moveNext,
        prev: movePrev,
        select: selectRestaurant,
        updateRestaurants: updateRestaurants,
        getUserPosition: getUserPosition,
        applyFilter: applyFilter,
        selectCuisine: selectCuisine,
        closeCuisineSelector: closeCuisineSelector
    };
})();

window.MapModule = MapModule;