import { createRouter, createWebHistory } from 'vue-router'
import { authService } from '@/services/AuthService'
import Dashboard from '@/views/Dashboard.vue'
import AppLayout from '@/layouts/app/AppLayout.vue'
import AuthLayout from '@/layouts/AuthLayout.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    // App Pages
    {
      path: '/',
      component: AppLayout,
      meta: { requiresAuth: true },
      children: [
        {
          path: '',
          name: 'index',
          component: () => import('@/views/Dashboard.vue')
        },
        {
          path: 'dashboard',
          name: 'dashboard',
          component: () => import('@/views/Dashboard.vue')
        }
      ]
    },
    {
      path: '/website',
      component: AppLayout,
      meta: { requiresAuth: true },
      children: [
        {
          path: 'pages',
          name: 'website-page-list',
          component: () => import('@/views/WebsitePageList.vue')
        },
        {
          path: 'menus',
          name: 'website-menu-list',
          component: () => import('@/views/WebsiteMenuList.vue')
        }
      ]
    },
    {
      path: '/users',
      component: AppLayout,
      meta: { requiresAuth: true },
      children: [
        {
          path: '',
          name: 'user-list',
          component: () => import('@/views/UserList.vue')
        }
      ]
    },
    {
      path: '/settings',
      component: AppLayout,
      meta: { requiresAuth: true },
      children: [
        {
          path: '',
          name: 'settings-page',
          component: () => import('@/views/SettingsPage.vue')
        }
      ]
    },
    // Auth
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

router.beforeEach((to, from, next) => {
  const requiresAuth = to.meta.requiresAuth // === true // to.matched.some((record) => record.meta.requiresAuth !== false)
  console.log('....requiresAuth=', requiresAuth)
  if (requiresAuth !== undefined) {
    const isAuthenticated = authService.isAuthenticated()
    console.log('....isAuthenticated=', isAuthenticated)
    if (requiresAuth && !isAuthenticated) {
      next({ name: 'login', query: { redirect: to.fullPath } })
    } else if (to.name === 'login' && isAuthenticated) {
      next({ name: 'dashboard' })
    } else {
      next()
    }
  } else {
    next()
  }
  console.log('....', to, from, requiresAuth)

  // if (requiresAuth && !isAuthenticated) {
  //   next({ name: 'login', query: { redirect: to.fullPath } })
  // } else if (to.name === 'login' && isAuthenticated) {
  //   next({ name: 'dashboard' })
  // } else {
  //   next()
  // }
  // next()
})

export default router
