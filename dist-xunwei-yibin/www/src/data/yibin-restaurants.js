/**
 * 宜宾餐厅数据 - 精简版
 */
var yibinRestaurants = [
  {id:1,name:'宜宾燃面馆',image:'src/images/restaurants/ranmian.jpg',gallery:['src/images/gallery/ranmian-1.jpg','src/images/gallery/ranmian-2.jpg'],rating:4.9,tags:['宜宾燃面','特色小吃'],distance:'500m',price:'¥15-30',description:'正宗宜宾燃面，面条劲道，佐料丰富，是宜宾最具代表性的美食之一。',address:'宜宾市翠屏区大观楼街道人民路128号',phone:'0831-82345678',businessHours:'06:30-20:30',latitude:28.7565,longitude:104.6298,cuisine:'川菜小吃'},
  {id:2,name:'李庄白肉',image:'src/images/restaurants/lizhuang.jpg',gallery:['src/images/gallery/lizhuang-1.jpg','src/images/gallery/lizhuang-2.jpg'],rating:4.8,tags:['李庄白肉','传统川菜'],distance:'1.2km',price:'¥60-100',description:'李庄白肉是宜宾李庄古镇的特色名菜，肉片薄如蝉翼，鲜香可口，肥而不腻。',address:'宜宾市翠屏区李庄古镇顺河街56号',phone:'0831-87654321',businessHours:'10:00-21:00',latitude:28.7234,longitude:104.6512,cuisine:'川菜'},
  {id:3,name:'宜宾把把烧',image:'src/images/restaurants/babashao.jpg',gallery:['src/images/gallery/babashao-1.jpg','src/images/gallery/babashao-1.jpg'],rating:4.7,tags:['烧烤','夜宵'],distance:'800m',price:'¥40-80',description:'宜宾把把烧是当地特色烧烤，以小串为主，种类丰富，配以特制干碟，香辣过瘾。',address:'宜宾市翠屏区南岸街道长江大道中段88号',phone:'0831-81234567',businessHours:'17:00-02:00',latitude:28.7489,longitude:104.6356,cuisine:'烧烤'},
  {id:4,name:'竹海全竹宴',image:'src/images/restaurants/zhuhai.jpg',gallery:['src/images/gallery/zhuhai-1.jpg','src/images/gallery/zhuhai-2.jpg'],rating:4.8,tags:['竹笋','特色菜'],distance:'2.5km',price:'¥100-180',description:'蜀南竹海特色全竹宴，以新鲜竹笋、竹荪等竹类食材为主，清淡养生。',address:'宜宾市长宁县竹海镇万岭村',phone:'0831-89876543',businessHours:'09:00-20:00',latitude:28.5123,longitude:104.9234,cuisine:'特色菜'},
  {id:5,name:'红桥猪儿粑',image:'src/images/restaurants/zhuerba.jpg',gallery:['src/images/gallery/zhuerba-1.jpg','src/images/gallery/zhuerba-1.jpg'],rating:4.6,tags:['猪儿粑','传统小吃'],distance:'600m',price:'¥10-25',description:'红桥猪儿粑是宜宾传统小吃，外皮软糯，内馅有甜咸两种，口感独特。',address:'宜宾市翠屏区西郊街道建设路45号',phone:'0831-83456789',businessHours:'06:00-14:00',latitude:28.7680,longitude:104.6150,cuisine:'川菜小吃'},
  {id:6,name:'南溪豆腐干',image:'src/images/restaurants/doufu.jpg',gallery:['src/images/gallery/doufu-1.jpg','src/images/gallery/doufu-1.jpg'],rating:4.7,tags:['豆腐干','特产'],distance:'1.5km',price:'¥20-50',description:'南溪豆腐干是宜宾南溪区的特产，口感劲道，香味浓郁，有多种口味可选。',address:'宜宾市南溪区仙源街道正信路128号',phone:'0831-84567890',businessHours:'08:00-21:00',latitude:28.8234,longitude:104.9876,cuisine:'特色小吃'},
  {id:7,name:'叙府糟蛋',image:'src/images/restaurants/zaodan.jpg',gallery:['src/images/gallery/zaodan-1.jpg','src/images/gallery/zaodan-1.jpg'],rating:4.5,tags:['糟蛋','传统美食'],distance:'900m',price:'¥30-60',description:'叙府糟蛋是宜宾传统名特产，选用新鲜鸭蛋用酒糟腌制而成，酒香浓郁。',address:'宜宾市翠屏区大观楼街道民主路78号',phone:'0831-85678901',businessHours:'08:30-18:30',latitude:28.7420,longitude:104.6450,cuisine:'特色小吃'},
  {id:8,name:'宜宾凉糕',image:'src/images/restaurants/lianggao.jpg',gallery:['src/images/gallery/lianggao-1.jpg','src/images/gallery/lianggao-1.jpg'],rating:4.8,tags:['凉糕','甜品'],distance:'400m',price:'¥8-15',description:'宜宾凉糕以葡萄井凉糕最为出名，口感细腻嫩滑，配以红糖水，清凉解暑。',address:'宜宾市翠屏区大观楼街道清华街23号',phone:'0831-86789012',businessHours:'09:00-22:00',latitude:28.7650,longitude:104.6400,cuisine:'甜品'},
  {id:9,name:'江安黑山羊',image:'src/images/restaurants/heishanyang.jpg',gallery:['src/images/gallery/heishanyang-1.jpg','src/images/gallery/heishanyang-1.jpg'],rating:4.7,tags:['羊肉','火锅'],distance:'3.0km',price:'¥80-150',description:'江安黑山羊是宜宾江安县的特色美食，肉质鲜嫩，滋补养生。',address:'宜宾市江安县江安镇竹都大道中段168号',phone:'0831-87890123',businessHours:'10:00-22:00',latitude:28.7012,longitude:104.8567,cuisine:'火锅'},
  {id:10,name:'宜宾芽菜馆',image:'src/images/restaurants/yacai.jpg',gallery:['src/images/gallery/yacai-1.jpg','src/images/gallery/yacai-1.jpg'],rating:4.6,tags:['芽菜','传统美食'],distance:'700m',price:'¥30-60',description:'宜宾芽菜是四川四大名菜之一，香气浓郁。',address:'宜宾市翠屏区人民路88号',phone:'0831-88901234',businessHours:'09:00-21:00',latitude:28.7380,longitude:104.6200,cuisine:'川菜'},
  {id:11,name:'横江古镇豆腐',image:'src/images/restaurants/hengjiang.jpg',gallery:['src/images/gallery/hengjiang-1.jpg','src/images/gallery/hengjiang-1.jpg'],rating:4.5,tags:['豆腐','古镇美食'],distance:'1.8km',price:'¥25-50',description:'横江古镇特色豆腐，口感嫩滑，配以特制蘸水，风味独特。',address:'宜宾市叙州区横江镇古街',phone:'0831-89012345',businessHours:'08:00-18:00',latitude:28.6876,longitude:104.5678,cuisine:'特色小吃'},
  {id:12,name:'屏山老腊肉',image:'src/images/restaurants/laorou.jpg',gallery:['src/images/gallery/laorou-1.jpg','src/images/gallery/laorou-1.jpg'],rating:4.7,tags:['腊肉','传统美食'],distance:'2.0km',price:'¥50-100',description:'屏山老腊肉选用优质猪肉，传统工艺腌制，色泽红亮，香味浓郁。',address:'宜宾市屏山县屏山镇建设路56号',phone:'0831-90123456',businessHours:'09:00-20:00',latitude:28.6234,longitude:104.3456,cuisine:'川菜'},
  {id:13,name:'筠连水粉',image:'src/images/restaurants/shuifen.jpg',gallery:['src/images/gallery/shuifen-1.jpg','src/images/gallery/shuifen-1.jpg'],rating:4.6,tags:['水粉','特色小吃'],distance:'1.1km',price:'¥10-25',description:'筠连水粉是宜宾筠连县特色小吃，粉条爽滑，汤汁鲜美，配菜丰富。',address:'宜宾市筠连县筠连镇民主街23号',phone:'0831-91234567',businessHours:'07:00-19:00',latitude:28.0123,longitude:104.5123,cuisine:'川菜小吃'},
  {id:14,name:'兴文乌骨鸡',image:'src/images/restaurants/wuguji.jpg',gallery:['src/images/gallery/wuguji-1.jpg','src/images/gallery/wuguji-1.jpg'],rating:4.8,tags:['乌骨鸡','养生'],distance:'3.5km',price:'¥80-150',description:'兴文乌骨鸡肉质细嫩，营养丰富，是滋补养生的佳品。',address:'宜宾市兴文县古宋镇胜利路128号',phone:'0831-92345678',businessHours:'10:00-21:00',latitude:28.3012,longitude:105.0234,cuisine:'特色菜'},
  {id:15,name:'长宁黄粑',image:'src/images/restaurants/huangba.jpg',gallery:['src/images/gallery/huangba-1.jpg','src/images/gallery/huangba-1.jpg'],rating:4.5,tags:['黄粑','传统小吃'],distance:'0.9km',price:'¥8-20',description:'长宁黄粑是宜宾长宁县特产，色泽金黄，软糯香甜，是传统节日美食。',address:'宜宾市长宁县长宁镇竹海路45号',phone:'0831-93456789',businessHours:'07:00-18:00',latitude:28.5678,longitude:104.8234,cuisine:'特色小吃'},
  {id:16,name:'高县土火锅',image:'src/images/restaurants/tuhuoguo.jpg',gallery:['src/images/gallery/tuhuoguo-1.jpg','src/images/gallery/tuhuoguo-1.jpg'],rating:4.7,tags:['火锅','特色菜'],distance:'1.6km',price:'¥60-120',description:'高县土火锅是宜宾高县特色，用土陶锅炖煮，汤鲜味美，保温效果好。',address:'宜宾市高县庆符镇人民路78号',phone:'0831-94567890',businessHours:'11:00-22:00',latitude:28.4234,longitude:104.5567,cuisine:'火锅'},
  {id:17,name:'珙县烤鱼',image:'src/images/restaurants/kaoyu.jpg',gallery:['src/images/gallery/kaoyu-1.jpg','src/images/gallery/kaoyu-1.jpg'],rating:4.6,tags:['烤鱼','夜宵'],distance:'1.3km',price:'¥50-100',description:'珙县烤鱼选用新鲜鱼类，炭火烤制，外焦里嫩，配菜丰富。',address:'宜宾市珙县巡场镇建设路88号',phone:'0831-95678901',businessHours:'17:00-01:00',latitude:28.2345,longitude:104.7123,cuisine:'烧烤'},
  {id:18,name:'翠屏山庄',image:'src/images/restaurants/cuiping.jpg',gallery:['src/images/gallery/cuiping-1.jpg','src/images/gallery/cuiping-1.jpg'],rating:4.4,tags:['农家菜','特色菜'],distance:'2.8km',price:'¥80-150',description:'翠屏山庄位于翠屏山脚下，环境优美，提供地道农家菜。',address:'宜宾市翠屏区翠屏山路168号',phone:'0831-96789012',businessHours:'10:00-21:00',latitude:28.7789,longitude:104.6123,cuisine:'农家菜'},
  {id:19,name:'宜宾黄辣丁',image:'src/images/restaurants/huanglading.jpg',gallery:['src/images/gallery/huanglading-1.jpg','src/images/gallery/huanglading-1.jpg'],rating:4.7,tags:['黄辣丁','河鲜'],distance:'1.0km',price:'¥80-140',description:'宜宾黄辣丁是长江河鲜，肉质鲜嫩，鲜香四溢。',address:'宜宾市翠屏区南岸街道长江大道56号',phone:'0831-97890123',businessHours:'11:00-22:00',latitude:28.7530,longitude:104.6520,cuisine:'河鲜'},
  {id:20,name:'叙州烤鸭',image:'src/images/restaurants/kaoya.jpg',gallery:['src/images/gallery/kaoya-1.jpg','src/images/gallery/kaoya-1.jpg'],rating:4.5,tags:['烤鸭','川菜'],distance:'1.4km',price:'¥60-120',description:'叙州烤鸭皮脆肉嫩，配以特制酱料，是宜宾人喜爱的美食。',address:'宜宾市叙州区南岸街道叙府路128号',phone:'0831-98901234',businessHours:'10:30-21:30',latitude:28.7350,longitude:104.6550,cuisine:'川菜'}
];

