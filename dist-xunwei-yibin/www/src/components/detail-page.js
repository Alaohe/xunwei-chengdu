/**
 * 详情页组件
 */

var DetailPage = (function() {
    var currentRestaurant = null;
    
    function render(restaurantId) {
        var restaurant = window.YibinData ? window.YibinData.getById(restaurantId) : null;
        if (!restaurant) {
            console.log('餐厅数据不存在，ID:', restaurantId);
            if (window.App) window.App.showNotification('餐厅信息不存在');
            return;
        }
        currentRestaurant = restaurant;
        renderMainImage(restaurant);
        renderBasicInfo(restaurant);
        renderGallery(restaurant);
        renderUserRating(restaurant);
        updateFavoriteButton(restaurant.id);
        bindEvents(restaurant);
    }
    
    function renderMainImage(restaurant) {
        var mainImage = document.querySelector('.detail-main-image');
        if (mainImage) {
            mainImage.src = restaurant.image;
            mainImage.alt = restaurant.name;
        }
    }
    
    function renderBasicInfo(restaurant) {
        setText('.detail-name', restaurant.name);
        setText('.rating-value', restaurant.rating);
        var tagsEl = document.querySelector('.detail-tags');
        if (tagsEl) {
            tagsEl.innerHTML = restaurant.tags.map(function(tag) {
                return '<span class="tag">' + tag + '</span>';
            }).join('');
        }
        setText('.info-address', restaurant.address || '暂无地址信息');
        setText('.info-phone', restaurant.phone || '暂无电话');
        setText('.info-hours', restaurant.businessHours || '暂无营业时间');
        setText('.detail-desc', restaurant.description || '暂无介绍');
    }
    
    function setText(selector, text) {
        var el = document.querySelector(selector);
        if (el) el.textContent = text;
    }
    
    function renderGallery(restaurant) {
        var galleryContainer = document.querySelector('.detail-gallery');
        if (!galleryContainer) return;
        var images = restaurant.gallery && restaurant.gallery.length > 0 ? restaurant.gallery : [restaurant.image];
        if (window.ImageGallery) {
            window.ImageGallery.render(galleryContainer, images);
        }
    }
    
    function renderUserRating(restaurant) {
        var ratingContainer = document.querySelector('.detail-user-rating');
        if (!ratingContainer) return;
        var userRating = window.Storage ? window.Storage.getRatingByRestaurant(restaurant.id) : null;
        if (userRating) {
            var starsHtml = '';
            for (var i = 1; i <= 5; i++) {
                starsHtml += i <= userRating.score 
                    ? '<svg width="18" height="18" viewBox="0 0 24 24"><path fill="#FFD700" d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/><path fill="#FFC107" d="M12 4l2.09 4.26 4.91.72-3.5 3.41.83 4.79L12 15.77l-4.33 2.41.83-4.79L5 8.98l4.91-.72L12 4z"/></svg>'
                    : '<svg width="18" height="18" viewBox="0 0 24 24"><path fill="none" stroke="#E0E0E0" stroke-width="1.5" d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>';
            }
            ratingContainer.innerHTML = '<h3>我的评价</h3><div class="user-rating-content"><div class="user-rating-stars">' + starsHtml + '</div><p class="user-rating-comment">' + (userRating.comment || '暂无评价内容') + '</p><span class="user-rating-date">' + formatDate(userRating.date) + '</span></div>';
        } else {
            ratingContainer.innerHTML = '<h3>我的评价</h3><div class="user-rating-content"><p class="user-rating-comment" style="color: var(--color-text-secondary);">暂未评价，点击下方按钮进行评价</p></div>';
        }
    }
    
    function updateFavoriteButton(restaurantId) {
        var favoriteBtn = document.querySelector('.detail-favorite-btn');
        var isFavorite = window.Storage ? window.Storage.isFavorite(restaurantId) : false;
        if (favoriteBtn) {
            favoriteBtn.classList.toggle('active', isFavorite);
            favoriteBtn.innerHTML = isFavorite 
                ? '<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M12 21.35L10.55 20.03C5.4 15.36 2 12.27 2 8.5C2 5.41 4.42 3 7.5 3C9.24 3 10.91 3.81 12 5.08C13.09 3.81 14.76 3 16.5 3C19.58 3 22 5.41 22 8.5C22 12.27 18.6 15.36 13.45 20.03L12 21.35Z"/></svg>'
                : '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 21.35L10.55 20.03C5.4 15.36 2 12.27 2 8.5C2 5.41 4.42 3 7.5 3C9.24 3 10.91 3.81 12 5.08C13.09 3.81 14.76 3 16.5 3C19.58 3 22 5.41 22 8.5C22 12.27 18.6 15.36 13.45 20.03L12 21.35Z"/></svg>';
        }
        var favoriteAction = document.querySelector('.action-btn.favorite-action');
        if (favoriteAction) {
            favoriteAction.classList.toggle('active', isFavorite);
            favoriteAction.innerHTML = isFavorite ? '已收藏' : '收藏';
        }
    }
    
    function bindEvents(restaurant) {
        onClick('.back-btn', function() { if (window.App) window.App.goBack(); });
        onClick('.detail-favorite-btn', function() { toggleFavorite(restaurant.id); });
        onClick('.action-btn.favorite-action', function() { toggleFavorite(restaurant.id); });
        onClick('.action-btn.rating-action', function() { showRatingModal(restaurant); });
    }
    
    function onClick(selector, handler) {
        var el = document.querySelector(selector);
        if (el) el.onclick = handler;
    }
    
    function toggleFavorite(restaurantId) {
        if (!window.Storage) return;
        var isFavorite = window.Storage.isFavorite(restaurantId);
        if (isFavorite) {
            window.Storage.removeFavorite(restaurantId);
            if (window.App) window.App.showNotification('已取消收藏');
        } else {
            window.Storage.addFavorite(restaurantId);
            if (window.App) window.App.showNotification('收藏成功');
        }
        updateFavoriteButton(restaurantId);
    }
    
    function showRatingModal(restaurant) {
        if (window.RatingModal) {
            window.RatingModal.open(restaurant.id);
        }
    }
    
    function formatDate(dateStr) {
        if (!dateStr) return '';
        var date = new Date(dateStr);
        return date.getFullYear() + '-' + 
               String(date.getMonth() + 1).padStart(2, '0') + '-' + 
               String(date.getDate()).padStart(2, '0');
    }
    
    return {
        render: render
    };
})();

window.DetailPage = DetailPage;