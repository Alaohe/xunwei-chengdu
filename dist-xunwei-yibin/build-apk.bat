@echo off
chcp 65001 >nul
echo ========================================
echo   寻味宜宾 - APK构建脚本
echo ========================================
echo.

:: 检查Java环境
echo [1/4] 检查Java环境...
java -version >nul 2>&1
if errorlevel 1 (
    echo [错误] 未检测到Java环境！
    echo 请先安装 JDK 17: https://adoptium.net/
    echo 安装后重启命令行再试
    pause
    exit /b 1
)
echo [OK] Java环境正常

:: 检查Android SDK
echo.
echo [2/4] 检查Android SDK...
if not defined ANDROID_HOME (
    echo [警告] 未设置 ANDROID_HOME 环境变量
    echo 尝试使用默认路径...
    
    :: 尝试常见路径
    if exist "%LOCALAPPDATA%\Android\Sdk" (
        set "ANDROID_HOME=%LOCALAPPDATA%\Android\Sdk"
        echo [OK] 找到SDK: %ANDROID_HOME%
    ) else if exist "C:\Android\Sdk" (
        set "ANDROID_HOME=C:\Android\Sdk"
        echo [OK] 找到SDK: %ANDROID_HOME%
    ) else (
        echo [错误] 未找到Android SDK！
        echo 请安装 Android Studio: https://developer.android.com/studio
        pause
        exit /b 1
    )
) else (
    echo [OK] Android SDK: %ANDROID_HOME%
)

:: 创建local.properties
echo.
echo [3/4] 配置项目...
cd android
echo sdk.dir=%ANDROID_HOME:\=\\% > local.properties
echo [OK] 配置完成

:: 构建APK
echo.
echo [4/4] 构建APK...
echo 这可能需要几分钟，请耐心等待...
echo.

call gradlew.bat assembleDebug

if errorlevel 1 (
    echo.
    echo [错误] 构建失败！
    echo 请检查错误信息并尝试解决
    pause
    exit /b 1
)

echo.
echo ========================================
echo   构建成功！
echo ========================================
echo.
echo APK文件位置：
echo %CD%\app\build\outputs\apk\debug\app-debug.apk
echo.
echo 您可以将此APK发送到微信文件传输助手
echo 然后在手机上下载安装
echo.

:: 打开APK所在目录
explorer "app\build\outputs\apk\debug"

pause
