/**
 * 寻味宜宾 - 主交互脚本
 */

document.addEventListener('DOMContentLoaded', function () {
    initMobileFeatures();
    initNavigation();
    initSearchBox();
    initLocation();
    initModules();
    initFrameToggle();

    if (window.Storage && window.Storage.cleanInvalidData) {
        window.Storage.cleanInvalidData();
    }

    setTimeout(function () {
        initCategoryWidgets();
    }, 100);
});

function initMobileFeatures() {
    if (window.MobileApp) {
        window.MobileApp.init();
    }
    if (window.TouchGestures) {
        window.TouchGestures.init();
    }
    if (window.PerformanceOptimizer) {
        window.PerformanceOptimizer.init();
    }
}

var userPosition = null;

var previousPageId = 'page-home';

function initLocation() {
    if (window.MobileApp && window.MobileApp.isNativeApp()) {
        window.MobileApp.getCurrentPosition().then(function(pos) {
            userPosition = pos;
            console.log('用户位置:', userPosition);
            initHomePage();
        });
    } else if (window.LocationUtil) {
        userPosition = window.LocationUtil.simulateLocation();
        console.log('用户位置:', userPosition);
        initHomePage();
    } else {
        initHomePage();
    }
}

function initModules() {
    if (window.RecommendModule) {
        window.RecommendModule.init();
    }
}

function initNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', function () {
            const targetPageId = this.getAttribute('data-page');

            // 保存当前页面作为后续返回的来源（但如果是去详情页则不保存）
            if (targetPageId !== 'page-detail') {
                previousPageId = targetPageId;
            }

            switchPage(targetPageId);
            navItems.forEach(nav => nav.classList.remove('active'));
            this.classList.add('active');
            if (targetPageId === 'page-favorite' && window.FavoritePage) {
                window.FavoritePage.render();
            } else if (targetPageId === 'page-profile' && window.ProfilePage) {
                window.ProfilePage.render();
            } else if (targetPageId === 'page-map' && window.MapModule) {
                window.MapModule.init();
            }
        });
    });

    initMapFilters();
}

function initMapFilters() {
    const filterItems = document.querySelectorAll('.map-filter-bar .filter-item');
    filterItems.forEach(item => {
        item.addEventListener('click', function () {
            const filterType = this.getAttribute('data-filter');
            if (window.MapModule && window.MapModule.applyFilter) {
                window.MapModule.applyFilter(filterType);
            }
            filterItems.forEach(f => f.classList.remove('active'));
            this.classList.add('active');
        });
    });
}

