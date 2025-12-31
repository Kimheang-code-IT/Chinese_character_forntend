/**
 * Vue Router configuration with navigation guards.
 * Protects routes that require authentication.
 */
import { createRouter, createWebHistory } from 'vue-router'
import { useAuth } from '../composables/useAuth.js'

const routes = [
  {
    path: '/login',
    name: 'Login',
    component: () => import(/* webpackChunkName: "login" */ '../pages/Login.vue'),
    meta: { requiresAuth: false, isAdmin: false },
  },
  {
    path: '/',
    name: 'Home',
    component: () => import(/* webpackChunkName: "dashboard" */ '../Admin/DashboardView.vue'),
    meta: { requiresAuth: true, isAdmin: true, allowEmployee: true },
  },
  {
    path: '/words',
    name: 'WordList',
    component: () => import(/* webpackChunkName: "wordlist" */ '../pages/WordList.vue'),
    meta: { requiresAuth: true, isAdmin: false },
  },
  {
    path: '/words/:id',
    name: 'WordDetail',
    component: () => import(/* webpackChunkName: "worddetail" */ '../pages/WordDetail.vue'),
    meta: { requiresAuth: true, isAdmin: false },
  },
  {
    path: '/pinyin',
    name: 'Pinyin',
    component: () => import(/* webpackChunkName: "pinyin" */ '../pages/Pinyin.vue'),
    meta: { requiresAuth: true, isAdmin: false },
  },
  {
    path: '/stroke-types',
    name: 'StrokeTypes',
    component: () => import(/* webpackChunkName: "stroketypes" */ '../pages/StrokeTypes.vue'),
    meta: { requiresAuth: true, isAdmin: false },
  },
  {
    path: '/book',
    name: 'Book',
    component: () => import(/* webpackChunkName: "admin" */ '../Admin/BookView.vue'),
    meta: { requiresAuth: true, isAdmin: true, allowEmployee: false },
  },
  // Admin Dashboard Routes
  {
    path: '/dashboard',
    name: 'Dashboard',
    component: () => import(/* webpackChunkName: "dashboard" */ '../Admin/DashboardView.vue'),
    meta: { requiresAuth: true, isAdmin: true, allowEmployee: true },
  },
  {
    path: '/category',
    name: 'Category',
    component: () => import(/* webpackChunkName: "dashboard" */ '../Admin/DashboardView.vue'), // Placeholder
    meta: { requiresAuth: true, isAdmin: true, allowEmployee: false },
  },
  {
    path: '/product',
    name: 'Product',
    component: () => import(/* webpackChunkName: "admin" */ '../Admin/ProductView.vue'),
    meta: { requiresAuth: true, isAdmin: true, allowEmployee: true },
  },
  {
    path: '/pos',
    name: 'POS',
    component: () => import(/* webpackChunkName: "dashboard" */ '../Admin/DashboardView.vue'), // Placeholder
    meta: { requiresAuth: true, isAdmin: true, allowEmployee: false },
  },
  {
    path: '/report',
    name: 'Report',
    component: () => import(/* webpackChunkName: "admin" */ '../Admin/ReportView.vue'),
    meta: { requiresAuth: true, isAdmin: true, allowEmployee: true },
  },
  {
    path: '/tax',
    name: 'Tax',
    component: () => import(/* webpackChunkName: "dashboard" */ '../Admin/DashboardView.vue'), // Placeholder
    meta: { requiresAuth: true, isAdmin: true, allowEmployee: false },
  },
  {
    path: '/order',
    name: 'Order',
    component: () => import(/* webpackChunkName: "dashboard" */ '../Admin/DashboardView.vue'), // Placeholder
    meta: { requiresAuth: true, isAdmin: true, allowEmployee: false },
  },
  {
    path: '/financial',
    name: 'Financial',
    component: () => import(/* webpackChunkName: "admin" */ '../Admin/FinancialView.vue'),
    meta: { requiresAuth: true, isAdmin: true, allowEmployee: false },
  },
  {
    path: '/user',
    name: 'User',
    component: () => import(/* webpackChunkName: "admin" */ '../Admin/UserView.vue'),
    meta: { requiresAuth: true, isAdmin: true, allowEmployee: true },
  },
  {
    path: '/history',
    name: 'History',
    component: () => import(/* webpackChunkName: "dashboard" */ '../Admin/DashboardView.vue'), // Placeholder
    meta: { requiresAuth: true, isAdmin: true, allowEmployee: false },
  },
  {
    path: '/invoice',
    name: 'Invoice',
    component: () => import(/* webpackChunkName: "admin" */ '../Admin/RegisterView.vue'),
    meta: { requiresAuth: true, isAdmin: true, allowEmployee: true },
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

// Navigation guard - protect routes that require authentication and role-based access
router.beforeEach((to, from, next) => {
  const { isAuthenticated, checkAuth, isAdmin, isEmployee } = useAuth()
  
  // Check auth status
  checkAuth()
  
  const requiresAuth = to.matched.some(record => record.meta.requiresAuth)
  const requiresAdmin = to.matched.some(record => record.meta.isAdmin)
  const allowEmployee = to.matched.some(record => record.meta.allowEmployee)
  
  // If route requires authentication but user is not authenticated
  if (requiresAuth && !isAuthenticated.value) {
    next({ name: 'Login', query: { redirect: to.fullPath } })
    return
  }
  
  // If user is on login page and already authenticated, redirect based on role
  if (to.name === 'Login' && isAuthenticated.value) {
    if (isAdmin.value) {
      next({ name: 'Home' }) // Admin goes to dashboard
    } else if (isEmployee.value) {
      next({ name: 'Dashboard' }) // Employee goes to dashboard
    } else {
      next({ name: 'WordList' }) // Regular user goes to website
    }
    return
  }
  
  // If route requires admin but user is not admin
  if (requiresAdmin && isAuthenticated.value && !isAdmin.value) {
    // Check if employee is allowed for this route
    if (isEmployee.value) {
      // Employee can only access routes with allowEmployee: true (only /user and /invoice)
      if (allowEmployee) {
        // Employee can access this route
        next()
        return
      } else {
        // Employee trying to access restricted admin route - redirect to dashboard
        next({ name: 'Dashboard' })
        return
      }
    }
    // Regular user trying to access admin route - redirect to website
    next({ name: 'WordList' })
    return
  }
  
  // Admins can access both admin and website pages
  // Employees can access allowed admin pages (only /user and /invoice) and all website pages
  // Regular users can only access website pages (already protected above)
  // So if we reach here, user has proper access
  next()
})

export default router

