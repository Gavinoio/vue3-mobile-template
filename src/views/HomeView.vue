<template>
  <div class="home">
    <!-- 头部介绍 -->
    <div class="hero">
      <div class="hero-icon">🚀</div>
      <h1>Mobile H5 Template</h1>
      <p class="subtitle">基于 Vue 3 的现代化移动端开发模板</p>
      <div class="version">v{{ APP_CONFIG.VERSION }}</div>
    </div>

    <!-- 核心特性 -->
    <div class="section">
      <h2 class="section-title">✨ 核心特性</h2>
      <div class="feature-grid">
        <div class="feature-card">
          <div class="feature-icon">⚡</div>
          <h3>极速开发</h3>
          <p>Vite 构建，HMR 热更新，开发体验极佳</p>
        </div>
        <div class="feature-card">
          <div class="feature-icon">📱</div>
          <h3>移动优先</h3>
          <p>Vant UI 组件库，完美适配移动端</p>
        </div>
        <div class="feature-card">
          <div class="feature-icon">🎨</div>
          <h3>原子化 CSS</h3>
          <p>UnoCSS 支持，快速构建样式</p>
        </div>
        <div class="feature-card">
          <div class="feature-icon">🔒</div>
          <h3>类型安全</h3>
          <p>TypeScript 严格模式，代码更可靠</p>
        </div>
      </div>
    </div>

    <!-- 技术栈 -->
    <div class="section">
      <h2 class="section-title">🛠️ 技术栈</h2>
      <van-cell-group inset>
        <van-cell title="核心框架" value="Vue 3.5 + TypeScript" />
        <van-cell title="构建工具" value="Vite 7.0" />
        <van-cell title="UI 组件" value="Vant 4.9" />
        <van-cell title="状态管理" value="Pinia 3.0" />
        <van-cell title="路由管理" value="Vue Router 4.5" />
        <van-cell title="CSS 框架" value="UnoCSS" />
        <van-cell title="HTTP 请求" value="Axios" />
      </van-cell-group>
    </div>

    <!-- 功能亮点 -->
    <div class="section">
      <h2 class="section-title">🎯 功能亮点</h2>
      <div class="highlight-list">
        <div class="highlight-item">
          <van-icon name="checked" color="#07c160" />
          <span>自动导入 Vue API 和组件</span>
        </div>
        <div class="highlight-item">
          <van-icon name="checked" color="#07c160" />
          <span>请求拦截、取消和重试机制</span>
        </div>
        <div class="highlight-item">
          <van-icon name="checked" color="#07c160" />
          <span>全局 Loading 和错误处理</span>
        </div>
        <div class="highlight-item">
          <van-icon name="checked" color="#07c160" />
          <span>图片懒加载优化</span>
        </div>
        <div class="highlight-item">
          <van-icon name="checked" color="#07c160" />
          <span>代码分割和构建优化</span>
        </div>
        <div class="highlight-item">
          <van-icon name="checked" color="#07c160" />
          <span>移动端适配和响应式设计</span>
        </div>
      </div>
    </div>

    <!-- 快速开始 -->
    <div class="section">
      <h2 class="section-title">🚀 快速开始</h2>
      <div class="code-block">
        <pre># 安装依赖
pnpm install

# 启动开发服务器
pnpm dev

# 构建生产版本
pnpm build</pre>
      </div>
    </div>

    <!-- 操作按钮 -->
    <div class="actions">
      <van-button type="primary" size="large" block @click="goToAbout">
        了解更多
      </van-button>
      <van-button size="large" block @click="testLoading">
        测试 Loading
      </van-button>
    </div>

    <!-- 页脚 -->
    <div class="footer">
      <p>Made with ❤️ by Vue 3 + Vite</p>
      <p class="footer-info">当前环境: {{ APP_CONFIG.ENV }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useAppStore } from '@/stores'
import { APP_CONFIG } from '@/constants'

const router = useRouter()
const appStore = useAppStore()

const goToAbout = () => {
  router.push('/about')
}

const testLoading = () => {
  appStore.showLoading()
  setTimeout(() => {
    appStore.hideLoading()
  }, 2000)
}
</script>

<style scoped lang="less">
.home {
  min-height: 100vh;
  background-color: #f7f8fa;
  padding-bottom: 40px;
}

// 头部
.hero {
  text-align: center;
  padding: 60px 20px 40px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: -50%;
    right: -50%;
    width: 200%;
    height: 200%;
    background: radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%);
    animation: rotate 20s linear infinite;
  }

  .hero-icon {
    font-size: 64px;
    margin-bottom: 20px;
    animation: bounce 2s ease-in-out infinite;
  }

  h1 {
    font-size: 32px;
    font-weight: bold;
    margin-bottom: 12px;
    position: relative;
    z-index: 1;
  }

  .subtitle {
    font-size: 16px;
    opacity: 0.9;
    margin-bottom: 16px;
    position: relative;
    z-index: 1;
  }

  .version {
    display: inline-block;
    padding: 4px 12px;
    background: rgba(255, 255, 255, 0.2);
    border-radius: 12px;
    font-size: 14px;
    position: relative;
    z-index: 1;
  }
}

@keyframes rotate {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

@keyframes bounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
}

// 区块
.section {
  padding: 30px 20px;

  .section-title {
    font-size: 20px;
    font-weight: bold;
    color: #323233;
    margin-bottom: 20px;
  }
}

// 特性卡片
.feature-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}

.feature-card {
  background: white;
  padding: 24px 16px;
  border-radius: 12px;
  text-align: center;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
  transition: transform 0.3s ease, box-shadow 0.3s ease;

  &:active {
    transform: scale(0.98);
  }

  .feature-icon {
    font-size: 36px;
    margin-bottom: 12px;
  }

  h3 {
    font-size: 16px;
    font-weight: bold;
    color: #323233;
    margin-bottom: 8px;
  }

  p {
    font-size: 13px;
    color: #969799;
    line-height: 1.5;
  }
}

// 亮点列表
.highlight-list {
  background: white;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
}

.highlight-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 0;
  border-bottom: 1px solid #f7f8fa;

  &:last-child {
    border-bottom: none;
  }

  span {
    font-size: 15px;
    color: #323233;
  }
}

// 代码块
.code-block {
  background: #282c34;
  border-radius: 12px;
  padding: 20px;
  overflow-x: auto;

  pre {
    color: #abb2bf;
    font-size: 14px;
    line-height: 1.6;
    margin: 0;
    font-family: 'Fira Code', 'Courier New', monospace;
  }
}

// 操作按钮
.actions {
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

// 页脚
.footer {
  text-align: center;
  padding: 20px;
  color: #969799;

  p {
    font-size: 14px;
    margin: 8px 0;
  }

  .footer-info {
    font-size: 12px;
    opacity: 0.7;
  }
}
</style>
