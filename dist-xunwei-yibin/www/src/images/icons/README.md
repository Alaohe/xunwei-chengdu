# 应用图标资源说明

## 图标要求

请准备以下尺寸的应用图标，放入此目录：

### 必需尺寸

| 文件名 | 尺寸 | 用途 |
|--------|------|------|
| icon-72.png | 72x72 | Android mdpi |
| icon-96.png | 96x96 | Android hdpi / PWA |
| icon-128.png | 128x128 | Android xhdpi |
| icon-144.png | 144x144 | Android xxhdpi |
| icon-152.png | 152x152 | iOS |
| icon-192.png | 192x192 | Android xxxhdpi / PWA |
| icon-384.png | 384x384 | PWA |
| icon-512.png | 512x512 | PWA / 启动屏 |

### 图标设计规范

1. **背景**: 建议使用纯色或渐变背景
2. **内容**: 居中放置Logo或图标
3. **安全区**: 重要内容保持在中心80%区域内
4. **格式**: PNG格式，支持透明度
5. **颜色**: 建议使用主题色 #E53935

### 快捷方式图标

| 文件名 | 尺寸 | 用途 |
|--------|------|------|
| recommend.png | 96x96 | 今日推荐快捷方式 |
| map.png | 96x96 | 地图探索快捷方式 |
| favorite.png | 96x96 | 我的收藏快捷方式 |

## 图标生成工具推荐

1. **在线工具**
   - https://realfavicongenerator.net/
   - https://www.pwabuilder.com/imageGenerator

2. **本地工具**
   - Adobe Illustrator
   - Figma
   - Sketch

## 使用说明

1. 设计一个1024x1024的高清图标
2. 使用工具批量生成各尺寸图标
3. 将生成的图标放入此目录
4. 运行 `npm run cap:sync` 同步到原生项目

## 注意事项

- iOS图标会自动添加圆角，设计时不需要预留
- Android 8.0+ 支持自适应图标，建议提供前景和背景分离的图标
- PWA图标需要maskable类型，确保内容在安全区内
