/**
 * 今日推荐模块
 */

var RecommendModule = {
    currentIndex: 0,
    recommendations: [],

    init: function () {
        if (!window.YibinData) return;
        this.recommendations = window.YibinData.getRecommended();
        this.render();
    },

    render: function () {
        var dotsContainer = document.getElementById('recommend-dots');
        if (!dotsContainer) return;

        // 渲染指示点
        var dotsHtml = '';
        for (var i = 0; i < this.recommendations.length; i++) {
            dotsHtml += '<span class="dot ' + (i === this.currentIndex ? 'active' : '') + '" data-index="' + i + '"></span>';
        }
        dotsContainer.innerHTML = dotsHtml;

        // 绑定点击事件
        var self = this;
        dotsContainer.querySelectorAll('.dot').forEach(function (dot) {
            dot.addEventListener('click', function () {
                self.goTo(parseInt(this.getAttribute('data-index')));
            });
        });

        this.updateDisplay();
    },

    updateDisplay: function () {
        if (this.recommendations.length === 0) return;

        var restaurant = this.recommendations[this.currentIndex];

        // 更新图片
        var bgImage = document.querySelector('#today-recommend .recommend-bg');
        if (bgImage) {
            bgImage.style.opacity = '0';
            setTimeout(function () {
                bgImage.src = restaurant.image;
                bgImage.style.opacity = '1';
            }, 150);
        }

        // 更新信息
        var infoContainer = document.getElementById('recommend-info');
        if (infoContainer) {
            infoContainer.innerHTML = '<span class="recommend-name">' + restaurant.name + '</span>' +
                '<span class="recommend-rating">⭐ ' + restaurant.rating + '</span>';
        }

        // 更新指示点
        var dots = document.querySelectorAll('#recommend-dots .dot');
        dots.forEach(function (dot, index) {
            dot.classList.toggle('active', index === this.currentIndex);
        }.bind(this));
    },

    prev: function () {
        if (this.recommendations.length === 0) return;
        this.currentIndex = (this.currentIndex - 1 + this.recommendations.length) % this.recommendations.length;
        this.updateDisplay();
    },

    next: function () {
        if (this.recommendations.length === 0) return;
        this.currentIndex = (this.currentIndex + 1) % this.recommendations.length;
        this.updateDisplay();
    },

    goTo: function (index) {
        if (index < 0 || index >= this.recommendations.length) return;
        this.currentIndex = index;
        this.updateDisplay();
    },

    goToDetail: function () {
        if (this.recommendations.length === 0) return;
        var restaurant = this.recommendations[this.currentIndex];
        if (window.App) {
            window.App.showRestaurantDetail(restaurant.id);
        }
    }
};

window.RecommendModule = RecommendModule;