// 获取所有餐厅
function getYibinRestaurants() {
  return yibinRestaurants;
}

// 根据ID获取餐厅
function getYibinRestaurantById(id) {
  return yibinRestaurants.find(function(r) { return r.id === parseInt(id); });
}

// 搜索餐厅
function searchYibinRestaurants(keyword) {
  var lower = keyword.toLowerCase();
  return yibinRestaurants.filter(function(r) {
    return r.name.toLowerCase().indexOf(lower) > -1 ||
           r.tags.some(function(t) { return t.toLowerCase().indexOf(lower) > -1; }) ||
           r.description.toLowerCase().indexOf(lower) > -1;
  });
}

// 获取推荐餐厅
function getYibinRecommended() {
  return yibinRestaurants.slice().sort(function(a, b) { return b.rating - a.rating; }).slice(0, 5);
}

// 随机获取餐厅
function getYibinRandom() {
  var idx = Math.floor(Math.random() * yibinRestaurants.length);
  return yibinRestaurants[idx];
}

// 按菜系获取
function getYibinByCuisine(cuisine) {
  return yibinRestaurants.filter(function(r) { return r.cuisine === cuisine; });
}

// 获取所有菜系
function getYibinCuisines() {
  var cuisines = [];
  yibinRestaurants.forEach(function(r) {
    if (cuisines.indexOf(r.cuisine) === -1) {
      cuisines.push(r.cuisine);
    }
  });
  return cuisines;
}

