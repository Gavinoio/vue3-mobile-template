# Vue3 Mobile Template

一个基于 Vue 3 + TypeScript + Vite + Vant 的移动端 H5 模板项目。

[![Vue](https://img.shields.io/badge/Vue-3.5.27-brightgreen.svg)](https://vuejs.org/)
[![Vite](https://img.shields.io/badge/Vite-7.3.1-646CFF.svg)](https://vitejs.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9.3-blue.svg)](https://www.typescriptlang.org/)
[![Vant](https://img.shields.io/badge/Vant-4.9.22-07c160.svg)](https://vant-ui.github.io/vant/)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

## ✨ 特性

- 🚀 **Vue 3** - 使用 Composition API 和 `<script setup>`
- 🔥 **TypeScript** - 完整的类型支持
- ⚡ **Vite** - 快速的开发构建工具
- 📱 **Vant** - 移动端 UI 组件库
- 🎨 **UnoCSS** - 原子化 CSS 框架
- 📦 **Pinia** - 状态管理
- 🛣️ **Vue Router** - 路由管理
- 📱 **移动端适配** - 响应式设计和触摸优化
- 🛠️ **开发工具** - Prettier, TypeScript
- ✨ **页面动画** - 流畅的页面切换效果

## 🚀 快速开始

### 环境要求

- Node.js >= 20.19.0 或 >= 22.12.0
- pnpm >= 8.0.0

### 安装依赖

```bash
pnpm install
```

### 开发环境

```bash
# 启动开发服务器
pnpm dev

# 类型检查
pnpm type-check

# 代码格式化
pnpm format
```

## 📦 构建

```bash
# 构建生产版本
pnpm build

# 预览生产版本
pnpm preview

# 类型检查
pnpm type-check

# 代码格式化
pnpm format

# 检查代码格式
pnpm format:check
```

## 📁 项目结构

```
src/
├── assets/          # 静态资源
├── components/      # 公共组件
├── constants/       # 常量定义
├── router/          # 路由配置
├── stores/          # 状态管理
├── types/           # 类型定义
├── utils/           # 工具函数
├── views/           # 页面组件
├── App.vue          # 根组件
└── main.ts          # 入口文件
```

## 🎨 UnoCSS 使用

项目已配置 UnoCSS，支持原子化 CSS 类名：

```vue
<template>
  <div class="flex items-center justify-center min-h-screen bg-gray-50">
    <div class="bg-white p-6 rounded-lg shadow-sm">
      <h1 class="text-2xl font-bold text-primary-600 mb-4">标题</h1>
      <p class="text-gray-500">内容</p>
    </div>
  </div>
</template>
```

## 📱 Vant 组件使用

项目已配置 Vant 组件自动导入，无需手动导入即可直接使用：

```vue
<template>
  <van-button type="primary" @click="handleClick">
    按钮
  </van-button>
  
  <van-cell-group inset>
    <van-field v-model="value" label="输入框" />
  </van-cell-group>
</template>

<script setup lang="ts">
// 无需手动导入 Vant 组件，自动导入已配置
const value = ref('')
const handleClick = () => {
  showToast('点击成功！')
}
</script>
```

## 📦 状态管理

项目使用 Pinia 进行状态管理：

```typescript
import { useAppStore } from '@/stores'

const appStore = useAppStore()

// 切换主题
appStore.toggleTheme()

// 设置加载状态
appStore.setLoading(true)
```

## 🌍 环境变量

项目支持多环境配置，已包含以下环境文件：

- `.env` - 所有环境的默认配置
- `.env.development` - 开发环境配置
- `.env.production` - 生产环境配置

### 环境变量说明

```env
# 应用基础配置
VITE_APP_TITLE=Mobile H5 Template
VITE_APP_ENV=development
VITE_APP_VERSION=1.0.0

# API 配置
VITE_API_BASE_URL=/api
VITE_API_TIMEOUT=10000

# 调试配置
VITE_APP_DEBUG=true
VITE_APP_LOG_LEVEL=debug
```

### 使用环境变量

```typescript
// 在代码中使用
const apiUrl = import.meta.env.VITE_API_BASE_URL
const appTitle = import.meta.env.VITE_APP_TITLE
```

## 📱 移动端适配

- 响应式设计
- 触摸优化
- 移动端 meta 标签
- 页面切换动画效果（淡入淡出）
- px 自动转换为 vw（基于 375px 设计稿）
- 支持安全区域适配（刘海屏）

## 🛠️ 开发工具

### 自动导入

项目配置了自动导入功能：

- **Vue API 自动导入**: `ref`, `reactive`, `computed`, `watch` 等
- **Vue Router 自动导入**: `useRouter`, `useRoute` 等  
- **Pinia 自动导入**: `defineStore`, `storeToRefs` 等
- **Vant 组件自动导入**: 所有 Vant 组件无需手动导入

### HTTP 请求

项目封装了 axios，提供了统一的请求处理：

```typescript
import { http } from '@/utils/request'

// GET 请求
const data = await http.get('/api/users')

// POST 请求
const result = await http.post('/api/users', { name: 'John' })
```

### API 接口

项目提供了示例API接口定义：

```typescript
import { getUserList, createUser } from '@/api'

// 获取用户列表
const users = await getUserList({ page: 1, pageSize: 10 })

// 创建用户
const newUser = await createUser({ username: 'john', email: 'john@example.com' })
```

### 工具函数

项目提供了常用的工具函数：

```typescript
import { formatDate, isMobile, randomString } from '@/utils'

// 格式化时间
const date = formatDate(new Date(), 'YYYY-MM-DD')

// 检查移动设备
const isMobileDevice = isMobile()

// 生成随机字符串
const randomStr = randomString(8)
```

## 🚀 部署

构建完成后，将 `dist` 目录部署到 Web 服务器即可。

### 推荐部署方式

1. **静态文件服务器** (Nginx, Apache)
2. **CDN** (阿里云 OSS, 腾讯云 COS)
3. **云平台** (Vercel, Netlify)

### Nginx 配置示例

```nginx
server {
    listen 80;
    server_name your-domain.com;
    root /path/to/dist;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    # 开启 gzip 压缩
    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript;
}
```

## 🎯 核心功能

### 已实现的功能

- ✅ 请求拦截、取消和重试机制
- ✅ 全局 Loading 状态管理
- ✅ 错误边界处理
- ✅ 图片懒加载
- ✅ 路由过渡动画
- ✅ TypeScript 严格模式
- ✅ 代码分割和构建优化
- ✅ 移动端适配方案

### 可扩展的功能

- 🔲 用户认证和权限管理
- 🔲 国际化（i18n）
- 🔲 主题切换（深色模式）
- 🔲 PWA 支持
- 🔲 错误监控（Sentry）
- 🔲 数据埋点

## 📝 许可证

MIT License
