/**
 * LocalStorage 操作封装
 */

var STORAGE_KEYS = {
  FAVORITES: 'chengdu_food_favorites',
  RATINGS: 'chengdu_food_ratings',
  SEARCH_HISTORY: 'chengdu_food_search_history',
  HIDDEN_RESTAURANTS: 'chengdu_food_hidden'
};

function getFavorites() {
  try {
    var favorites = localStorage.getItem(STORAGE_KEYS.FAVORITES);
    return favorites ? JSON.parse(favorites) : [];
  } catch (error) {
    console.error('获取收藏列表失败:', error);
    return [];
  }
}

function addFavorite(restaurantId) {
  try {
    var favorites = getFavorites();
    if (!favorites.includes(restaurantId)) {
      favorites.push(restaurantId);
      localStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(favorites));
      return true;
    }
    return false;
  } catch (error) {
    console.error('添加收藏失败:', error);
    return false;
  }
}

function removeFavorite(restaurantId) {
  try {
    var favorites = getFavorites();
    var newFavorites = favorites.filter(function (id) { return id !== restaurantId; });
    if (newFavorites.length !== favorites.length) {
      localStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(newFavorites));
      return true;
    }
    return false;
  } catch (error) {
    console.error('取消收藏失败:', error);
    return false;
  }
}

function isFavorite(restaurantId) {
  try {
    var favorites = getFavorites();
    return favorites.includes(restaurantId);
  } catch (error) {
    console.error('检查收藏状态失败:', error);
    return false;
  }
}

function getRatings() {
  try {
    var ratings = localStorage.getItem(STORAGE_KEYS.RATINGS);
    return ratings ? JSON.parse(ratings) : [];
  } catch (error) {
    console.error('获取评分列表失败:', error);
    return [];
  }
}

function addRating(restaurantId, score, comment) {
  try {
    var ratings = getRatings();
    var newRating = {
      restaurantId: restaurantId,
      score: score,
      comment: comment,
      date: new Date().toISOString()
    };

    var existingIndex = ratings.findIndex(function (r) { return r.restaurantId === restaurantId; });
    if (existingIndex >= 0) {
      ratings[existingIndex] = newRating;
    } else {
      ratings.push(newRating);
    }

    localStorage.setItem(STORAGE_KEYS.RATINGS, JSON.stringify(ratings));
    return true;
  } catch (error) {
    console.error('添加评分失败:', error);
    return false;
  }
}

function getRatingByRestaurant(restaurantId) {
  try {
    var ratings = getRatings();
    return ratings.find(function (r) { return r.restaurantId === restaurantId; }) || null;
  } catch (error) {
    console.error('获取餐厅评分失败:', error);
    return null;
  }
}

function getRatingsWithRestaurants() {
  try {
    var ratings = getRatings();
    return ratings.map(function (rating) {
      var restaurant = window.YibinData ? window.YibinData.getById(rating.restaurantId) : null;
      return {
        restaurantId: rating.restaurantId,
        score: rating.score,
        comment: rating.comment,
        date: rating.date,
        restaurant: restaurant
      };
    }).filter(function (item) { return item.restaurant; });
  } catch (error) {
    console.error('获取评分列表失败:', error);
    return [];
  }
}

function getFavoriteRestaurants() {
  try {
    var favorites = getFavorites();
    return favorites.map(function (id) {
      return window.YibinData ? window.YibinData.getById(id) : null;
    }).filter(function (r) { return r; });
  } catch (error) {
    console.error('获取收藏餐厅失败:', error);
    return [];
  }
}

function getHiddenRestaurants() {
  try {
    var hidden = localStorage.getItem(STORAGE_KEYS.HIDDEN_RESTAURANTS);
    return hidden ? JSON.parse(hidden) : [];
  } catch (error) {
    console.error('获取隐藏餐厅失败:', error);
    return [];
  }
}

