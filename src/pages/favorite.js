/**
 * 收藏页面逻辑
 */

var FavoritePage = {
    render: function () {
        var favoriteList = document.querySelector('#page-favorite .favorite-list');
        if (!favoriteList) return;

        var favorites = window.Storage ? window.Storage.getFavoriteRestaurants() : [];

        if (favorites.length === 0) {
            favoriteList.innerHTML =
                '<div class="empty-state">' +
                '<svg class="empty-icon" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">' +
                '<path d="M12 21.35L10.55 20.03C5.4 15.36 2 12.27 2 8.5C2 5.41 4.42 3 7.5 3C9.24 3 10.91 3.81 12 5.08C13.09 3.81 14.76 3 16.5 3C19.58 3 22 5.41 22 8.5C22 12.27 18.6 15.36 13.45 20.03L12 21.35Z"/>' +
                '</svg>' +
                '<p class="empty-title">暂无收藏</p>' +
                '<p class="empty-hint">快去收藏你喜欢的餐厅吧</p>' +
                '</div>';
            return;
        }

        favoriteList.innerHTML = favorites.map(function (r) {
            return '<div class="restaurant-card" data-id="' + r.id + '">' +
                '<div class="card-image-wrapper">' +
                '<img src="' + r.image + '" alt="' + r.name + '" class="card-image">' +
                '<button class="favorite-btn active" data-id="' + r.id + '">' +
                '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">' +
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
                '<span class="restaurant-distance">' + r.distance + '</span>' +
                '<span class="restaurant-price">' + r.price + '</span>' +
                '</div>' +
                '</div>' +
                '</div>';
        }).join('');

        // 绑定事件
        favoriteList.querySelectorAll('.restaurant-card').forEach(function (card) {
            card.addEventListener('click', function (e) {
                if (e.target.closest('.favorite-btn')) return;
                if (window.App) window.App.showRestaurantDetail(this.getAttribute('data-id'));
            });
        });

        favoriteList.querySelectorAll('.favorite-btn').forEach(function (btn) {
            btn.addEventListener('click', function (e) {
                e.stopPropagation();
                var id = parseInt(this.dataset.id);
                if (window.Storage) {
                    window.Storage.removeFavorite(id);
                    if (window.App) window.App.showNotification('已取消收藏');
                    FavoritePage.render();
                }
            });
        });
    }
};

window.FavoritePage = FavoritePage;
