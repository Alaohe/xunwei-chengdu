/**
 * 评分弹窗组件
 */

var RatingModal = {
    currentScore: 0,
    hoverScore: 0,
    currentRestaurantId: null,

    bindStarEvents: function() {
        var self = this;
        var starsContainer = document.getElementById('rating-stars-input');
        if (!starsContainer) return;
        
        var stars = starsContainer.querySelectorAll('.star-input');
        stars.forEach(function (star, index) {
            star.addEventListener('click', function (e) {
                e.preventDefault();
                e.stopPropagation();
                self.currentScore = index + 1;
                self.hoverScore = 0;
                self.updateStarsDisplay();
            });
            
            star.addEventListener('mouseenter', function () {
                self.hoverScore = index + 1;
                self.updateStarsDisplay();
            });
            
            star.addEventListener('mouseleave', function () {
                self.hoverScore = 0;
                self.updateStarsDisplay();
            });
        });
    },

    updateStarsDisplay: function() {
        var starsContainer = document.getElementById('rating-stars-input');
        if (!starsContainer) return;
        
        var displayScore = this.hoverScore > 0 ? this.hoverScore : this.currentScore;
        var stars = starsContainer.querySelectorAll('.star-input');
        
        stars.forEach(function (star, index) {
            var svg = star.querySelector('svg');
            svg.setAttribute('width', '28');
            svg.setAttribute('height', '28');
            var isFilled = index < displayScore;
            
            if (isFilled) {
                svg.innerHTML = '<path fill="#FFD700" d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/><path fill="#FFC107" d="M12 4l2.09 4.26 4.91.72-3.5 3.41.83 4.79L12 15.77l-4.33 2.41.83-4.79L5 8.98l4.91-.72L12 4z"/>';
            } else {
                svg.innerHTML = '<path fill="none" stroke="#E0E0E0" stroke-width="1.5" d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>';
            }
        });
    },

    open: function (restaurantId) {
        this.currentRestaurantId = restaurantId;
        this.hoverScore = 0;
        var restaurant = window.YibinData ? window.YibinData.getById(restaurantId) : null;
        var existingRating = window.Storage ? window.Storage.getRatingByRestaurant(restaurantId) : null;

        this.currentScore = existingRating ? existingRating.score : 0;

        var modalHtml = '<div class="modal-overlay rating-modal-overlay" id="rating-modal">' +
            '<div class="modal-content">' +
            '<div class="modal-header">' +
            '<h3 class="modal-title">评分</h3>' +
            '<button class="modal-close" onclick="RatingModal.close()">' +
            '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">' +
            '<path d="M18 6L6 18M6 6l12 12"/>' +
            '</svg>' +
            '</button>' +
            '</div>' +
            '<div class="modal-body">' +
            '<div class="restaurant-info">' +
            '<img src="' + (restaurant ? restaurant.image : '') + '" alt="">' +
            '<div>' +
            '<h4>' + (restaurant ? restaurant.name : '') + '</h4>' +
            '<p>' + (restaurant ? restaurant.tags.join(' · ') : '') + '</p>' +
            '</div>' +
            '</div>' +
            '<div class="rating-stars-input" id="rating-stars-input">' +
            this.renderStars(this.currentScore) +
            '</div>' +
            '<textarea class="rating-textarea" id="rating-comment" placeholder="分享你的用餐体验...">' + (existingRating ? existingRating.comment || '' : '') + '</textarea>' +
            '</div>' +
            '<div class="modal-footer">' +
            '<button class="modal-btn cancel" onclick="RatingModal.close()">取消</button>' +
            '<button class="modal-btn confirm" onclick="RatingModal.submit()">提交</button>' +
            '</div>' +
            '</div>' +
            '</div>';

        var app = document.getElementById('app');
        if (app) {
            app.insertAdjacentHTML('beforeend', modalHtml);
        } else {
            document.body.insertAdjacentHTML('beforeend', modalHtml);
        }

        this.bindStarEvents();
    },

    renderStars: function (score) {
        var html = '';
        for (var i = 1; i <= 5; i++) {
            var filled = i <= score;
            html += '<button class="star-input" type="button">' +
                '<svg width="28" height="28" viewBox="0 0 24 24">' +
                (filled ? 
                    '<path fill="#FFD700" d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/><path fill="#FFC107" d="M12 4l2.09 4.26 4.91.72-3.5 3.41.83 4.79L12 15.77l-4.33 2.41.83-4.79L5 8.98l4.91-.72L12 4z"/>'
                : 
                    '<path fill="none" stroke="#E0E0E0" stroke-width="1.5" d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>'
                ) +
                '</svg>' +
                '</button>';
        }
        return html;
    },

    close: function () {
        var modal = document.getElementById('rating-modal');
        if (modal) modal.remove();
        this.currentScore = 0;
        this.hoverScore = 0;
        this.currentRestaurantId = null;
    },

    submit: function () {
        if (this.currentScore === 0) {
            if (window.App) window.App.showNotification('请选择评分');
            return;
        }

        var comment = document.getElementById('rating-comment').value;

        if (window.Storage) {
            window.Storage.addRating(parseInt(this.currentRestaurantId), this.currentScore, comment);
            if (window.App) window.App.showNotification('评分成功');
            this.close();

            if (window.ProfilePage) window.ProfilePage.render();
            if (window.DetailPage && this.currentRestaurantId) {
                window.DetailPage.render(this.currentRestaurantId);
            }
        }
    }
};

window.RatingModal = RatingModal;