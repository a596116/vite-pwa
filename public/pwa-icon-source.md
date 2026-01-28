# PWA 圖標生成說明

為了完整配置 PWA，您需要生成以下圖標：

## 必需的圖標

1. **pwa-192x192.png** - 192x192 像素的圖標
2. **pwa-512x512.png** - 512x512 像素的圖標
3. **apple-touch-icon.png** - 180x180 像素（用於 iOS）
4. **mask-icon.svg** - SVG 格式的遮罩圖標（可選）

## 生成方式

### 方式一：使用 PWA Assets Generator

訪問 https://vite-pwa-org.netlify.app/assets-generator/ 使用線上工具生成

### 方式二：使用 CLI

```bash
npx @vite-pwa/assets-generator --preset minimal public/logo.png
```

將您的 logo.png 放在 public 目錄下，然後運行上述命令。

### 方式三：手動創建

使用任何圖片編輯工具創建上述尺寸的圖標，並放置在 `public` 目錄下。

## 注意事項

- 圖標應該是正方形
- 建議使用透明背景
- 確保圖標在不同尺寸下都清晰可見
