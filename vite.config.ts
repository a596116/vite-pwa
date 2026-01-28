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
          // 預緩存配置（Precaching）- 核心功能，建議保留
          // ============================================
          // 定義哪些文件在構建時被預緩存
          // 如果註解掉，將失去離線功能
          ...(isDev 
            ? {
                // 開發模式：使用更寬鬆的配置，只緩存 HTML
                globPatterns: ['**/*.html'],
                globIgnores: ['**/node_modules/**/*', 'sw.js', 'workbox-*.js'],
              }
            : {
                // 生產模式：完整的預緩存配置
                globPatterns: ['**/*.{js,css,html,ico,png,svg,woff2,woff,ttf}'],
              }
          ),
          cleanupOutdatedCaches: true,
          skipWaiting: false,
          clientsClaim: false,
          
          // ============================================
          // 運行時緩存配置（Runtime Caching）- 可選
          // ============================================
          // 如果不需要緩存外部資源（如 Google Fonts），可以註解掉整個 runtimeCaching 數組
          // 註解方式：將下面的 runtimeCaching: [...] 改為 // runtimeCaching: [...]
          runtimeCaching: [
            {
              urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'google-fonts-cache',
                expiration: {
                  maxEntries: 10,
                  maxAgeSeconds: 60 * 60 * 24 * 365 // <== 365 days
                },
                cacheableResponse: {
                  statuses: [0, 200]
                }
              }
            },
            {
              urlPattern: /^https:\/\/fonts\.gstatic\.com\/.*/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'gstatic-fonts-cache',
                expiration: {
                  maxEntries: 10,
                  maxAgeSeconds: 60 * 60 * 24 * 365 // <== 365 days
                },
                cacheableResponse: {
                  statuses: [0, 200]
                }
              }
            }
          ]
          // ============================================
          // 如果不需要運行時緩存，可以將上面的 runtimeCaching 改為：
          // runtimeCaching: []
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
