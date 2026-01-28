# Vite PWA 完整配置說明

本專案已完整配置 Vite PWA，包含以下功能：

## ✅ 已配置的功能

### 1. Service Worker
- ✅ 自動註冊 Service Worker
- ✅ 離線緩存策略
- ✅ 更新提示功能
- ✅ 開發模式支援

### 2. Web App Manifest
- ✅ 應用程式名稱和描述
- ✅ 圖標配置
- ✅ 主題顏色
- ✅ 顯示模式（standalone）
- ✅ 啟動 URL

### 3. 緩存策略
- ✅ 靜態資源預緩存
- ✅ Google Fonts 緩存
- ✅ 運行時緩存配置

## 📦 安裝步驟

1. **安裝依賴**
   ```bash
   pnpm install
   ```

2. **生成 PWA 圖標**（可選但建議）
   
   將您的 logo 圖片放在 `public` 目錄下，然後運行：
   ```bash
   npx @vite-pwa/assets-generator --preset minimal public/logo.png
   ```
   
   或者訪問 https://vite-pwa-org.netlify.app/assets-generator/ 使用線上工具生成。

   需要的圖標：
   - `pwa-192x192.png`
   - `pwa-512x512.png`
   - `apple-touch-icon.png` (180x180)
   - `mask-icon.svg` (可選)

3. **開發模式運行**
   ```bash
   pnpm dev
   ```
   
   在開發模式下，PWA 功能也會啟用（通過 `devOptions.enabled: true`）

4. **生產模式構建**
   ```bash
   pnpm build
   ```
   
   構建完成後，會生成：
   - `manifest.webmanifest` - Web App Manifest
   - `sw.js` - Service Worker 文件
   - 所有靜態資源會被預緩存

5. **預覽生產構建**
   ```bash
   pnpm preview
   ```

## 🔧 配置說明

### Service Worker 註冊類型

當前配置為 `registerType: 'prompt'`，這意味著：
- 當有新版本可用時，會顯示更新提示
- 用戶可以選擇立即更新或稍後更新

如需改為自動更新，將 `vite.config.ts` 中的 `registerType` 改為 `'autoUpdate'`。

### 緩存策略

- **靜態資源**：使用預緩存策略，構建時自動緩存
- **Google Fonts**：使用 CacheFirst 策略，緩存 365 天
- **其他資源**：根據 Workbox 默認策略處理

## 📱 測試 PWA 功能

1. **安裝應用**
   - 在 Chrome/Edge 中打開應用
   - 點擊地址欄右側的安裝圖標
   - 或通過瀏覽器選單選擇「安裝應用程式」

2. **離線測試**
   - 安裝應用後，斷開網路連接
   - 應用應該仍然可以正常運行

3. **更新測試**
   - 修改代碼並重新構建
   - 重新載入應用，應該會看到更新提示

## 🔍 調試

### 檢查 Service Worker
1. 打開 Chrome DevTools
2. 前往 Application > Service Workers
3. 查看 Service Worker 狀態和緩存

### 檢查 Manifest
1. 打開 Chrome DevTools
2. 前往 Application > Manifest
3. 查看 Web App Manifest 配置

### 清除緩存
如果遇到緩存問題，可以在 DevTools 的 Application > Clear storage 中清除所有數據。

## 📚 參考資源

- [Vite PWA 官方文檔](https://vite-pwa-org.netlify.app/guide/)
- [Workbox 文檔](https://developers.google.com/web/tools/workbox)
- [PWA 最佳實踐](https://web.dev/pwa-checklist/)
