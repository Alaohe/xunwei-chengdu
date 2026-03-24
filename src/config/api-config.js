/**
 * API 配置文件
 * 集中管理所有外部API的配置信息
 */

var ApiConfig = {
    // 高德地图配置
    amap: {
        key: '77f3fe9b3e968c0cbb27ee122ca38c82',
        version: '2.0',
        // 需要加载的插件
        plugins: [
            'AMap.Geolocation',      // 定位
            'AMap.PlaceSearch',      // POI搜索
            'AMap.Geocoder',         // 地理编码
            'AMap.Marker',           // 标记点
            'AMap.InfoWindow'        // 信息窗体
        ]
    },

    // 默认位置（宜宾市中心）
    defaultLocation: {
        latitude: 28.7519,
        longitude: 104.6308,
        cityName: '宜宾市'
    },

    // 地图样式
    mapStyle: 'amap://styles/normal',  // normal: 标准, dark: 深色, light: 浅色

    // POI搜索配置
    poiSearch: {
        pageSize: 20,           // 每页结果数
        radius: 5000,           // 搜索半径（米）
        types: '050000|050100|050200|050300|050400|050500'  // 餐饮服务类型
    },

    // 获取高德地图API URL
    getAMapUrl: function() {
        return 'https://webapi.amap.com/maps?v=' + this.amap.version + 
               '&key=' + this.amap.key;
    },

    // 获取高德地图API URL（带插件）
    getAMapUrlWithPlugins: function() {
        return 'https://webapi.amap.com/maps?v=' + this.amap.version + 
               '&key=' + this.amap.key +
               '&plugins=' + this.amap.plugins.join(',');
    }
};

// 安全配置（生产环境建议从环境变量读取）
var SecurityConfig = {
    // 是否启用API密钥加密（生产环境建议启用）
    enableEncryption: false,
    
    // 允许的域名（留空表示不限制）
    allowedDomains: []
};

window.ApiConfig = ApiConfig;
window.SecurityConfig = SecurityConfig;