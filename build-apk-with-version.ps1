$ErrorActionPreference = "Stop"

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  寻味宜宾 - APK构建脚本（自动版本号）" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

$projectRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
$versionFile = Join-Path $projectRoot "version.json"
$buildGradle = Join-Path $projectRoot "android\app\build.gradle"

Write-Host "[1/6] 读取当前版本号..." -ForegroundColor Yellow
$versionData = Get-Content $versionFile | ConvertFrom-Json
$currentVersionCode = $versionData.versionCode
$currentVersionName = $versionData.versionName
Write-Host "  当前版本: $currentVersionName (Code: $currentVersionCode)" -ForegroundColor Green
Write-Host ""

Write-Host "[2/6] 更新版本号..." -ForegroundColor Yellow
$newVersionCode = $currentVersionCode + 1
$newVersionName = [math]::Round([double]$currentVersionName + 0.01, 2)
$versionData.versionCode = $newVersionCode
$versionData.versionName = $newVersionName.ToString()
$versionData | ConvertTo-Json -Depth 10 | Set-Content $versionFile
Write-Host "  新版本: $newVersionName (Code: $newVersionCode)" -ForegroundColor Green
Write-Host ""

Write-Host "[3/6] 更新build.gradle..." -ForegroundColor Yellow
$gradleContent = Get-Content $buildGradle -Raw
$gradleContent = $gradleContent -replace 'versionCode \d+', "versionCode $newVersionCode"
$gradleContent = $gradleContent -replace 'versionName "[\d\.]+"', "versionName `"$newVersionName`""
$gradleContent | Set-Content $buildGradle
Write-Host "  build.gradle已更新" -ForegroundColor Green
Write-Host ""

Write-Host "[4/6] 同步文件到www目录..." -ForegroundColor Yellow
Copy-Item -Path (Join-Path $projectRoot "src\styles\mobile.css") -Destination (Join-Path $projectRoot "www\src\styles\") -Force
Copy-Item -Path (Join-Path $projectRoot "src\modules\map-module.js") -Destination (Join-Path $projectRoot "www\src\modules\") -Force
Copy-Item -Path (Join-Path $projectRoot "index.html") -Destination (Join-Path $projectRoot "www\") -Force
Write-Host "  文件已同步" -ForegroundColor Green
Write-Host ""

Write-Host "[5/6] 同步Capacitor..." -ForegroundColor Yellow
Set-Location $projectRoot
npx cap sync android
Write-Host ""

Write-Host "[6/6] 构建APK..." -ForegroundColor Yellow
$env:Path = "C:\Program Files\Eclipse Adoptium\jdk-17.0.18.8-hotspot\bin;" + $env:Path
$localAppData = $env:LOCALAPPDATA
$androidHome = $localAppData + "\Android\Sdk"
$env:ANDROID_HOME = $androidHome
$env:JAVA_HOME = "C:\Program Files\Eclipse Adoptium\jdk-17.0.18.8-hotspot"
Set-Location (Join-Path $projectRoot "android")
.\gradlew assembleDebug --no-daemon
Write-Host ""

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  构建完成！" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  版本号: $newVersionName" -ForegroundColor Green
Write-Host "  APK位置: android\app\build\outputs\apk\debug\app-debug.apk" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Cyan

explorer "app\build\outputs\apk\debug"
