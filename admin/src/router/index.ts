import { createRouter, createWebHistory, RouteRecordRaw } from 'vue-router'
import { useUserStore } from '@/stores/user'

const routes: RouteRecordRaw[] = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/Login.vue'),
    meta: { title: '登录' }
  },
  {
    path: '/',
    component: () => import('@/views/Layout.vue'),
    redirect: '/dashboard',
    children: [
      {
        path: 'dashboard',
        name: 'Dashboard',
        component: () => import('@/views/Dashboard.vue'),
        meta: { title: '仪表盘' }
      },
      {
        path: 'cars',
        name: 'CarsList',
        component: () => import('@/views/cars/CarsList.vue'),
        meta: { title: '车辆管理' }
      }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach(async (to, _from, next) => {
  const userStore = useUserStore()
  const token = localStorage.getItem('token')
  
  if (to.path === '/login') {
    if (token) {
      next('/')
    } else {
      next()
    }
  } else {
    if (!token) {
      next('/login')
    } else {
      if (!userStore.userInfo) {
        try {
          await userStore.getUserInfo()
          next()
        } catch {
          localStorage.removeItem('token')
          next('/login')
        }
      } else {
        next()
      }
    }
  }
})

router.afterEach((to) => {
  document.title = to.meta.title ? `${to.meta.title} - Speed Car 后台` : 'Speed Car 后台管理系统'
})

export default router
