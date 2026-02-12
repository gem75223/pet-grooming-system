# 寵物美容預約系統 - 後端 (Java)

這是寵物美容系統的 Spring Boot 後端，已從 Python 遷移。

## 前置需求
- Java 1.8 (已驗證路徑: `C:\Program Files\RedHat\java-1.8.0-openjdk-1.8.0.312-2`)
- Maven 3.x

## 專案結構
- `src/main/java`: Java 原始碼
- `src/main/resources`: 設定檔 (application.properties)
- `pom.xml`: Maven 建置設定

## 如何執行
1. **使用 IDE (IntelliJ IDEA / Eclipse)**:
   - 將 `backend` 資料夾作為專案開啟。
   - 匯入為 Maven 專案。
   - 執行 `PetGroomingApplication.java`。

2. **使用 Maven 命令列**:
   - 在 `backend` 目錄中開啟終端機。
   - 執行: `mvn spring-boot:run`

## API 端點
- `GET /` - 健康檢查
- `/customers` - 顧客管理
- `/pets` - 寵物管理
- `/appointments` - 預約管理
- `/coupons` - 優惠券管理
- `/notifications` - 通知管理

## 資料庫
預設使用 H2 記憶體資料庫。
- 控制台: `http://localhost:8000/h2-console`
- JDBC URL: `jdbc:h2:mem:petgrooming`
- 使用者: `sa`
- 密碼: `password`
