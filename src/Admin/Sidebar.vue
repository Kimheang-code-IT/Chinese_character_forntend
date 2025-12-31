<template>
  <!-- Backdrop overlay for mobile -->
  <div 
    v-if="!isCollapsed"
    @click="closeSidebarOnMobile"
    :class="[
      'fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity duration-300 md:hidden',
      !isCollapsed ? 'opacity-100' : 'opacity-0 pointer-events-none'
    ]"
  ></div>
  
  <aside :class="[
    'admin-font fixed left-0 top-0 h-screen bg-white dark:bg-gray-800 flex flex-col z-50 transition-all duration-300 shadow-sm border-r border-gray-200 dark:border-gray-700',
    // Mobile: hidden when collapsed (-translate-x-full), visible when open (translate-x-0)
    // Desktop: always visible, narrow when collapsed (w-16), wide when open (w-64)
    isCollapsed 
      ? 'w-64 -translate-x-full md:translate-x-0 md:w-16' 
      : 'w-64 translate-x-0 md:translate-x-0 md:w-64'
  ]">
    <!-- Logo/Title -->
    <div class="p-2 sm:p-3 border-b border-gray-200 dark:border-gray-700 flex items-center justify-center">
      <div v-if="!isCollapsed" class="flex items-center gap-1 sm:gap-2">
        <div class="w-8 h-8 sm:w-10 sm:h-10 bg-blue-600 rounded-sm flex items-center justify-center flex-shrink-0">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6 text-white" fill="none" viewBox="0 0 24 24"
            stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
          </svg>
        </div>
        <h1 class="text-base sm:text-lg md:text-xl font-bold text-gray-900 dark:text-white">{{ t('adminPanel') }}</h1>
      </div>
      <div v-else class="w-8 h-8 sm:w-10 sm:h-10 bg-blue-600 rounded-sm flex items-center justify-center">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6 text-white" fill="none" viewBox="0 0 24 24"
          stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
            d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      </div>
    </div>

    <!-- Menu Items -->
    <nav class="flex-1 p-2 sm:p-3 md:p-4 overflow-y-auto">
      <ul class="space-y-1 sm:space-y-2">
        <li v-for="item in menuItems" :key="item.path || item.url" :class="[isCollapsed ? 'flex justify-center' : '']">
          <!-- External Link (Website) -->
          <a v-if="item.external" :href="item.url" target="_blank" rel="noopener noreferrer" :class="[
            'flex items-center rounded-sm transition-colors relative group',
            isCollapsed ? 'justify-center px-4 sm:px-6 py-2 sm:py-3 w-full' : 'px-2 sm:px-3 md:px-4 py-2 sm:py-2.5 md:py-3',
            'hover:bg-gray-100 dark:hover:bg-gray-700',
            'hover:text-blue-600 dark:hover:text-blue-400',
            'text-gray-700 dark:text-gray-300'
          ]" :title="isCollapsed ? item.label : ''">
            <span class="flex-shrink-0 flex items-center justify-center transition-colors" :class="{
              'mr-2 sm:mr-3': !isCollapsed,
              'w-4 h-4 sm:w-5 sm:h-5 group-hover:text-blue-600 dark:group-hover:text-blue-400': true
            }" v-html="item.icon"></span>
            <span v-if="!isCollapsed"
              class="transition-colors text-xs sm:text-sm md:text-base font-medium group-hover:text-blue-600 dark:group-hover:text-blue-400">{{
                item.label }}</span>
          </a>
          <!-- Internal Router Link -->
          <router-link v-else :to="item.path" :class="[
            'flex items-center rounded-sm transition-colors relative group',
            isCollapsed ? 'justify-center px-4 sm:px-6 py-2 sm:py-3 w-full' : 'px-2 sm:px-3 md:px-4 py-2 sm:py-2.5 md:py-3',
            'hover:bg-gray-100 dark:hover:bg-gray-700',
            'hover:text-blue-600 dark:hover:text-blue-400',
            isActiveRoute(item.path)
              ? 'bg-blue-100 dark:bg-blue-900 font-semibold text-blue-600 dark:text-blue-300'
              : 'text-gray-700 dark:text-gray-300'
          ]" :title="isCollapsed ? item.label : ''">
            <!-- Left border line for active page -->
            <span v-if="isActiveRoute(item.path)"
              class="absolute left-0 top-0 bottom-0 w-0.5 sm:w-1 bg-blue-600 dark:bg-blue-400 rounded-r-sm"></span>
            <span class="flex-shrink-0 flex items-center justify-center transition-colors" :class="{
              'mr-2 sm:mr-3': !isCollapsed,
              'w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 text-blue-600 dark:text-blue-400': isActiveRoute(item.path),
              'w-4 h-4 sm:w-5 sm:h-5 group-hover:text-blue-600 dark:group-hover:text-blue-400': !isActiveRoute(item.path)
            }" v-html="item.icon"></span>
            <span v-if="!isCollapsed" class="transition-colors" :class="{
              'text-sm sm:text-base md:text-lg font-bold': isActiveRoute(item.path),
              'text-xs sm:text-sm md:text-base font-medium group-hover:text-blue-600 dark:group-hover:text-blue-400': !isActiveRoute(item.path)
            }">{{ item.label }}</span>
          </router-link>
        </li>
      </ul>
    </nav>
  </aside>
