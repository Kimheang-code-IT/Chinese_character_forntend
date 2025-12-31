<template>
  <router-view v-slot="{ Component }">
    <AdminLayout v-if="shouldShowAdminLayout">
      <component :is="Component" />
    </AdminLayout>
    <Layout v-else-if="shouldShowWebsiteLayout">
      <component :is="Component" />
    </Layout>
    <component v-else :is="Component" />
  </router-view>
</template>

<script setup>
import { computed, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useAuth } from './composables/useAuth'
import AdminLayout from './components/AdminLayout.vue'
import Layout from './components/Layout.vue'

const route = useRoute()
const auth = useAuth()
const { isAdmin, isEmployee, isAuthenticated, checkAuth, refreshUser, user } = auth

// Ensure auth is checked on mount and refresh user data
onMounted(async () => {
  checkAuth()
  // Refresh user data to ensure we have latest role info
  if (isAuthenticated.value) {
    await refreshUser()
  }
})

// Show AdminLayout if:
// 1. Route requires admin AND user is admin, OR
// 2. Route requires admin AND user is employee AND route is /user or /invoice
const shouldShowAdminLayout = computed(() => {
  if (route.name === 'Login') return false
  if (!isAuthenticated.value) return false
  // If route requires admin, show admin layout
  const routeRequiresAdmin = route.meta?.isAdmin === true
  if (routeRequiresAdmin) {
    const userIsAdmin = isAdmin.value
    const userIsEmployee = auth.isEmployee.value
    
    // Admin can see all admin routes
    if (userIsAdmin) {
      return true
    }
    
    // Employee can see /dashboard, /product, /user, /invoice (register), and /report admin routes
    if (userIsEmployee) {
      return route.path === '/' || route.path === '/dashboard' || route.path === '/product' || route.path === '/user' || route.path === '/invoice' || route.path === '/report'
    }
    
    return false
  }
  return false
})

// Show Website Layout if:
// 1. Route doesn't require admin (website routes) AND user is authenticated
const shouldShowWebsiteLayout = computed(() => {
  if (route.name === 'Login') return false
  if (!isAuthenticated.value) return false
  // Show website layout for non-admin routes
  return !route.meta?.isAdmin
})

// Watch route changes to ensure layout updates
watch(() => route.path, async () => {
  if (isAuthenticated.value) {
    await refreshUser()
  }
})
</script>

