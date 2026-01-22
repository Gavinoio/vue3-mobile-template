<template>
  <div class="empty-container">
    <van-empty
      :image="image"
      :image-size="imageSize"
      :description="description"
    >
      <template v-if="$slots.default">
        <slot />
      </template>
      <van-button
        v-else-if="buttonText"
        round
        type="primary"
        class="empty-button"
        @click="handleClick"
      >
        {{ buttonText }}
      </van-button>
    </van-empty>
  </div>
</template>

<script setup lang="ts">
interface Props {
  image?: string
  imageSize?: string | number
  description?: string
  buttonText?: string
}

const props = withDefaults(defineProps<Props>(), {
  image: 'default',
  imageSize: 160,
  description: '暂无数据',
  buttonText: ''
})

const emit = defineEmits<{
  click: []
}>()

const handleClick = () => {
  emit('click')
}
</script>

<style scoped>
.empty-container {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 300px;
  padding: 20px;
}

.empty-button {
  margin-top: 16px;
}
</style>
