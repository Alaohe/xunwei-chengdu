# 地图页面动画问题修复 - The Implementation Plan (Decomposed and Prioritized Task List)

## [x] Task 1: 为地图卡片滑块添加CSS过渡动画
- **Priority**: P0
- **Depends On**: None
- **Description**: 
  - 为 `.map-card-slider` 类添加 CSS `transition` 属性
  - 设置合适的动画时长和缓动函数
  - 确保动画流畅自然
- **Acceptance Criteria Addressed**: AC-1
- **Test Requirements**:
  - `human-judgement` TR-1.1: 点击导航按钮时，卡片滑动具有平滑过渡效果
  - `human-judgement` TR-1.2: 滑动手势时，卡片滑动具有平滑过渡效果
- **Notes**: 建议动画时长 300-400ms，使用 ease-out 缓动函数

## [x] Task 2: 修复卡片位置属性更新逻辑
- **Priority**: P0
- **Depends On**: None
- **Description**: 
  - 创建一个新函数 `updateCardPositions()` 来更新所有卡片的 `data-position` 属性
  - 在 `moveNext()`、`movePrev()` 和 `selectRestaurant()` 函数中调用新函数
  - 确保 `current`、`prev`、`next` 三个位置属性正确设置
- **Acceptance Criteria Addressed**: AC-2
- **Test Requirements**:
  - `programmatic` TR-2.1: 切换卡片后，当前卡片具有 `data-position="current"`
  - `programmatic` TR-2.2: 切换卡片后，前一张卡片具有 `data-position="prev"`
  - `programmatic` TR-2.3: 切换卡片后，后一张卡片具有 `data-position="next"`
- **Notes**: 使用双向循环链表的特性来正确计算前后卡片

## [x] Task 3: 完善卡片指示器和地图中心更新
- **Priority**: P1
- **Depends On**: Task 2
- **Description**: 
  - 确保 `updateIndicator()` 函数正确工作
  - 确保 `centerMapOnCurrent()` 函数正确工作
  - 验证动画期间指示器和地图中心的更新时机
- **Acceptance Criteria Addressed**: AC-3, AC-4
- **Test Requirements**:
  - `human-judgement` TR-3.1: 切换卡片后，底部指示器的活跃点正确对应
  - `human-judgement` TR-3.2: 切换卡片后，地图中心移动到当前餐厅位置
- **Notes**: 考虑在动画开始时或结束时更新，提供更好的用户体验

## [x] Task 4: 测试和优化动画效果
- **Priority**: P1
- **Depends On**: Task 1, Task 2, Task 3
- **Description**: 
  - 在不同设备上测试动画效果
  - 优化动画参数（时长、缓动函数）
  - 确保动画在各种情况下都流畅
- **Acceptance Criteria Addressed**: AC-1, AC-2, AC-3, AC-4
- **Test Requirements**:
  - `human-judgement` TR-4.1: 动画流畅，无明显卡顿
  - `human-judgement` TR-4.2: 快速连续切换时，动画仍然正常工作
  - `human-judgement` TR-4.3: 在不同屏幕尺寸下，动画效果一致
- **Notes**: 考虑添加防抖或节流机制防止快速连续点击