function switchPage(pageId) {
    document.querySelectorAll('.page').forEach(page => page.classList.remove('active'));
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.classList.add('active');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

function initHomePage() {
    const restaurantList = document.querySelector('#page-home .restaurant-list');
    if (!restaurantList) return;

    // 显示骨架屏
    if (window.SkeletonLoader) {
        window.SkeletonLoader.showRestaurantCard(restaurantList);
    }

    // 模拟加载延迟，让骨架屏可见
    setTimeout(function () {
        renderRestaurantList(restaurantList);
    }, 300);
}

function renderRestaurantList(restaurantList) {
    if (!restaurantList || !window.YibinData) {
        if (window.SkeletonLoader) {
            window.SkeletonLoader.hide(restaurantList);
        }
        return;
    }

    var allRestaurants = window.YibinData.getAll();
    var hiddenCount = window.Storage ? window.Storage.getHiddenRestaurants().length : 0;
    var restaurants = allRestaurants;

    if (window.Storage && window.Storage.filterHiddenRestaurants) {
        restaurants = window.Storage.filterHiddenRestaurants(restaurants);
    }

    var parentContainer = restaurantList.parentElement;

    var hiddenInfoEl = parentContainer.querySelector('.hidden-restaurants-info');
    if (hiddenInfoEl) hiddenInfoEl.remove();

    if (hiddenCount > 0) {
        var hiddenInfo = document.createElement('div');
        hiddenInfo.className = 'hidden-restaurants-info';
        hiddenInfo.innerHTML = '<span>已隐藏 ' + hiddenCount + ' 家餐厅</span>' +
            '<button class="show-hidden-btn" onclick="App.showHiddenRestaurants()">管理隐藏</button>';
        parentContainer.insertBefore(hiddenInfo, restaurantList);
    }

    // 计算距离并排序
    var restaurantsWithDistance = restaurants.map(function (r) {
        var distance = r.distance;
        if (userPosition && r.latitude && r.longitude) {
            var dist = window.YibinData.calculateDistance(
                userPosition.latitude, userPosition.longitude,
                r.latitude, r.longitude
            );
            distance = window.YibinData.formatDistance(dist);
        }
        return { restaurant: r, distance: distance };
    });

    // 按距离排序
    restaurantsWithDistance.sort(function (a, b) {
        return parseFloat(a.distance) - parseFloat(b.distance);
    });

    restaurantList.innerHTML = restaurantsWithDistance.slice(0, 4).map(function (item) {
        var r = item.restaurant;
        var dist = item.distance;
        return '<div class="restaurant-card" data-id="' + r.id + '">' +
            '<div class="card-image-wrapper">' +
            '<img src="' + r.image + '" alt="' + r.name + '" class="card-image">' +
            '<button class="hide-btn" data-id="' + r.id + '" title="隐藏这家餐厅">✕</button>' +
            '<button class="favorite-btn ' + (window.Storage && window.Storage.isFavorite(r.id) ? 'active' : '') + '" data-id="' + r.id + '">' +
            '<svg width="20" height="20" viewBox="0 0 24 24" fill="' + (window.Storage && window.Storage.isFavorite(r.id) ? 'currentColor' : 'none') + '">' +
            '<path d="M12 21.35L10.55 20.03C5.4 15.36 2 12.27 2 8.5C2 5.41 4.42 3 7.5 3C9.24 3 10.91 3.81 12 5.08C13.09 3.81 14.76 3 16.5 3C19.58 3 22 5.41 22 8.5C22 12.27 18.6 15.36 13.45 20.03L12 21.35Z" stroke="currentColor" stroke-width="2"/>' +
            '</svg>' +
            '</button>' +
            '</div>' +
            '<div class="card-info">' +
            '<h3 class="restaurant-name">' + r.name + '</h3>' +
            '<div class="restaurant-tags">' + r.tags.map(function (t) { return '<span class="tag">' + t + '</span>'; }).join('') + '</div>' +
            '<div class="restaurant-meta">' +
            '<div class="restaurant-rating">' +
            '<svg class="star-icon" width="16" height="16" viewBox="0 0 24 24" fill="#FFD111"><path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"/></svg>' +
            '<span class="rating-value">' + r.rating + '</span>' +
            '</div>' +
            '<span class="restaurant-distance">' + dist + '</span>' +
            '<span class="restaurant-price">' + r.price + '</span>' +
            '</div>' +
            '</div>' +
            '</div>';
    }).join('');
    initRestaurantCards();
}

function initRestaurantCards() {
    document.querySelectorAll('.restaurant-card').forEach(card => {
        card.addEventListener('click', function (e) {
            if (e.target.closest('.favorite-btn')) return;
            if (e.target.closest('.hide-btn')) return;
            showRestaurantDetail(this.getAttribute('data-id'));
        });
    });
    document.querySelectorAll('.favorite-btn').forEach(btn => {
        btn.addEventListener('click', function (e) {
            e.stopPropagation();
            const id = parseInt(this.dataset.id);
            if (window.Storage) {
                if (window.Storage.isFavorite(id)) {
                    window.Storage.removeFavorite(id);
                    showNotification('已取消收藏');
                } else {
                    window.Storage.addFavorite(id);
                    showNotification('收藏成功');
                }
                const isFav = window.Storage.isFavorite(id);
                this.classList.toggle('active', isFav);
                this.querySelector('svg').setAttribute('fill', isFav ? 'currentColor' : 'none');
            }
        });
    });
    document.querySelectorAll('.hide-btn').forEach(btn => {
        btn.addEventListener('click', function (e) {
            e.stopPropagation();
            const id = parseInt(this.dataset.id);
            if (window.Storage) {
                window.Storage.addHiddenRestaurant(id);
                showNotification('已隐藏这家餐厅');
                initHomePage();
            }
        });
    });
}

function initSearchBox() {
    const searchBox = document.querySelector('.search-box');
    if (searchBox) {
        searchBox.addEventListener('click', function () {
            if (window.SearchModal) window.SearchModal.open();
        });
    }
}

function showRestaurantDetail(id) {
    var restaurant = window.YibinData ? window.YibinData.getById(id) : null;
    if (!restaurant) {
        showNotification('餐厅信息不存在');
        return;
    }

    // 保存当前活动页面作为返回目标
    var activePage = document.querySelector('.page.active');
    if (activePage) {
        previousPageId = activePage.id;
    }

    switchPage('page-detail');
    document.querySelectorAll('.nav-item').forEach(function (n) { n.classList.remove('active'); });

    // 使用 DetailPage 组件渲染详情页
    if (window.DetailPage) {
        window.DetailPage.render(id);
    }
}

function bindDetailEvents(restaurantId) {
    var detailFavBtn = document.querySelector('.detail-favorite-btn');
    if (detailFavBtn) {
        detailFavBtn.addEventListener('click', function () {
            var id = parseInt(this.dataset.id);
            if (window.Storage) {
                if (window.Storage.isFavorite(id)) {
                    window.Storage.removeFavorite(id);
                    showNotification('已取消收藏');
                } else {
                    window.Storage.addFavorite(id);
                    showNotification('收藏成功');
                }
                showRestaurantDetail(id);
            }
        });
    }
    var favAction = document.querySelector('.favorite-action');
    if (favAction) {
        favAction.addEventListener('click', function () {
            var id = parseInt(this.dataset.id);
            if (window.Storage) {
                if (window.Storage.isFavorite(id)) {
                    window.Storage.removeFavorite(id);
                    showNotification('已取消收藏');
                } else {
                    window.Storage.addFavorite(id);
                    showNotification('收藏成功');
                }
                showRestaurantDetail(id);
            }
        });
    }
    var ratingAction = document.querySelector('.rating-action');
    if (ratingAction) {
        ratingAction.addEventListener('click', function () {
            var id = this.dataset.id;
            if (window.RatingModal) window.RatingModal.open(id);
        });
    }
}

function goBack() {
    switchPage(previousPageId);
    document.querySelectorAll('.nav-item').forEach(function (n) {
        if (n.dataset.page === previousPageId) n.classList.add('active');
        else n.classList.remove('active');
    });
}

function showNotification(message) {
    var existing = document.querySelector('.notification');
    if (existing) existing.remove();

    var notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(function () {
        notification.classList.add('show');
    }, 10);

    setTimeout(function () {
        notification.classList.remove('show');
        setTimeout(function () {
            notification.remove();
        }, 300);
    }, 2000);
}

// 初始化iPhone边框开关
function initFrameToggle() {
    var toggleBtn = document.getElementById('frame-toggle');
    if (!toggleBtn) return;

    // 从localStorage读取状态
    var isEnabled = localStorage.getItem('iphone-frame-enabled') === 'true';
    if (isEnabled) {
        document.body.classList.add('iphone-frame-enabled');
    }

    toggleBtn.addEventListener('click', function () {
        // 切换状态
        document.body.classList.toggle('iphone-frame-enabled');
        // 获取切换后的新状态
        var newState = document.body.classList.contains('iphone-frame-enabled');
        // 保存新状态
        localStorage.setItem('iphone-frame-enabled', newState);
    });
}

// 图片懒加载功能
function initLazyLoad() {
    var lazyImages = document.querySelectorAll('img[data-src]');

    if ('IntersectionObserver' in window) {
        var imageObserver = new IntersectionObserver(function (entries, observer) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    var img = entry.target;
                    loadImage(img);
                    observer.unobserve(img);
                }
            });
        }, {
            rootMargin: '50px 0px',
            threshold: 0.01
        });

        lazyImages.forEach(function (img) {
            imageObserver.observe(img);
        });
    } else {
        // 降级处理：直接加载所有图片
        lazyImages.forEach(function (img) {
            loadImage(img);
        });
    }
}

