<template>
  <div v-if="hasError" class="error-boundary">
    <van-empty
      image="error"
      description="页面出错了"
    >
      <van-button round type="primary" @click="handleReset">
        重新加载
      </van-button>
    </van-empty>
  </div>
  <slot v-else />
</template>

<script setup lang="ts">
import { ref, onErrorCaptured } from 'vue'

const hasError = ref(false)
const errorInfo = ref<any>(null)

// 捕获子组件错误
onErrorCaptured((err, instance, info) => {
  console.error('ErrorBoundary caught error:', err, info)
  hasError.value = true
  errorInfo.value = { err, instance, info }

  // 返回 false 阻止错误继续向上传播
  return false
})

const handleReset = () => {
  hasError.value = false
  errorInfo.value = null
  // 刷新页面
  window.location.reload()
}
</script>

<style scoped>
.error-boundary {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  padding: 20px;
}
</style>
