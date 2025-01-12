import { createRouter, createWebHistory } from 'vue-router'
import { authService } from '@/services/AuthService'
import Dashboard from '@/views/Dashboard.vue'
import AuthLayout from '@/layouts/AuthLayout.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      component: Dashboard,
      meta: { requiresAuth: true },
      children: [
        {
          path: '',
          name: 'dashboard',
          component: () => import('@/views/Dashboard.vue')
        }
        // ... other routes ...
      ]
    },
    {
      path: '/auth',
      component: AuthLayout,
      children: [
        {
          path: 'login',
          name: 'login',
          component: () => import('@/views/auth/LoginPage.vue'),
          meta: { requiresAuth: false }
        },
        {
          path: 'reset-password',
          name: 'reset-password',
          component: () => import('@/views/auth/ResetPasswordPage.vue'),
          meta: { requiresAuth: false }
        }
      ]
    },
    {
      path: '/about',
      component: Dashboard,
      children: [
        {
          path: '',
          name: 'about',
          component: () => import('@/views/AboutView.vue'),
          meta: { requiresAuth: false }
        }
      ]
    }
    // ... other routes ...
  ]
})

// router.beforeEach((to, from, next) => {
//   const requiresAuth = to.matched.some((record) => record.meta.requiresAuth !== false)
//   const isAuthenticated = authService.isAuthenticated()

//   if (requiresAuth && !isAuthenticated) {
//     next({ name: 'login', query: { redirect: to.fullPath } })
//   } else if (to.name === 'login' && isAuthenticated) {
//     next({ name: 'dashboard' })
//   } else {
//     next()
//   }
// })

export default router
