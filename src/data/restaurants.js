/**
 * 餐厅模拟数据
 */

var restaurants = [
  {
    id: 1,
    name: '麦当劳',
    image: 'src/images/restaurants/mcdonalds.jpg',
    gallery: [
      'src/images/restaurants/mcdonalds.jpg',
      'src/images/restaurants/hotpot.jpg',
      'src/images/restaurants/chuanChuan.jpg'
    ],
    rating: 4.8,
    tags: ['性价比', '快餐'],
    distance: '500m',
    price: '¥20-40',
    description: '全球知名快餐连锁品牌，提供汉堡、薯条、炸鸡等经典快餐食品。',
    address: '成都市锦江区春熙路123号',
    phone: '028-12345678',
    businessHours: '08:00-22:00',
    latitude: 30.6572,
    longitude: 104.0838,
    cuisine: '快餐'
  },
  {
    id: 2,
    name: '酸菜鱼',
    image: 'src/images/restaurants/suancaiyu.jpg',
    gallery: [
      'src/images/restaurants/suancaiyu.jpg',
      'src/images/restaurants/hotpot.jpg',
      'src/images/restaurants/maocai.jpg'
    ],
    rating: 4.7,
    tags: ['中餐', '特色美食'],
    distance: '1.2km',
    price: '¥80-120',
    description: '正宗四川酸菜鱼，鱼肉鲜嫩，酸菜酸爽，汤汁浓郁。',
    address: '成都市青羊区宽窄巷子45号',
    phone: '028-87654321',
    businessHours: '10:30-22:30',
    latitude: 30.6746,
    longitude: 104.0622,
    cuisine: '中餐'
  },
  {
    id: 3,
    name: '火锅',
    image: 'src/images/restaurants/hotpot.jpg',
    gallery: [
      'src/images/restaurants/hotpot.jpg',
      'src/images/restaurants/suancaiyu.jpg',
      'src/images/restaurants/chuanChuan.jpg'
    ],
    rating: 4.9,
    tags: ['中餐', '火锅'],
    distance: '800m',
    price: '¥100-150',
    description: '传统四川火锅，麻辣鲜香，食材新鲜，服务周到。',
    address: '成都市武侯区桐梓林路78号',
    phone: '028-98765432',
    businessHours: '11:00-00:00',
    latitude: 30.6375,
    longitude: 104.0436,
    cuisine: '火锅'
  },
  {
    id: 4,
    name: '串串香',
    image: 'src/images/restaurants/chuanChuan.jpg',
    gallery: [
      'src/images/restaurants/chuanChuan.jpg',
      'src/images/restaurants/maocai.jpg',
      'src/images/restaurants/hotpot.jpg'
    ],
    rating: 4.6,
    tags: ['特色美食', '小吃'],
    distance: '300m',
    price: '¥50-80',
    description: '地道成都串串香，品种丰富，味道巴适。',
    address: '成都市成华区建设路56号',
    phone: '028-11223344',
    businessHours: '16:00-02:00',
    latitude: 30.6832,
    longitude: 104.1015,
    cuisine: '小吃'
  },
  {
    id: 5,
    name: '冒菜',
    image: 'src/images/restaurants/maocai.jpg',
    gallery: [
      'src/images/restaurants/maocai.jpg',
      'src/images/restaurants/chuanChuan.jpg',
      'src/images/restaurants/suancaiyu.jpg'
    ],
    rating: 4.5,
    tags: ['特色美食', '快餐'],
    distance: '600m',
    price: '¥30-50',
    description: '四川特色冒菜，自选食材，麻辣鲜香。',
    address: '成都市金牛区沙湾路90号',
    phone: '028-22334455',
    businessHours: '10:00-21:00',
    latitude: 30.6918,
    longitude: 104.0325,
    cuisine: '快餐'
  }
];

function getRestaurantById(id) {
  return restaurants.find(function (r) { return r.id === parseInt(id); }) || null;
}

function getAllRestaurants() {
  return restaurants;
}

function searchRestaurants(keyword) {
  var lowerKeyword = keyword.toLowerCase();
  return restaurants.filter(function (restaurant) {
    return restaurant.name.toLowerCase().includes(lowerKeyword) ||
      restaurant.tags.some(function (tag) { return tag.toLowerCase().includes(lowerKeyword); }) ||
      restaurant.description.toLowerCase().includes(lowerKeyword);
  });
}

// 获取推荐餐厅（评分最高的3家）
function getRecommendedRestaurants() {
  return restaurants.slice().sort(function (a, b) {
    return b.rating - a.rating;
  }).slice(0, 3);
}

// 随机获取一家餐厅
function getRandomRestaurant() {
  var index = Math.floor(Math.random() * restaurants.length);
  return restaurants[index];
}

// 根据用户位置计算距离并排序
function getRestaurantsByDistance(userLat, userLon) {
  return restaurants.slice().map(function (restaurant) {
    var distance = calculateDistance(userLat, userLon, restaurant.latitude, restaurant.longitude);
    return {
      restaurant: restaurant,
      distance: distance,
      distanceText: formatDistance(distance)
    };
  }).sort(function (a, b) {
    return a.distance - b.distance;
  });
}

// 计算两点间距离（米）
function calculateDistance(lat1, lon1, lat2, lon2) {
  var R = 6371000;
  var dLat = (lat2 - lat1) * Math.PI / 180;
  var dLon = (lon2 - lon1) * Math.PI / 180;
  var a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  var c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

// 格式化距离
function formatDistance(meters) {
  if (meters < 1000) {
    return Math.round(meters) + 'm';
  } else {
    return (meters / 1000).toFixed(1) + 'km';
  }
}

window.RestaurantData = {
  getRestaurantById: getRestaurantById,
  getAllRestaurants: getAllRestaurants,
  searchRestaurants: searchRestaurants,
  getRecommendedRestaurants: getRecommendedRestaurants,
  getRandomRestaurant: getRandomRestaurant,
  getRestaurantsByDistance: getRestaurantsByDistance,
  calculateDistance: calculateDistance,
  formatDistance: formatDistance
};