function loadImage(img) {
    var src = img.getAttribute('data-src');
    if (!src) return;

    img.src = src;
    img.onload = function () {
        img.classList.add('loaded');
        img.removeAttribute('data-src');
    };
    img.onerror = function () {
        img.classList.add('image-error');
        img.removeAttribute('data-src');
    };
}

// 为图片添加懒加载属性
function setupLazyImages(container) {
    var images = container ? container.querySelectorAll('img[src]') : document.querySelectorAll('img[src]');
    images.forEach(function (img) {
        if (!img.hasAttribute('data-src') && img.src) {
            img.setAttribute('data-src', img.src);
            img.removeAttribute('src');
            img.style.opacity = '0';
        }
    });
    initLazyLoad();
}

function initCategoryWidgets() {
    var widgets = document.querySelectorAll('.category-widget');
    widgets.forEach(function (widget) {
        var header = widget.querySelector('.widget-header');
        if (header) {
            header.addEventListener('click', function () {
                widget.classList.toggle('expanded');
            });
        }

        var items = widget.querySelectorAll('.widget-item');
        items.forEach(function (item) {
            item.addEventListener('click', function () {
                var id = this.getAttribute('data-id');
                if (window.App) window.App.showRestaurantDetail(id);
            });
        });
    });
}

function showHiddenRestaurants() {
    var hiddenIds = window.Storage ? window.Storage.getHiddenRestaurants() : [];
    if (hiddenIds.length === 0) {
        showNotification('没有隐藏的餐厅');
        return;
    }

    var restaurants = hiddenIds.map(function (id) {
        return window.YibinData ? window.YibinData.getById(id) : null;
    }).filter(function (r) { return r; });

    var modalHtml = '<div class="modal-overlay hidden-restaurants-modal">' +
        '<div class="modal-content">' +
        '<div class="modal-header">' +
        '<h3 class="modal-title">管理隐藏餐厅</h3>' +
        '<button class="modal-close" onclick="App.closeHiddenRestaurantsModal()">✕</button>' +
        '</div>' +
        '<div class="modal-body">' +
        '<div class="hidden-restaurants-list">' +
        restaurants.map(function (r) {
            return '<div class="hidden-restaurant-item">' +
                '<div class="hidden-restaurant-info">' +
                '<img src="' + r.image + '" alt="' + r.name + '" class="hidden-restaurant-img">' +
                '<div class="hidden-restaurant-details">' +
                '<h4>' + r.name + '</h4>' +
                '<p>' + r.address.substring(0, 20) + '...</p>' +
                '</div>' +
                '</div>' +
                '<button class="restore-btn" data-id="' + r.id + '" onclick="App.restoreRestaurant(' + r.id + ')">恢复</button>' +
                '</div>';
        }).join('') +
        '</div>' +
        (hiddenIds.length > restaurants.length ? '<p style="color: #999; text-align: center; padding: 10px;">部分餐厅数据已失效</p>' : '') +
        '</div>' +
        '</div>' +
        '</div>';

    document.body.insertAdjacentHTML('beforeend', modalHtml);
}

function closeHiddenRestaurantsModal() {
    var modal = document.querySelector('.hidden-restaurants-modal');
    if (modal) modal.remove();
}

function restoreRestaurant(id) {
    if (window.Storage) {
        window.Storage.removeHiddenRestaurant(id);
        showNotification('已恢复餐厅');
        closeHiddenRestaurantsModal();
        initHomePage();
    }
}

window.App = {
    showNotification: showNotification,
    showRestaurantDetail: showRestaurantDetail,
    goBack: goBack,
    initLazyLoad: initLazyLoad,
    setupLazyImages: setupLazyImages,
    showHiddenRestaurants: showHiddenRestaurants,
    closeHiddenRestaurantsModal: closeHiddenRestaurantsModal,
    restoreRestaurant: restoreRestaurant
};