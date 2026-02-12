# Docker 專案啟動指南

本文件說明如何使用 Docker 快速啟動 Pet Grooming System。

## 前置需求

請確保您的電腦已安裝以下軟體：

1.  **Docker Desktop**: 請至 [Docker 官網](https://www.docker.com/products/docker-desktop/) 下載並安裝。
2.  **PowerShell**: Windows 內建，用於執行自動化腳本。

## 快速啟動 (推薦)

我們提供了一個自動化腳本，可以一鍵清理舊環境並啟動新服務。

1.  開啟 PowerShell 或終端機。
2.  切換到專案根目錄。
3.  執行以下指令：

    ```powershell
    .\start_docker.ps1
    ```

腳本會自動執行以下動作：
- 檢查 Docker 是否正在執行。
- 停止並移除舊的容器 (如果存在)。
- 重新建置並啟動 Backend 與 Frontend 容器。
- 顯示服務存取網址。

## 手動啟動

如果您偏好手動操作，可以執行以下指令：

1.  **清理舊環境** (選用)：
    ```bash
    docker-compose down
    ```

2.  **建置並啟動服務**：
    ```bash
    docker-compose up --build -d
    ```

3.  **查看日誌** (選用)：
    ```bash
    docker-compose logs -f
    ```

## 存取服務

啟動成功後，您可以透過以下網址存取服務：

- **Frontend (使用者介面)**: [http://localhost:80](http://localhost:80)
- **Backend (API 伺服器)**: [http://localhost:8081](http://localhost:8081)

## 疑難排解

### 1. 連接埠衝突 (Port Conflict)
如果看到類似 `Bind for 0.0.0.0:8081 failed: port is already allocated` 的錯誤，表示埠號 8081 已經被其他程式佔用 (可能是您本地執行的 Java 程式)。

**解決方法**：
- 請先關閉本地執行的後端程式 (`mvn spring-boot:run`) 或前端程式。
- 或者，您可以修改 `docker-compose.yml` 中的埠號對應。

### 2. 資料庫連線失敗
如果是第一次啟動，資料庫初始化可能需要一點時間。請稍等幾秒鐘，後端會自動重試連線。

### 3. H2 Console
開發模式下，您可以存取 H2 資料庫後台：
- 網址: [http://localhost:8081/h2-console](http://localhost:8081/h2-console)
- JDBC URL: `jdbc:h2:mem:petgrooming`
- User Name: `sa`
- Password: `password`
