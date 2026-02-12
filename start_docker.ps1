# 設定主控台編碼為 UTF-8 以避免亂碼
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8

Write-Host "正在檢查 Docker 狀態 (Checking Docker)..." -ForegroundColor Cyan
try {
    $dockerInfo = docker info 2>&1
    if ($LASTEXITCODE -ne 0) { throw "Docker not running" }
    Write-Host "Docker 正在執行 (Docker is running)." -ForegroundColor Green
}
catch {
    Write-Host "錯誤: Docker 未執行。請啟動 Docker Desktop。" -ForegroundColor Red
    exit 1
}

Write-Host "正在清理舊容器 (Cleaning old containers)..." -ForegroundColor Cyan
docker-compose down

Write-Host "正在建置並啟動服務 (Building and starting)..." -ForegroundColor Cyan
docker-compose up --build -d
if ($LASTEXITCODE -ne 0) {
    Write-Host "啟動失敗 (Start failed)。" -ForegroundColor Red
    exit 1
}

Write-Host "正在等待服務初始化 (Waiting)..." -ForegroundColor Cyan
Start-Sleep -Seconds 10

Write-Host "專案啟動成功! (Success!)" -ForegroundColor Green
Write-Host "--------------------------------------------------" -ForegroundColor Gray
Write-Host "Frontend: http://localhost:80"
Write-Host "Backend:  http://localhost:8081"
Write-Host "--------------------------------------------------" -ForegroundColor Gray
Write-Host "查看日誌指令: docker-compose logs -f" -ForegroundColor Gray
