<template>
  <!-- 全局 Loading -->
  <Loading :visible="appStore.loading" text="加载中..." />

  <!-- 路由视图 -->
  <RouterView v-slot="{ Component }">
    <transition name="fade" mode="out-in">
      <component :is="Component" />
    </transition>
  </RouterView>
</template>

<script setup lang="ts">
import { RouterView } from 'vue-router'
import { useAppStore } from '@/stores'
import Loading from '@/components/Loading.vue'

const appStore = useAppStore()
</script>

<style lang="less">
// 页面过渡 - 淡入淡出效果
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.fade-enter-to,
.fade-leave-from {
  opacity: 1;
}
</style>