function addHiddenRestaurant(restaurantId) {
  try {
    var hidden = getHiddenRestaurants();
    if (!hidden.includes(restaurantId)) {
      hidden.push(restaurantId);
      localStorage.setItem(STORAGE_KEYS.HIDDEN_RESTAURANTS, JSON.stringify(hidden));
      return true;
    }
    return false;
  } catch (error) {
    console.error('隐藏餐厅失败:', error);
    return false;
  }
}

function removeHiddenRestaurant(restaurantId) {
  try {
    var hidden = getHiddenRestaurants();
    var newHidden = hidden.filter(function (id) { return id !== restaurantId; });
    if (newHidden.length !== hidden.length) {
      localStorage.setItem(STORAGE_KEYS.HIDDEN_RESTAURANTS, JSON.stringify(newHidden));
      return true;
    }
    return false;
  } catch (error) {
    console.error('恢复餐厅失败:', error);
    return false;
  }
}

function isHiddenRestaurant(restaurantId) {
  try {
    var hidden = getHiddenRestaurants();
    return hidden.includes(restaurantId);
  } catch (error) {
    console.error('检查隐藏状态失败:', error);
    return false;
  }
}

function filterHiddenRestaurants(restaurants) {
  if (!restaurants || !Array.isArray(restaurants)) return [];
  var hidden = getHiddenRestaurants();
  return restaurants.filter(function (r) {
    var id = typeof r === 'object' ? r.id : r;
    return !hidden.includes(id);
  });
}

function cleanInvalidData() {
  try {
    var favorites = getFavorites();
    var validFavorites = favorites.filter(function (id) {
      return window.YibinData ? window.YibinData.getById(id) !== null : false;
    });
    if (validFavorites.length !== favorites.length) {
      localStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(validFavorites));
      console.log('已清理无效的收藏数据');
    }

    var ratings = getRatings();
    var validRatings = ratings.filter(function (rating) {
      return window.YibinData ? window.YibinData.getById(rating.restaurantId) !== null : false;
    });
    if (validRatings.length !== ratings.length) {
      localStorage.setItem(STORAGE_KEYS.RATINGS, JSON.stringify(validRatings));
      console.log('已清理无效的评分数据');
    }
  } catch (error) {
    console.error('清理无效数据失败:', error);
  }
}

function getSearchHistory() {
  try {
    var history = localStorage.getItem(STORAGE_KEYS.SEARCH_HISTORY);
    return history ? JSON.parse(history) : [];
  } catch (error) {
    console.error('获取搜索历史失败:', error);
    return [];
  }
}

function addSearchHistory(keyword) {
  try {
    if (!keyword || keyword.trim() === '') {
      return false;
    }

    var history = getSearchHistory();
    history = history.filter(function (item) { return item !== keyword; });
    history.unshift(keyword);
    if (history.length > 10) {
      history = history.slice(0, 10);
    }

    localStorage.setItem(STORAGE_KEYS.SEARCH_HISTORY, JSON.stringify(history));
    return true;
  } catch (error) {
    console.error('添加搜索历史失败:', error);
    return false;
  }
}

function clearSearchHistory() {
  try {
    localStorage.removeItem(STORAGE_KEYS.SEARCH_HISTORY);
    return true;
  } catch (error) {
    console.error('清空搜索历史失败:', error);
    return false;
  }
}

window.Storage = {
  getFavorites: getFavorites,
  addFavorite: addFavorite,
  removeFavorite: removeFavorite,
  isFavorite: isFavorite,
  getRatings: getRatings,
  addRating: addRating,
  getRatingByRestaurant: getRatingByRestaurant,
  getRatingsWithRestaurants: getRatingsWithRestaurants,
  getFavoriteRestaurants: getFavoriteRestaurants,
  getSearchHistory: getSearchHistory,
  addSearchHistory: addSearchHistory,
  clearSearchHistory: clearSearchHistory,
  cleanInvalidData: cleanInvalidData,
  getHiddenRestaurants: getHiddenRestaurants,
  addHiddenRestaurant: addHiddenRestaurant,
  removeHiddenRestaurant: removeHiddenRestaurant,
  isHiddenRestaurant: isHiddenRestaurant,
  filterHiddenRestaurants: filterHiddenRestaurants
};
