/**
 * 筛选下拉组件
 * 提供距离、评分、菜系筛选功能
 */

var FilterDropdown = (function() {
    var isOpen = false;
    var currentFilter = null;
    var currentDropdown = null;
    
    // 筛选选项配置
    var filterOptions = {
        distance: [
            { value: 'near', label: '距离最近', icon: '📍' },
            { value: 'far', label: '距离最远', icon: '🗺️' }
        ],
        rating: [
            { value: 'high', label: '评分最高', icon: '⭐' },
            { value: 'low', label: '评分最低', icon: '📉' }
        ],
        cuisine: []
    };
    
    function init() {
        // 动态获取菜系选项
        if (window.YibinData) {
            var cuisines = window.YibinData.getCuisines();
            filterOptions.cuisine = cuisines.map(function(c) {
                return { value: c, label: c, icon: '🍽️' };
            });
        }
        
        // 绑定筛选按钮点击事件
        var filterItems = document.querySelectorAll('.filter-item');
        filterItems.forEach(function(item) {
            item.addEventListener('click', function(e) {
                e.stopPropagation();
                var filterType = this.dataset.filter;
                toggleDropdown(filterType, this);
            });
        });
        
        // 点击其他区域关闭下拉
        document.addEventListener('click', function() {
            closeDropdown();
        });
    }
    
    function toggleDropdown(filterType, triggerEl) {
        if (currentDropdown && currentFilter === filterType) {
            closeDropdown();
            return;
        }
        
        closeDropdown();
        currentFilter = filterType;
        
        var options = filterOptions[filterType] || [];
        var dropdown = createDropdown(options, filterType);
        
        // 定位下拉菜单
        var rect = triggerEl.getBoundingClientRect();
        dropdown.style.left = rect.left + 'px';
        dropdown.style.top = (rect.bottom + 5) + 'px';
        
        document.body.appendChild(dropdown);
        currentDropdown = dropdown;
        isOpen = true;
        
        // 高亮当前筛选按钮
        triggerEl.classList.add('active');
    }
    
    function createDropdown(options, filterType) {
        var dropdown = document.createElement('div');
        dropdown.className = 'filter-dropdown';
        dropdown.innerHTML = '<div class="filter-dropdown-content"></div>';
        
        var content = dropdown.querySelector('.filter-dropdown-content');
        options.forEach(function(opt) {
            var item = document.createElement('div');
            item.className = 'filter-option';
            item.innerHTML = '<span class="filter-icon">' + opt.icon + '</span><span class="filter-label">' + opt.label + '</span>';
            item.addEventListener('click', function(e) {
                e.stopPropagation();
                applyFilterOption(filterType, opt.value);
                closeDropdown();
            });
            content.appendChild(item);
        });
        
        return dropdown;
    }
    
    function closeDropdown() {
        if (currentDropdown) {
            currentDropdown.remove();
            currentDropdown = null;
        }
        
        // 移除按钮高亮
        var filterItems = document.querySelectorAll('.filter-item');
        filterItems.forEach(function(item) {
            item.classList.remove('active');
        });
        
        isOpen = false;
        currentFilter = null;
    }
    
    function applyFilterOption(filterType, value) {
        var restaurants = window.YibinData ? window.YibinData.getAll() : [];
        var filtered = restaurants;
        
        if (filterType === 'distance') {
            // 从 MapModule 获取用户位置
            var userPos = window.MapModule ? window.MapModule.getUserPosition() : null;
            if (userPos) {
                var sorted = window.YibinData.getByDistance(
                    userPos.latitude, 
                    userPos.longitude
                );
                filtered = sorted.map(function(item) { return item.restaurant; });
                if (value === 'far') {
                    filtered = filtered.reverse();
                }
            }
        } else if (filterType === 'rating') {
            filtered = restaurants.slice().sort(function(a, b) {
                return value === 'high' ? b.rating - a.rating : a.rating - b.rating;
            });
        } else if (filterType === 'cuisine') {
            filtered = restaurants.filter(function(r) {
                return r.cuisine === value;
            });
        }
        
        // 触发筛选完成事件
        if (window.MapModule && filtered.length > 0) {
            window.MapModule.updateRestaurants(filtered);
        }
        
        // 更新筛选按钮显示
        updateFilterLabel(filterType, value);
    }
    
    function updateFilterLabel(filterType, value) {
        var btn = document.querySelector('.filter-item[data-filter="' + filterType + '"]');
        if (!btn) return;
        
        var options = filterOptions[filterType];
        var opt = options.find(function(o) { return o.value === value; });
        if (opt) {
            var span = btn.querySelector('span');
            if (span) span.textContent = opt.label;
        }
    }
    
    return {
        init: init,
        close: closeDropdown
    };
})();

window.FilterDropdown = FilterDropdown;