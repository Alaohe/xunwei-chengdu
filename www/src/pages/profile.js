/**
 * 个人中心页面逻辑
 */

var ProfilePage = {
    render: function () {
        var ratingList = document.querySelector('#page-profile .rating-list');
        if (!ratingList) return;

        var ratings = window.Storage ? window.Storage.getRatingsWithRestaurants() : [];

        if (ratings.length === 0) {
            ratingList.innerHTML =
                '<div class="empty-state">' +
                '<svg class="empty-icon" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">' +
                '<path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"/>' +
                '</svg>' +
                '<p class="empty-title">暂无评分</p>' +
                '<p class="empty-hint">快去为你喜欢的餐厅评分吧</p>' +
                '</div>';
            return;
        }

        ratingList.innerHTML = ratings.map(function (item) {
            var starsHtml = '';
            for (var i = 1; i <= 5; i++) {
                if (i <= item.score) {
                    starsHtml += '<svg width="16" height="16" viewBox="0 0 24 24" fill="#FFD111"><path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"/></svg>';
                } else {
                    starsHtml += '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#BDBDBD" stroke-width="2"><path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"/></svg>';
                }
            }

            return '<div class="rating-card" data-id="' + item.restaurantId + '">' +
                '<div class="rating-restaurant">' +
                '<img src="' + item.restaurant.image + '" alt="' + item.restaurant.name + '" class="rating-image">' +
                '<div class="rating-info">' +
                '<h4 class="restaurant-name">' + item.restaurant.name + '</h4>' +
                '<div class="rating-stars">' + starsHtml + '</div>' +
                '<p class="rating-comment">' + (item.comment || '暂无评价') + '</p>' +
                '<p class="rating-date">' + new Date(item.date).toLocaleDateString() + '</p>' +
                '</div>' +
                '</div>' +
                '<div class="rating-actions">' +
                '<button class="edit-rating-btn" data-id="' + item.restaurantId + '">编辑评分</button>' +
                '</div>' +
                '</div>';
        }).join('');

        // 绑定事件
        ratingList.querySelectorAll('.rating-card').forEach(function (card) {
            card.addEventListener('click', function (e) {
                if (e.target.closest('.edit-rating-btn')) return;
                if (window.App) window.App.showRestaurantDetail(this.getAttribute('data-id'));
            });
        });

        ratingList.querySelectorAll('.edit-rating-btn').forEach(function (btn) {
            btn.addEventListener('click', function (e) {
                e.stopPropagation();
                var id = this.getAttribute('data-id');
                if (window.RatingModal) window.RatingModal.open(id);
            });
        });
    }
};

window.ProfilePage = ProfilePage;
