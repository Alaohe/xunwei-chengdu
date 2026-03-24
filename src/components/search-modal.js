/**
 * 搜索弹窗组件
 */

var SearchModal = {
    open: function () {
        var history = window.Storage ? window.Storage.getSearchHistory() : [];

        var modalHtml = '<div class="modal search-modal" id="search-modal">' +
            '<div class="modal-overlay" onclick="SearchModal.close()"></div>' +
            '<div class="modal-content">' +
            '<div class="search-header">' +
            '<div class="search-input-wrapper">' +
            '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#BDBDBD" stroke-width="2">' +
            '<circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/>' +
            '</svg>' +
            '<input type="text" class="search-input" id="search-input" placeholder="搜索餐厅、美食..." autofocus>' +
            '</div>' +
            '<button class="cancel-btn" onclick="SearchModal.close()">取消</button>' +
            '</div>' +
            '<div class="search-body" id="search-body">' +
            this.renderHistory(history) +
            '</div>' +
            '</div>' +
            '</div>';

        document.body.insertAdjacentHTML('beforeend', modalHtml);

        // 绑定输入事件
        var input = document.getElementById('search-input');
        var self = this;
        input.addEventListener('input', function () {
            self.search(this.value);
        });

        input.addEventListener('keydown', function (e) {
            if (e.key === 'Enter') {
                self.search(this.value);
            }
        });

        // 绑定历史记录点击
        this.bindHistoryEvents();
    },

    renderHistory: function (history) {
        if (history.length === 0) {
            return '<div class="no-results"><p>暂无搜索历史</p></div>';
        }

        var html = '<div class="history-section">' +
            '<div class="history-header">' +
            '<span class="history-title">搜索历史</span>' +
            '<button class="clear-history-btn" onclick="SearchModal.clearHistory()">清空</button>' +
            '</div>' +
            '<div class="history-tags">';

        history.forEach(function (item) {
            html += '<span class="history-tag" data-keyword="' + item + '">' + item + '</span>';
        });

        html += '</div></div>';
        return html;
    },

    bindHistoryEvents: function () {
        var self = this;
        document.querySelectorAll('.history-tag').forEach(function (tag) {
            tag.addEventListener('click', function () {
                var keyword = this.getAttribute('data-keyword');
                var input = document.getElementById('search-input');
                input.value = keyword;
                self.search(keyword);
            });
        });
    },

    search: function (keyword) {
        if (!keyword || keyword.trim() === '') {
            var history = window.Storage ? window.Storage.getSearchHistory() : [];
            document.getElementById('search-body').innerHTML = this.renderHistory(history);
            this.bindHistoryEvents();
            return;
        }

        // 保存搜索历史
        if (window.Storage) {
            window.Storage.addSearchHistory(keyword);
        }

        var results = window.YibinData ? window.YibinData.search(keyword) : [];
        document.getElementById('search-body').innerHTML = this.renderResults(results);
        this.bindResultEvents();
    },

    renderResults: function (results) {
        if (results.length === 0) {
            return '<div class="no-results"><p>未找到相关餐厅</p></div>';
        }

        var html = '<div class="results-section">' +
            '<p class="results-title">找到 ' + results.length + ' 个结果</p>' +
            '<div class="results-list">';

        results.forEach(function (r) {
            html += '<div class="result-item" data-id="' + r.id + '">' +
                '<img src="' + r.image + '" alt="' + r.name + '" class="result-image">' +
                '<div class="result-info">' +
                '<h4 class="result-name">' + r.name + '</h4>' +
                '<div class="result-meta">' +
                '<span class="rating"><svg width="12" height="12" viewBox="0 0 24 24" fill="#FFD111"><path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"/></svg> ' + r.rating + '</span>' +
                '<span>' + r.distance + '</span>' +
                '<span>' + r.price + '</span>' +
                '</div>' +
                '</div>' +
                '</div>';
        });

        html += '</div></div>';
        return html;
    },

    bindResultEvents: function () {
        document.querySelectorAll('.result-item').forEach(function (item) {
            item.addEventListener('click', function () {
                var id = this.getAttribute('data-id');
                SearchModal.close();
                if (window.App) window.App.showRestaurantDetail(id);
            });
        });
    },

    clearHistory: function () {
        if (window.Storage) {
            window.Storage.clearSearchHistory();
        }
        document.getElementById('search-body').innerHTML = '<div class="no-results"><p>暂无搜索历史</p></div>';
    },

    close: function () {
        var modal = document.getElementById('search-modal');
        if (modal) modal.remove();
    }
};

window.SearchModal = SearchModal;
