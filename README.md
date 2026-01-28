# Vite PWA 示例專案

這是一個完整的 Vite + Vue 3 + PWA 示例專案，展示了如何使用 `vite-plugin-pwa` 將 Vue 應用轉換為 Progressive Web App (PWA)。

## ✨ 功能特色

- ✅ **Service Worker** - 自動註冊和更新管理
- ✅ **Web App Manifest** - 完整的 PWA 配置
- ✅ **離線支援** - 靜態資源預緩存
- ✅ **更新提示** - 友好的更新通知界面
- ✅ **開發模式支援** - 開發時也能測試 PWA 功能
- ✅ **緩存策略** - 智能的資源緩存配置

## Recommended IDE Setup

[VS Code](https://code.visualstudio.com/) + [Vue (Official)](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (and disable Vetur).

## Recommended Browser Setup

- Chromium-based browsers (Chrome, Edge, Brave, etc.):
  - [Vue.js devtools](https://chromewebstore.google.com/detail/vuejs-devtools/nhdogjmejiglipccpnnnanhbledajbpd)
  - [Turn on Custom Object Formatter in Chrome DevTools](http://bit.ly/object-formatters)
- Firefox:
  - [Vue.js devtools](https://addons.mozilla.org/en-US/firefox/addon/vue-js-devtools/)
  - [Turn on Custom Object Formatter in Firefox DevTools](https://fxdx.dev/firefox-devtools-custom-object-formatters/)

## Type Support for `.vue` Imports in TS

TypeScript cannot handle type information for `.vue` imports by default, so we replace the `tsc` CLI with `vue-tsc` for type checking. In editors, we need [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar) to make the TypeScript language service aware of `.vue` types.

## Customize configuration

See [Vite Configuration Reference](https://vite.dev/config/).

## 📦 專案設置

### 安裝依賴

```sh
pnpm install
```

### 生成 PWA 圖標（可選但建議）

在 `public` 目錄下放置您的 logo 圖片，然後運行：

```sh
npx @vite-pwa/assets-generator --preset minimal public/logo.png
```

或訪問 [PWA Assets Generator](https://vite-pwa-org.netlify.app/assets-generator/) 使用線上工具。

## 🚀 開發

### 開發模式（支援 PWA）

```sh
pnpm dev
```

開發模式下 PWA 功能也會啟用，方便測試。

### 生產構建

```sh
pnpm build
```

構建完成後會生成：
- `manifest.webmanifest` - Web App Manifest
- `sw.js` - Service Worker 文件
- 所有靜態資源會被預緩存

### 預覽生產構建

```sh
pnpm preview
```

## 📱 PWA 功能

### 安裝應用

1. 在 Chrome/Edge 中打開應用
2. 點擊地址欄右側的安裝圖標
3. 或通過瀏覽器選單選擇「安裝應用程式」

### 離線使用

安裝應用後，即使斷開網路連接，應用仍然可以正常運行。

### 更新機制

當有新版本可用時，會自動顯示更新提示，用戶可以選擇立即更新或稍後更新。

## 📚 更多資訊

詳細的 PWA 配置說明請參考 [PWA-SETUP.md](./PWA-SETUP.md)

相關資源：
- [Vite PWA 官方文檔](https://vite-pwa-org.netlify.app/guide/)
- [Workbox 文檔](https://developers.google.com/web/tools/workbox)
- [PWA 最佳實踐](https://web.dev/pwa-checklist/)
