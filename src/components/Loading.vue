<template>
  <div v-if="visible" class="loading-overlay">
    <van-loading :type="type" :size="size" :color="color">
      <template v-if="text">{{ text }}</template>
    </van-loading>
  </div>
</template>

<script setup lang="ts">
interface Props {
  visible?: boolean
  type?: 'circular' | 'spinner'
  size?: string | number
  color?: string
  text?: string
}

const props = withDefaults(defineProps<Props>(), {
  visible: true,
  type: 'circular',
  size: '30px',
  color: '#1989fa',
  text: ''
})
</script>

<style scoped>
.loading-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: rgba(255, 255, 255, 0.9);
  z-index: 9999;
}
</style>
