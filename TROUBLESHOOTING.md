# 疑難排解指南

## 已修復的警告

### 1. Peer Dependency 警告 ✅

**問題**：
```
✕ unmet peer vite@"^3.1.0 || ^4.0.0 || ^5.0.0 || ^6.0.0": found 7.3.1
```

**解決方案**：
已將 `vite-plugin-pwa` 從 `^0.21.1` 升級到 `^1.2.0`，新版本支援 Vite 7。

**操作**：
```bash
pnpm install
```

### 2. Glob Pattern 警告 ⚠️

**問題**：
```
One of the glob patterns doesn't match any files. Please remove or fix the following:
{
  "globDirectory": "/Users/haodai/Code/Github/vite-pwa/dev-dist",
  "globPattern": "**/*.{js,css,html,ico,png,svg,woff2}",
  ...
}
```

**說明**：
這個警告在**開發模式**下是**正常的**，不會影響功能。原因是：
- 開發模式下文件結構與生產模式不同
- Vite 在開發時使用內存中的模組，不會生成實際的文件到 `dev-dist`
- 這個警告只在開發模式下出現，生產構建時不會有問題
- Workbox 在開發模式下嘗試匹配文件時找不到匹配項，因此產生警告

**解決方案**：
- ✅ 已配置開發模式使用更寬鬆的 `globPatterns`（只匹配 HTML）
- ✅ 已添加 `cleanupOutdatedCaches` 配置
- ⚠️ **此警告可以安全忽略**，不影響 PWA 功能
- 💡 如果警告仍然出現，這是正常的，因為開發模式下文件結構確實不同

**完全消除警告的方法**（可選）：
如果您想完全消除這個警告，可以在 `vite.config.ts` 中禁用開發模式下的 PWA：

```typescript
devOptions: {
  enabled: false, // 改為 false 以禁用開發模式下的 PWA
  type: 'module'
}
```

但這樣就無法在開發模式下測試 PWA 功能了。

### 3. Workbox Window 依賴 ✅

**問題**：
```
Failed to resolve import "workbox-window" from "../../../../../@vite-plugin-pwa/virtual:pwa-register/vue"
```

**解決方案**：
雖然 `workbox-window` 是 `vite-plugin-pwa` 的依賴，但在某些情況下 Vite 無法正確解析它。已將 `workbox-window` 添加到 `dependencies`（而不是 `devDependencies`），因為它在運行時（瀏覽器中）需要。

**操作**：
1. 重新安裝依賴：
   ```bash
   pnpm install
   ```

2. 清除 Vite 緩存（如果問題仍然存在）：
   ```bash
   rm -rf node_modules/.vite
   ```

3. 重新啟動開發伺服器：
   ```bash
   pnpm dev
   ```

這會安裝 `workbox-window` 並解決模組解析問題。

## 常見問題

### Q: 開發模式下 Service Worker 不工作？

A: 確保 `devOptions.enabled: true` 已設置。當前配置已啟用開發模式支援。

### Q: 更新提示不顯示？

A: 檢查以下幾點：
1. 確保 `registerType: 'prompt'` 已設置
2. 確保 `PWAUpdatePrompt` 組件已添加到 `App.vue`
3. 重新構建應用後重新載入頁面

### Q: 如何清除 Service Worker 緩存？

A: 在 Chrome DevTools 中：
1. 打開 DevTools (F12)
2. 前往 Application > Clear storage
3. 點擊 "Clear site data"

### Q: 如何測試離線功能？

A: 
1. 構建應用：`pnpm build`
2. 預覽：`pnpm preview`
3. 在 Chrome DevTools 中：
   - 前往 Network 標籤
   - 選擇 "Offline" 模式
   - 重新載入頁面

## 更新日誌

- ✅ 升級 `vite-plugin-pwa` 到 `^1.2.0` 以支援 Vite 7
- ✅ 優化 workbox 配置
- ✅ 移除不必要的依賴
