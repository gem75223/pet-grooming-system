@echo off
chcp 65001 >nul
set "JAVA_HOME=C:\Program Files\RedHat\java-1.8.0-openjdk-1.8.0.312-2"
set "PATH=%JAVA_HOME%\bin;%PATH%"

echo === 正在準備啟動寵物美容後端系統 (Java) ===
echo Java Home: %JAVA_HOME%
java -version

where mvn >nul 2>nul
if %errorlevel% neq 0 (
    echo.
    echo [錯誤] 找不到 'mvn' 指令。
    echo 請確保您已安裝 Maven，或使用 IDE (IntelliJ/Eclipse) 開啟 backend 資料夾。
    echo 系統無法自動啟動後端，因為缺少必要的建置工具。
    exit /b 1
)

echo [資訊] 偵測到 Maven，正在啟動...
cd backend
mvn spring-boot:run