// 计算距离
function calculateDistance(lat1, lng1, lat2, lng2) {
  var R = 6371000;
  var dLat = (lat2 - lat1) * Math.PI / 180;
  var dLng = (lng2 - lng1) * Math.PI / 180;
  var a = Math.sin(dLat/2) * Math.sin(dLat/2) +
          Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
          Math.sin(dLng/2) * Math.sin(dLng/2);
  var c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return R * c;
}

// 格式化距离
function formatDistance(meters) {
  if (meters < 1000) return Math.round(meters) + 'm';
  return (meters / 1000).toFixed(1) + 'km';
}

// 按距离排序
function getYibinByDistance(userLat, userLng) {
  return yibinRestaurants.slice().map(function(r) {
    var dist = calculateDistance(userLat, userLng, r.latitude, r.longitude);
    return { restaurant: r, distance: dist, distanceText: formatDistance(dist) };
  }).sort(function(a, b) { return a.distance - b.distance; });
}

window.YibinData = {
  getAll: getYibinRestaurants,
  getById: getYibinRestaurantById,
  search: searchYibinRestaurants,
  getRecommended: getYibinRecommended,
  getRandom: getYibinRandom,
  getByCuisine: getYibinByCuisine,
  getCuisines: getYibinCuisines,
  getByDistance: getYibinByDistance,
  calculateDistance: calculateDistance,
  formatDistance: formatDistance
};