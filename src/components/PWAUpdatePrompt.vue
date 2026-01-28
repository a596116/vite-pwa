<template>
  <div v-if="needRefresh" class="pwa-update-prompt">
    <div class="pwa-update-prompt-content">
      <p>有新版本可用！</p>
      <div class="pwa-update-prompt-actions">
        <button @click="updateServiceWorker" class="update-button">
          立即更新
        </button>
        <button @click="closePrompt" class="close-button">
          稍後
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRegisterSW } from 'virtual:pwa-register/vue'

const { needRefresh, updateServiceWorker } = useRegisterSW({
  onRegistered(r) {
    console.log('Service Worker 已註冊')
    if (r) {
      r.update()
    }
  },
  onRegisterError(error) {
    console.error('Service Worker 註冊錯誤', error)
  },
  onNeedRefresh() {
    console.log('有新版本可用')
  },
  onOfflineReady() {
    console.log('應用程式已準備好離線使用')
  }
})

const closePrompt = () => {
  // 關閉提示，但 needRefresh 會由插件管理
  // 如果需要手動關閉，可以通過其他方式實現
}
</script>

<style scoped>
.pwa-update-prompt {
  position: fixed;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
  background: #fff;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  padding: 16px 24px;
  z-index: 1000;
  max-width: 400px;
  width: 90%;
}

.pwa-update-prompt-content {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.pwa-update-prompt-content p {
  margin: 0;
  font-size: 14px;
  color: #333;
}

.pwa-update-prompt-actions {
  display: flex;
  gap: 8px;
  justify-content: flex-end;
}

.update-button,
.close-button {
  padding: 8px 16px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  transition: background-color 0.2s;
}

.update-button {
  background-color: #42b983;
  color: white;
}

.update-button:hover {
  background-color: #35a372;
}

.close-button {
  background-color: #f0f0f0;
  color: #333;
}

.close-button:hover {
  background-color: #e0e0e0;
}
</style>
