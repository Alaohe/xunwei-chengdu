# 寻味宜宾 - APK构建指南

## 一、环境安装（首次必须）

### 步骤1：安装 Java JDK 17

1. 下载地址：https://adoptium.net/
2. 选择版本：**JDK 17** (LTS)
3. 选择系统：Windows x64
4. 下载 .msi 安装包并安装
5. 安装时勾选"设置JAVA_HOME环境变量"

### 步骤2：安装 Android SDK

**方式A：安装 Android Studio（推荐）**
1. 下载地址：https://developer.android.com/studio
2. 安装 Android Studio
3. 首次启动时，会自动下载 Android SDK

**方式B：仅安装命令行工具**
1. 下载地址：https://developer.android.com/studio#command-tools
2. 解压到 `C:\Android\sdk`
3. 设置环境变量：
   - `ANDROID_HOME = C:\Android\sdk`
   - Path 添加：`%ANDROID_HOME%\platform-tools`

### 步骤3：设置环境变量

打开 PowerShell（管理员），运行：

```powershell
# 设置 JAVA_HOME（根据实际安装路径修改）
[Environment]::SetEnvironmentVariable("JAVA_HOME", "C:\Program Files\Eclipse Adoptium\jdk-17.0.10.7-hotspot", "User")

# 设置 ANDROID_HOME（根据实际安装路径修改）
[Environment]::SetEnvironmentVariable("ANDROID_HOME", "C:\Users\你的用户名\AppData\Local\Android\Sdk", "User")

# 添加到 PATH
$path = [Environment]::GetEnvironmentVariable("Path", "User")
[Environment]::SetEnvironmentVariable("Path", "$path;%JAVA_HOME%\bin;%ANDROID_HOME%\platform-tools;%ANDROID_HOME%\tools", "User")
```

### 步骤4：验证环境

关闭并重新打开 PowerShell，运行：

```powershell
java -version
# 应显示：openjdk version "17.x.x"

echo $env:JAVA_HOME
# 应显示 Java 安装路径

echo $env:ANDROID_HOME
# 应显示 Android SDK 路径
```

---

## 二、构建APK

### 方式1：使用构建脚本（推荐）

双击运行 `build-apk.bat`

### 方式2：命令行构建

```powershell
# 进入项目目录
cd android

# 构建 Debug APK
.\gradlew assembleDebug

# 或构建 Release APK（需要签名）
.\gradlew assembleRelease
```

---

## 三、APK位置

构建完成后，APK文件位于：

- **Debug版本**：`android\app\build\outputs\apk\debug\app-debug.apk`
- **Release版本**：`android\app\build\outputs\apk\release\app-release.apk`

---

## 四、传输到手机

### 方式1：微信传输
1. 将APK文件发送到微信文件传输助手
2. 在手机上点击下载
3. 下载后点击安装（可能需要允许安装未知来源应用）

### 方式2：数据线传输
1. 用数据线连接手机和电脑
2. 将APK复制到手机存储
3. 在手机文件管理器中点击安装

### 方式3：扫码下载
1. 将APK上传到云盘或服务器
2. 生成下载链接二维码
3. 手机扫码下载

---

## 五、常见问题

### Q: 提示"JAVA_HOME is not set"
A: 确保已安装JDK并正确设置环境变量，重启PowerShell

### Q: 提示"SDK location not found"
A: 在 android 目录下创建 `local.properties` 文件，内容：
```
sdk.dir=C\:\\Users\\你的用户名\\AppData\\Local\\Android\\Sdk
```

### Q: 构建失败 "Could not resolve all files"
A: 检查网络连接，或配置国内镜像源

### Q: 手机安装失败
A: 在手机设置中开启"允许安装未知来源应用"

---

## 六、项目文件结构

```
hxt/
├── android/              # Android原生项目
│   ├── app/              # 应用模块
│   ├── gradle/           # Gradle配置
│   ├── build.gradle      # 项目构建配置
│   └── gradlew.bat       # Gradle包装器
├── www/                  # Web资源（已同步）
├── build-apk.bat         # 一键构建脚本
└── APK构建指南.md        # 本文档
```

---

## 七、技术支持

如有问题，请检查：
1. Java版本是否为17+
2. Android SDK是否正确安装
3. 环境变量是否正确设置
4. 网络连接是否正常
