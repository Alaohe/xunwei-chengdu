/**
 * 图片画廊组件
 * 用于详情页展示餐厅图片画廊，支持预览功能
 */

var ImageGallery = (function() {
    var currentImages = [];
    var currentIndex = 0;
    var previewOverlay = null;
    
    function render(container, images) {
        if (!container || !images || images.length === 0) {
            renderPlaceholder(container);
            return;
        }
        
        currentImages = images;
        container.innerHTML = '';
        container.className = 'detail-gallery';
        
        images.forEach(function(src, index) {
            var item = document.createElement('div');
            item.className = 'gallery-item';
            item.innerHTML = '<img src="' + src + '" alt="餐厅图片" loading="lazy" onerror="this.style.display=\'none\'">';
            item.addEventListener('click', function() {
                openPreview(index);
            });
            container.appendChild(item);
        });
    }
    
    function renderPlaceholder(container) {
        if (!container) return;
        container.innerHTML = '';
        container.className = 'detail-gallery';
        
        for (var i = 0; i < 4; i++) {
            var placeholder = document.createElement('div');
            placeholder.className = 'gallery-placeholder';
            container.appendChild(placeholder);
        }
    }
    
    function openPreview(index) {
        currentIndex = index || 0;
        
        if (!previewOverlay) {
            createPreviewOverlay();
        }
        
        updatePreviewImage();
        previewOverlay.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }
    
    function closePreview() {
        if (previewOverlay) {
            previewOverlay.style.display = 'none';
            document.body.style.overflow = '';
        }
    }
    
    function createPreviewOverlay() {
        previewOverlay = document.createElement('div');
        previewOverlay.className = 'image-preview-overlay';
        previewOverlay.innerHTML = 
            '<button class="preview-close" aria-label="关闭">×</button>' +
            '<button class="preview-nav preview-prev" aria-label="上一张">‹</button>' +
            '<button class="preview-nav preview-next" aria-label="下一张">›</button>' +
            '<div class="preview-content">' +
                '<img class="preview-image" src="" alt="预览图片">' +
                '<div class="preview-counter"></div>' +
            '</div>';
        
        // 绑定事件
        var closeBtn = previewOverlay.querySelector('.preview-close');
        closeBtn.addEventListener('click', closePreview);
        
        var prevBtn = previewOverlay.querySelector('.preview-prev');
        prevBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            prevImage();
        });
        
        var nextBtn = previewOverlay.querySelector('.preview-next');
        nextBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            nextImage();
        });
        
        previewOverlay.addEventListener('click', function(e) {
            if (e.target === previewOverlay) {
                closePreview();
            }
        });
        
        // 键盘事件
        document.addEventListener('keydown', function(e) {
            if (previewOverlay.style.display === 'flex') {
                if (e.key === 'Escape') closePreview();
                else if (e.key === 'ArrowLeft') prevImage();
                else if (e.key === 'ArrowRight') nextImage();
            }
        });
        
        // 触摸滑动
        var startX = 0;
        previewOverlay.addEventListener('touchstart', function(e) {
            startX = e.touches[0].clientX;
        });
        
        previewOverlay.addEventListener('touchend', function(e) {
            var endX = e.changedTouches[0].clientX;
            var diff = startX - endX;
            if (Math.abs(diff) > 50) {
                if (diff > 0) nextImage();
                else prevImage();
            }
        });
        
        document.body.appendChild(previewOverlay);
    }
    
    function updatePreviewImage() {
        if (!previewOverlay || currentImages.length === 0) return;
        
        var img = previewOverlay.querySelector('.preview-image');
        var counter = previewOverlay.querySelector('.preview-counter');
        
        img.src = currentImages[currentIndex];
        counter.textContent = (currentIndex + 1) + ' / ' + currentImages.length;
    }
    
    function prevImage() {
        if (currentImages.length === 0) return;
        currentIndex = (currentIndex - 1 + currentImages.length) % currentImages.length;
        updatePreviewImage();
    }
    
    function nextImage() {
        if (currentImages.length === 0) return;
        currentIndex = (currentIndex + 1) % currentImages.length;
        updatePreviewImage();
    }
    
    return {
        render: render,
        openPreview: openPreview,
        closePreview: closePreview
    };
})();

window.ImageGallery = ImageGallery;