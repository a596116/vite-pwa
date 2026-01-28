# PWA 緩存策略說明

## 📚 緩存的定義

### 什麼是緩存（Cache）？

**緩存**是將資源（如 HTML、CSS、JavaScript、圖片等文件）存儲在瀏覽器的本地存儲中，以便：
1. **加快載入速度**：從本地讀取比從網路下載快得多
2. **支援離線使用**：即使沒有網路連接，應用仍可正常運行
3. **減少網路流量**：不需要重複下載相同的資源
4. **提升用戶體驗**：應用響應更快，使用更流暢

### PWA 中的兩種緩存類型

#### 1. **預緩存（Precaching）**
- **定義**：在構建時就確定要緩存的資源列表
- **時機**：Service Worker 安裝時自動下載並緩存
- **用途**：緩存應用程式的核心文件（HTML、CSS、JS、圖片等）
- **優點**：確保關鍵資源立即可用，支援離線使用
- **缺點**：會增加首次安裝的數據下載量

#### 2. **運行時緩存（Runtime Caching）**
- **定義**：在應用運行時，根據請求動態緩存資源
- **時機**：當用戶訪問某個資源時才緩存
- **用途**：緩存外部資源（如 Google Fonts、API 響應等）
- **優點**：按需緩存，節省初始下載時間
- **缺點**：首次訪問時仍需要網路連接

### 緩存策略（Caching Strategies）

Workbox 提供多種緩存策略：

1. **CacheFirst（緩存優先）**
   - 先檢查緩存，如果有就使用，沒有才從網路獲取
   - 適合：靜態資源、字體、圖片

2. **NetworkFirst（網路優先）**
   - 先嘗試從網路獲取，失敗才使用緩存
   - 適合：API 請求、需要最新數據的內容

3. **StaleWhileRevalidate（使用舊緩存，同時更新）**
   - 立即返回緩存內容，同時在背景更新緩存
   - 適合：需要快速響應但允許稍後更新的內容

4. **NetworkOnly（僅網路）**
   - 只從網路獲取，不使用緩存
   - 適合：需要實時數據的請求

5. **CacheOnly（僅緩存）**
   - 只使用緩存，不訪問網路
   - 適合：已預緩存的資源

## 🔧 配置說明

### 當前配置中的緩存部分

在 `vite.config.ts` 中，緩存相關的配置位於 `workbox` 選項中：

```typescript
workbox: {
  // 1. 預緩存配置（globPatterns）
  globPatterns: ['**/*.{js,css,html,ico,png,svg,woff2,woff,ttf}'],
  
  // 2. 運行時緩存配置（runtimeCaching）
  runtimeCaching: [
    // Google Fonts 緩存規則
    // ...
  ]
}
```

## ❌ 如何禁用緩存策略

如果您不需要配置緩存策略，可以註解掉以下部分：

### 選項 1：完全禁用緩存（不推薦）
註解掉整個 `workbox` 配置：

```typescript
VitePWA({
  registerType: 'prompt',
  // ... manifest 配置 ...
  // workbox: { ... }  // 註解掉整個 workbox 配置
})
```

⚠️ **注意**：這樣會完全禁用 Service Worker 的緩存功能，PWA 將無法離線使用。

### 選項 2：只禁用運行時緩存（推薦）
保留預緩存，只註解掉 `runtimeCaching`：

```typescript
workbox: {
  globPatterns: ['**/*.{js,css,html,ico,png,svg,woff2,woff,ttf}'],
  // runtimeCaching: [ ... ]  // 註解掉運行時緩存
}
```

### 選項 3：只禁用預緩存（不推薦）
註解掉 `globPatterns`，保留運行時緩存：

```typescript
workbox: {
  // globPatterns: ['**/*.{js,css,html,ico,png,svg,woff2,woff,ttf}'],  // 註解掉預緩存
  runtimeCaching: [ ... ]
}
```

## 💡 建議

- **保留預緩存**：這是 PWA 離線功能的基礎
- **可選運行時緩存**：如果不需要緩存外部資源（如 Google Fonts），可以註解掉 `runtimeCaching`
- **最小配置**：如果只想使用基本的 PWA 功能，可以只保留 `globPatterns`，註解掉 `runtimeCaching`
