/**
 * 用户定位工具
 */

var LocationUtil = {
    // 用户当前位置
    currentPosition: null,

    // 宜宾中心点坐标（默认位置）
    defaultLocation: {
        latitude: 28.7519,
        longitude: 104.6308
    },

    /**
     * 获取用户位置
     */
    getCurrentPosition: function (callback) {
        var self = this;

        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                function (position) {
                    self.currentPosition = {
                        latitude: position.coords.latitude,
                        longitude: position.coords.longitude
                    };
                    if (callback) callback(null, self.currentPosition);
                },
                function (error) {
                    console.log('定位失败，使用默认位置:', error.message);
                    self.currentPosition = self.defaultLocation;
                    if (callback) callback(error, self.currentPosition);
                },
                {
                    enableHighAccuracy: true,
                    timeout: 10000,
                    maximumAge: 300000
                }
            );
        } else {
            console.log('浏览器不支持定位，使用默认位置');
            this.currentPosition = this.defaultLocation;
            if (callback) callback(new Error('浏览器不支持定位'), this.currentPosition);
        }
    },

    /**
     * 计算两点之间的距离（单位：米）
     * 使用 Haversine 公式
     */
    calculateDistance: function (lat1, lon1, lat2, lon2) {
        var R = 6371000; // 地球半径（米）
        var dLat = this.toRad(lat2 - lat1);
        var dLon = this.toRad(lon2 - lon1);
        var a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
            Math.cos(this.toRad(lat1)) * Math.cos(this.toRad(lat2)) *
            Math.sin(dLon / 2) * Math.sin(dLon / 2);
        var c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        return R * c;
    },

    /**
     * 角度转弧度
     */
    toRad: function (deg) {
        return deg * (Math.PI / 180);
    },

    /**
     * 格式化距离显示
     */
    formatDistance: function (meters) {
        if (meters < 1000) {
            return Math.round(meters) + 'm';
        } else {
            return (meters / 1000).toFixed(1) + 'km';
        }
    },

    /**
     * 获取用户当前位置
     */
    getPosition: function () {
        return this.currentPosition || this.defaultLocation;
    },

    /**
     * 模拟位置（用于测试）
     * 模拟用户在宜宾市中心的位置
     */
    simulateLocation: function () {
        // 模拟宜宾叙州区附近的位置
        this.currentPosition = {
            latitude: 28.7519 + (Math.random() - 0.5) * 0.02,
            longitude: 104.6308 + (Math.random() - 0.5) * 0.02
        };
        return this.currentPosition;
    }
};

window.LocationUtil = LocationUtil;
