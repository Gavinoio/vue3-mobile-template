import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('../views/HomeView.vue'),
      meta: {
        title: '首页'
      }
    },
    {
      path: '/about',
      name: 'about',
      component: () => import('../views/AboutView.vue'),
      meta: {
        title: '关于'
      }
    }
  ]
})

// 路由守卫
router.beforeEach((to, _from, next) => {
  // 取消所有待处理的请求
  import('@/utils/request').then(({ cancelAllRequests }) => {
    cancelAllRequests()
  })

  // 设置页面标题
  if (to.meta?.title) {
    document.title = `${to.meta.title} - Vue3 Mobile Template`
  }
  next()
})

export default router
