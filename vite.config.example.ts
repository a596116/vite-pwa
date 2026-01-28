import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const isDev = mode === 'development'

  return {
    plugins: [
      vue(),
      vueDevTools(),
      VitePWA({
        registerType: 'prompt',
        includeAssets: ['favicon.ico', 'apple-touch-icon.png', 'mask-icon.svg'],
        manifest: {
          name: 'Vite PWA App',
          short_name: 'VitePWA',
          description: 'Vite PWA 示例應用程式',
          theme_color: '#ffffff',
          background_color: '#ffffff',
          display: 'standalone',
          orientation: 'portrait',
          scope: '/',
          start_url: '/',
          icons: [
            {
              src: 'pwa-192x192.png',
              sizes: '192x192',
              type: 'image/png'
            },
            {
              src: 'pwa-512x512.png',
              sizes: '512x512',
              type: 'image/png'
            },
            {
              src: 'pwa-512x512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'any maskable'
            }
          ]
        },
        workbox: {
          // ============================================
          // 預緩存配置（Precaching）
          // ============================================
          // 定義哪些文件在構建時被預緩存
          // 如果不需要預緩存，可以註解掉 globPatterns
          // 但這樣會失去離線功能
          ...(isDev 
            ? {
                globPatterns: ['**/*.html'], // 開發模式：只緩存 HTML
                globIgnores: ['**/node_modules/**/*', 'sw.js', 'workbox-*.js'],
              }
            : {
                globPatterns: ['**/*.{js,css,html,ico,png,svg,woff2,woff,ttf}'], // 生產模式：緩存所有靜態資源
              }
          ),
          
          // 清理過期的緩存
          cleanupOutdatedCaches: true,
          
          // Service Worker 行為配置
          skipWaiting: false,      // 是否跳過等待階段
          clientsClaim: false,     // 是否立即控制所有客戶端
          
          // ============================================
          // 運行時緩存配置（Runtime Caching）
          // ============================================
          // 定義在運行時如何緩存外部資源
          // 如果不需要緩存外部資源（如 Google Fonts），可以註解掉整個 runtimeCaching 數組
          runtimeCaching: [
            {
              // 匹配 Google Fonts API 的請求
              urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
              handler: 'CacheFirst', // 緩存優先策略
              options: {
                cacheName: 'google-fonts-cache',
                expiration: {
                  maxEntries: 10,        // 最多緩存 10 個條目
                  maxAgeSeconds: 60 * 60 * 24 * 365 // 緩存 365 天
                },
                cacheableResponse: {
                  statuses: [0, 200]     // 只緩存狀態碼為 0 或 200 的響應
                }
              }
            },
            {
              // 匹配 Google Fonts 靜態資源的請求
              urlPattern: /^https:\/\/fonts\.gstatic\.com\/.*/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'gstatic-fonts-cache',
                expiration: {
                  maxEntries: 10,
                  maxAgeSeconds: 60 * 60 * 24 * 365
                },
                cacheableResponse: {
                  statuses: [0, 200]
                }
              }
            }
            // 可以在這裡添加更多的運行時緩存規則
            // 例如：API 請求、圖片 CDN 等
          ]
          // ============================================
          // 如果不需要運行時緩存，註解掉上面的 runtimeCaching 數組：
          // runtimeCaching: []  // 或直接刪除這一行
          // ============================================
        },
        devOptions: {
          enabled: true,
          type: 'module'
        }
      })
    ],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url))
      }
    }
  }
})
