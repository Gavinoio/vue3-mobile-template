import { defineStore } from 'pinia'
import { ref } from 'vue'

// 基础状态管理
export const useAppStore = defineStore('app', () => {
  // 全局加载状态
  const loading = ref(false)

  // 主题设置
  const theme = ref<'light' | 'dark'>('light')

  // 设置加载状态
  const setLoading = (status: boolean) => {
    loading.value = status
  }

  // 显示加载
  const showLoading = () => {
    loading.value = true
  }

  // 隐藏加载
  const hideLoading = () => {
    loading.value = false
  }

  // 切换主题
  const toggleTheme = () => {
    theme.value = theme.value === 'light' ? 'dark' : 'light'
  }

  return {
    loading,
    theme,
    setLoading,
    showLoading,
    hideLoading,
    toggleTheme
  }
})
