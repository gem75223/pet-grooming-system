# 將專案上傳至 GitHub

由於您的環境沒有安裝 GitHub CLI (`gh`)，請依照以下步驟手動上傳程式碼。

## 步驟 1: 在 GitHub 建立新儲存庫 (Repository)

1.  登入 [GitHub](https://github.com/)。
2.  點擊右上角的 **+** 號，選擇 **New repository**。
3.  輸入 **Repository name** (例如 `pet-grooming-system`)。
4.  **Description** (選填) 可以輸入專案描述。
5.  選擇 **Public** (公開) 或 **Private** (私人)。
6.  **不要勾選** "Initialize this repository with..." 下的任何選項 (因為我們已經在本地初始化了)。
7.  點擊 **Create repository**。

## 步驟 2: 將本地程式碼推送至 GitHub

在 GitHub 建立儲存庫後，您會看到一頁說明。請找到 **"…or push an existing repository from the command line"** 這一區塊。

請在您的終端機 (Terminal) 或 PowerShell 中，依序執行以下指令 (請將 `YOUR-USERNAME` 替換為您的 GitHub 帳號)：

### 如果使用 HTTPS (推薦新手使用)

```bash
git remote add origin https://github.com/YOUR-USERNAME/pet-grooming-system.git
git branch -M main
git push -u origin main
```

> **注意**: 執行 `git push` 時，可能會要求您輸入 GitHub 的帳號密碼。若是使用 HTTPS，密碼部分請輸入您的 **Personal Access Token (PAT)**，而非登入密碼。

### 如果使用 SSH (如果您已設定 SSH Key)

```bash
git remote add origin git@github.com:YOUR-USERNAME/pet-grooming-system.git
git branch -M main
git push -u origin main
```

## 步驟 3: 確認上傳成功

重新整理 GitHub 網頁，您應該就能看到所有的程式碼檔案了。

## 常見問題

**Q: 執行 `git push` 時出現 "Permission denied" 或 "Authentication failed"?**
A: 這通常是權限問題。請確認您輸入的帳號正確，且密碼是有效的 Personal Access Token (PAT) 或已正確設定 SSH Key。
