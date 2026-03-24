/**
 * 今天吃什么 - 随机推荐模块
 */

var RandomPickModule = {
    isSpinning: false,

    spin: function () {
        if (this.isSpinning) return;
        if (!window.YibinData) return;

        this.isSpinning = true;

        var restaurants = window.YibinData.getAll();
        var self = this;

        // 添加动画效果
        var section = document.getElementById('random-pick-section');
        if (section) {
            section.classList.add('spinning');
        }

        // 模拟转盘效果，快速切换显示
        var count = 0;
        var maxCount = 15;
        var interval = setInterval(function () {
            var randomIndex = Math.floor(Math.random() * restaurants.length);
            var randomRestaurant = restaurants[randomIndex];

            // 更新图片
            var bgImage = section.querySelector('.lottery-bg');
            if (bgImage) {
                bgImage.src = randomRestaurant.image;
            }

            count++;
            if (count >= maxCount) {
                clearInterval(interval);
                self.isSpinning = false;
                if (section) {
                    section.classList.remove('spinning');
                }

                // 最终结果
                var finalRestaurant = window.YibinData.getRandom();
                self.showResult(finalRestaurant);
            }
        }, 100);
    },

    showResult: function (restaurant) {
        // 显示结果弹窗
        var modalHtml = '<div class="modal-overlay" id="random-result-modal">' +
            '<div class="modal-content random-result-content">' +
            '<div class="modal-handle"></div>' +
            '<button class="modal-close-btn" onclick="RandomPickModule.closeModal()">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">' +
            '<line x1="18" y1="6" x2="6" y2="18"></line>' +
            '<line x1="6" y1="6" x2="18" y2="18"></line>' +
            '</svg></button>' +
            '<div class="result-header">' +
            '<h3>🎉 今天就去这里吃！</h3>' +
            '</div>' +
            '<div class="result-restaurant">' +
            '<img src="' + restaurant.image + '" alt="' + restaurant.name + '">' +
            '<h4>' + restaurant.name + '</h4>' +
            '<div class="result-meta">' +
            '<span class="rating">⭐ ' + restaurant.rating + '</span>' +
            '<span class="distance">' + restaurant.distance + '</span>' +
            '<span class="price">' + restaurant.price + '</span>' +
            '</div>' +
            '<p class="result-desc">' + restaurant.description + '</p>' +
            '</div>' +
            '<div class="result-actions">' +
            '<button class="btn-secondary" onclick="RandomPickModule.closeResult()">换一个</button>' +
            '<button class="btn-primary" onclick="RandomPickModule.goToRestaurant(' + restaurant.id + ')">查看详情</button>' +
            '</div>' +
            '</div>' +
            '</div>';

        var app = document.getElementById('app');
        if (app) {
            app.insertAdjacentHTML('beforeend', modalHtml);
        } else {
            document.body.insertAdjacentHTML('beforeend', modalHtml);
        }
    },

    closeResult: function () {
        var modal = document.getElementById('random-result-modal');
        if (modal) modal.remove();
        // 再随机一次
        this.spin();
    },

    closeModal: function () {
        var modal = document.getElementById('random-result-modal');
        if (modal) modal.remove();
    },

    goToRestaurant: function (id) {
        var modal = document.getElementById('random-result-modal');
        if (modal) modal.remove();
        if (window.App) {
            window.App.showRestaurantDetail(id);
        }
    }
};

window.RandomPickModule = RandomPickModule;