</template>

<script setup>
import { computed, onMounted, onUnmounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from '../composables/useI18n'
import { useUIStore } from '../stores/ui'
import { useAuth } from '../composables/useAuth'

// Use Pinia UI store
const uiStore = useUIStore()
const route = useRoute()
const { isAdmin, isEmployee } = useAuth()
const isCollapsed = computed(() => uiStore.isSidebarCollapsed)
const { t } = useI18n()

// Close sidebar on mobile when clicking backdrop
const closeSidebarOnMobile = () => {
  if (window.innerWidth < 768 && !isCollapsed.value) {
    uiStore.toggleSidebar()
  }
}

// Auto-close sidebar on mobile when route changes
watch(() => route.path, () => {
  if (window.innerWidth < 768 && !isCollapsed.value) {
    uiStore.toggleSidebar()
  }
})

// Handle window resize - manage sidebar state on mobile
const handleResize = () => {
  // On mobile, ensure sidebar starts collapsed
  if (window.innerWidth < 768) {
    // Only auto-collapse if sidebar is open (don't force on initial load)
    // This prevents flickering on resize
  } else {
    // On desktop, sidebar behavior is normal (can be collapsed or expanded)
  }
}

// Check if route is active (special handling for website link)
const isActiveRoute = (path) => {
  if (path === '/words') {
    // Website link is active on all website pages
    const websiteRoutes = ['/words', '/pinyin', '/stroke-types']
    return websiteRoutes.some(r => route.path.startsWith(r)) || route.path.startsWith('/words/')
  }
  // Dashboard can be accessed via both '/' and '/dashboard'
  if (path === '/') {
    return route.path === '/' || route.path === '/dashboard'
  }
  return route.path === path || route.path.startsWith(path + '/')
}

// Initialize sidebar state on mount
onMounted(() => {
  // On mobile, start with sidebar collapsed
  if (window.innerWidth < 768) {
    if (!isCollapsed.value) {
      uiStore.toggleSidebar()
    }
  }
  
  // Listen for window resize
  window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
  window.removeEventListener('resize', handleResize)
})

// Menu items configuration with SVG icons
const menuItems = computed(() => {
  const allMenuItems = [
    // Admin-only routes
    {
      path: '/',
      label: t('dashboard'),
      icon: '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>',
      adminOnly: true,
      employeeAllowed: true
    },
    {
      path: '/product',
      label: t('product') || 'Product',
      icon: '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /></svg>',
      adminOnly: true,
      employeeAllowed: true
    },
    {
      path: '/book',
      label: t('book'),
      icon: '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>',
      adminOnly: true,
      employeeAllowed: true
    },
    {
      path: '/user',
      label: t('user'),
      icon: '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>',
      adminOnly: true,
      employeeAllowed: true
    },
    {
      path: '/invoice',
      label: t('register'),
      icon: '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" /></svg>',
      adminOnly: true,
      employeeAllowed: true
    },
    {
      path: '/financial',
      label: t('financial'),
      icon: '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>',
      adminOnly: true,
      employeeAllowed: true
    },
    {
      path: '/report',
      label: t('report') || 'Report',
      icon: '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>',
      adminOnly: true,
      employeeAllowed: true
    }
  ]

  // Filter menu items based on user role
  return allMenuItems.filter(item => {
    if (item.adminOnly) {
      if (isAdmin.value) {
        // Admin sees all menu items
        return true
      } else if (isEmployee.value) {
        // Employee can see dashboard (/ or /dashboard), product, user, register (invoice), and report menu items
        return item.path === '/' || item.path === '/dashboard' || item.path === '/product' || item.path === '/user' || item.path === '/invoice' || item.path === '/report'
      }
      return false
    }
    return false
  })
})
</script>
