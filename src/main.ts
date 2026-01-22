import './assets/main.css'
import 'uno.css'
import 'vant/lib/index.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { Lazyload } from 'vant'

import App from './App.vue'
import router from './router'

const app = createApp(App)

app.use(createPinia())
app.use(router)

// 配置 Vant 图片懒加载
app.use(Lazyload, {
  lazyComponent: true,
  loading: '', // 可以设置加载中的占位图
  error: '' // 可以设置加载失败的占位图
})

app.mount('#app')
