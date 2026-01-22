<template>
  <div class="about">
    <div class="header">
      <div class="icon">ℹ️</div>
      <h1>关于</h1>
    </div>

    <div class="content">
      <van-cell-group inset>
        <van-cell title="项目名称" :value="APP_CONFIG.TITLE" />
        <van-cell title="版本号" :value="APP_CONFIG.VERSION" />
        <van-cell title="运行环境" :value="APP_CONFIG.ENV" />
        <van-cell title="构建时间" :value="buildTime" />
      </van-cell-group>

      <div class="description">
        <h3>项目简介</h3>
        <p>
          这是一个基于 Vue 3 + TypeScript + Vite 的现代化移动端 H5 开发模板。
          集成了常用的开发工具和最佳实践，帮助你快速启动移动端项目开发。
        </p>
      </div>

      <div class="tech-stack">
        <h3>核心技术</h3>
        <div class="tech-tags">
          <span class="tag">Vue 3</span>
          <span class="tag">TypeScript</span>
          <span class="tag">Vite</span>
          <span class="tag">Vant</span>
          <span class="tag">Pinia</span>
          <span class="tag">Vue Router</span>
          <span class="tag">UnoCSS</span>
          <span class="tag">Axios</span>
        </div>
      </div>
    </div>

    <div class="actions">
      <van-button type="primary" size="large" block @click="goBack">
        返回首页
      </van-button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import { APP_CONFIG } from '@/constants'
import { formatDate } from '@/utils'

const router = useRouter()
const buildTime = formatDate(new Date())

const goBack = () => {
  router.push('/')
}
</script>

<style scoped lang="less">
.about {
  min-height: 100vh;
  background-color: #f7f8fa;
  padding-bottom: 40px;
}

.header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  text-align: center;
  padding: 60px 20px 40px;

  .icon {
    font-size: 64px;
    margin-bottom: 16px;
  }

  h1 {
    font-size: 32px;
    font-weight: bold;
  }
}

.content {
  padding: 20px;
}

.description {
  background: white;
  border-radius: 12px;
  padding: 20px;
  margin-top: 20px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);

  h3 {
    font-size: 18px;
    font-weight: bold;
    color: #323233;
    margin-bottom: 12px;
  }

  p {
    font-size: 15px;
    color: #646566;
    line-height: 1.8;
  }
}

.tech-stack {
  background: white;
  border-radius: 12px;
  padding: 20px;
  margin-top: 20px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);

  h3 {
    font-size: 18px;
    font-weight: bold;
    color: #323233;
    margin-bottom: 16px;
  }

  .tech-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
  }

  .tag {
    display: inline-block;
    padding: 6px 16px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    border-radius: 16px;
    font-size: 14px;
    font-weight: 500;
  }
}

.actions {
  padding: 20px;
  margin-top: 20px;
}
</style>
