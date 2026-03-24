# Codemagic iOS应用构建指南

## 一、准备工作

### 1.1 注册Codemagic账号

1. 访问 [Codemagic官网](https://codemagic.io)
2. 点击 "Get Started" 或 "Sign Up"
3. 使用GitHub账号登录（推荐）
4. 完成注册流程

### 1.2 连接GitHub仓库

1. 登录Codemagic后，点击 "Connect to GitHub"
2. 授权Codemagic访问您的GitHub仓库
3. 选择要构建的仓库：
   - 如果已有仓库：直接选择
   - 如果没有仓库：创建新仓库

**仓库信息**：
- 仓库名称：`xunwei-yibin`（或您自定义的名称）
- 仓库描述：寻味宜宾 - 美食推荐移动应用
- 可见性：Public（公开）或 Private（私有）

### 1.3 准备项目文件

确保项目根目录包含以下文件：
- `package.json` - 项目配置文件
- `capacitor.config.json` - Capacitor配置
- `www/` - Web资源目录
- `ios/` - iOS平台文件（已自动生成）

---

## 二、配置Codemagic构建设置

### 2.1 创建新构建项目

1. 在Codemagic控制台点击 "New Project"
2. 填写项目信息：
   - **Project Name**: `寻味宜宾`
   - **Description**: 寻味宜宾美食推荐应用
   - **Platform**: iOS
   - **Repository**: 选择刚连接的GitHub仓库
   - **Branch**: `main`（或您的主分支）
   - **Build Trigger**: 选择 "Automatic"（自动构建）

### 2.2 配置构建设置

#### 基本设置
- **Build Type**: `App Store`（App Store版本）或 `Ad Hoc`（测试版本）
- **Scheme**: `com.yibin.food`（与capacitor.config.json中的appId一致）
- **Configuration**: `Debug` 或 `Release`

#### 代码签名（重要！）
- **Code Signing**:
  - **Automatic Signing**（自动签名，推荐）
    - 需要上传证书和配置文件
  - **Manual Signing**（手动签名）
    - 需要提供.p12证书和.provisioning profile

#### 构建脚本
- **Build Script**: 保持默认即可
- **Export Method**: 选择 "App Store" 或 "Ad Hoc"

#### 高级设置
- **Xcode Version**: 选择最新稳定版（如 Xcode 15.0）
- **CocoaPods Version**: 保持默认
- **Test Flight**: 可选，用于TestFlight测试

---

## 三、触发构建

### 3.1 自动构建（推荐）

配置完成后，Codemagic会自动检测到代码提交并开始构建：
1. 每次推送代码到GitHub，自动触发构建
2. 在Codemagic控制台查看构建日志
3. 构建完成后自动生成.ipa文件

### 3.2 手动构建

如果需要手动触发构建：
1. 在Codemagic控制台找到您的项目
2. 点击 "Build Now" 按钮
3. 选择要构建的分支
4. 等待构建完成

---

## 四、下载和安装

### 4.1 下载.ipa文件

1. 构建完成后，在Codemagic控制台点击 "Artifacts" 或 "Builds"
2. 找到最新的构建记录
3. 点击下载.ipa文件
4. 文件名格式：`寻味宜宾-版本号-日期.ipa`

### 4.2 安装到iPhone

#### 方式一：使用TestFlight（推荐）
1. 将.ipa文件上传到App Store Connect
2. 创建新的TestFlight测试
3. 邀请测试人员（或自己测试）
4. 在iPhone上安装TestFlight应用

#### 方式二：使用Ad Hoc分发
1. 将.ipa文件和.mobileprovision文件打包
2. 通过邮件或网页链接发送给测试设备
3. 在iPhone上点击链接安装

#### 方式三：使用Xcode安装（开发测试）
1. 将.ipa文件拖拽到Xcode
2. 连接iPhone设备
3. 在Xcode中选择设备
4. 点击 "Install" 按钮

---

## 五、常见问题

### 5.1 构建失败

**问题**：构建过程中出现错误

**解决方案**：
1. 检查Codemagic控制台的错误日志
2. 确认所有依赖已正确安装
3. 检查Capacitor配置是否正确
4. 查看Xcode项目配置

### 5.2 签名失败

**问题**：代码签名错误

**解决方案**：
1. 确认证书和配置文件有效
2. 检查Bundle ID是否匹配
3. 确保选择了正确的签名方式

### 5.3 依赖安装失败

**问题**：CocoaPods安装失败

**解决方案**：
1. Codemagic会自动处理，无需手动干预
2. 如仍失败，检查Podfile配置

---

## 六、快速参考

### 6.1 项目配置文件位置

- **Capacitor配置**: `capacitor.config.json`
  ```json
  {
    "appId": "com.yibin.food",
    "appName": "寻味宜宾",
    "webDir": "www"
  }
  ```

- **应用图标**: `ios/App/App/Assets.xcassets/AppIcon.appiconset/`
- **启动画面**: `ios/App/App/Assets.xcassets/Splash.imageset/`

### 6.2 重要提示

1. **首次构建**：首次使用Codemagic构建可能需要较长时间（5-10分钟）
2. **自动构建**：配置自动构建后，每次代码提交都会触发，注意控制构建次数
3. **构建限制**：免费账户每月有构建次数限制
4. **证书管理**：确保证书在有效期内

---

## 七、联系支持

如果遇到问题：
- **Codemagic文档**: https://docs.codemagic.io
- **Codemagic支持**: support@codemagic.io
- **Capacitor文档**: https://capacitorjs.com/docs

---

*文档版本：v1.0*
*最后更新：2026年3月*
