<template>
  <nav
    class="admin-font sticky top-0 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-2 sm:px-4 md:px-6 py-1.5 sm:py-2 z-40 transition-colors duration-300">
    <div class="flex items-center justify-between gap-1 sm:gap-2">
      <!-- Left: Sidebar Toggle + Search Bar -->
      <div class="flex items-center gap-1 sm:gap-2 flex-1 max-w-md">
        <!-- Sidebar Toggle Icon Button -->
        <button @click="toggleSidebar"
          class="p-1.5 sm:p-2 rounded-sm hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors flex-shrink-0 touch-target"
          :title="t('toggleSidebar')">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 sm:h-5 sm:w-5 text-gray-600 dark:text-gray-300"
            fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

        <!-- Search Bar -->
        <div class="flex-1 relative min-w-0" ref="searchContainer">
          <div class="relative">
            <div class="absolute inset-y-0 left-0 pl-2 sm:pl-3 flex items-center pointer-events-none">
              <svg class="h-4 w-4 sm:h-5 sm:w-5 text-gray-400 dark:text-gray-500" fill="none" stroke="currentColor"
                viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input v-model="searchQuery" @input="handleSearch" @focus="showSearchResults = true" type="text"
              :placeholder="t('searchEverything')"
              class="w-full pl-8 sm:pl-10 pr-2 sm:pr-4 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-300 dark:border-gray-600 rounded-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 placeholder:text-[10px] sm:placeholder:text-xs" />
          </div>

          <!-- Search Results Dropdown -->
          <div v-if="showSearchResults && searchQuery && searchResults.length > 0"
            class="absolute top-full left-0 right-0 mt-1 sm:mt-2 bg-white dark:bg-gray-800 rounded-sm shadow-lg border border-gray-200 dark:border-gray-700 max-h-64 sm:max-h-96 overflow-y-auto z-50">
            <div class="p-1 sm:p-2">
              <div v-for="result in searchResults" :key="`${result.type}-${result.id}`"
                @click="navigateToResult(result)"
                class="p-2 sm:p-3 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-sm cursor-pointer transition-colors touch-target">
                <div class="flex items-start gap-2 sm:gap-3">
                  <div class="w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center flex-shrink-0"
                    :class="getResultIconClass(result.type)">
                    <span v-html="getResultIcon(result.type)"></span>
                  </div>
                  <div class="flex-1 min-w-0">
                    <div class="flex items-center gap-1 sm:gap-2 flex-wrap">
                      <p class="text-xs sm:text-sm font-medium text-gray-900 dark:text-white">{{ result.title }}</p>
                      <span class="px-1.5 sm:px-2 py-0.5 text-xs font-medium rounded-full"
                        :class="getResultTypeClass(result.type)">
                        {{ result.type }}
                      </span>
                    </div>
                    <p class="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-0.5 sm:mt-1 truncate">{{
                      result.subtitle }}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- No Results Message -->
          <div v-if="showSearchResults && searchQuery && searchResults.length === 0"
            class="absolute top-full left-0 right-0 mt-1 sm:mt-2 bg-white dark:bg-gray-800 rounded-sm shadow-lg border border-gray-200 dark:border-gray-700 p-3 sm:p-4 z-50">
            <p class="text-xs sm:text-sm text-gray-500 dark:text-gray-400 text-center">{{ t('noResults') }}</p>
          </div>
        </div>
      </div>

      <!-- Right: Dark Mode, Language, Fullscreen, Profile, Logout -->
      <div class="flex items-center gap-0.5 sm:gap-1 md:gap-2 lg:gap-4 ml-1 sm:ml-2">
        <!-- Dark Mode Toggle -->
        <button @click="toggleDarkMode"
          class="p-1.5 sm:p-2 rounded-sm hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors touch-target"
          :title="isDarkMode ? t('switchToLightMode') : t('switchToDarkMode')">
          <svg v-if="!isDarkMode" xmlns="http://www.w3.org/2000/svg"
            class="h-4 w-4 sm:h-5 sm:w-5 text-gray-600 dark:text-gray-300" fill="none" viewBox="0 0 24 24"
            stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
          </svg>
          <svg v-else xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 sm:h-5 sm:w-5 text-gray-600 dark:text-gray-300"
            fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
          </svg>
        </button>

        <!-- Language Dropdown -->
        <div class="relative">
          <button @click="toggleLanguageDropdown"
            class="flex items-center gap-1 sm:gap-2 px-1.5 sm:px-2 md:px-3 py-1.5 sm:py-2 rounded-sm hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors touch-target"
            :title="t('changeLanguage')">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 sm:h-5 sm:w-5 text-gray-600 dark:text-gray-300"
              fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
            </svg>
            <span
              class="text-[10px] sm:text-xs md:text-sm font-medium text-gray-700 dark:text-gray-300 hidden sm:inline">{{
                currentLanguage === 'en' ? t('english') :
                  t('khmer') }}</span>
            <svg xmlns="http://www.w3.org/2000/svg"
              class="h-3 w-3 sm:h-4 sm:w-4 text-gray-600 dark:text-gray-300 transition-transform"
              :class="{ 'rotate-180': showLanguageDropdown }" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          <!-- Language Dropdown Menu -->
          <div v-if="showLanguageDropdown"
            class="absolute right-0 mt-2 w-28 sm:w-32 bg-white dark:bg-gray-800 rounded-sm shadow-lg border border-gray-200 dark:border-gray-700 py-1 sm:py-2 z-50">
            <button @click="selectLanguage('en')"
              class="w-full text-left px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors flex items-center gap-2 touch-target"
              :class="{ 'bg-blue-50 dark:bg-blue-900 text-blue-600 dark:text-blue-300': currentLanguage === 'en' }">

              <span>English</span>
              <svg v-if="currentLanguage === 'en'" xmlns="http://www.w3.org/2000/svg"
                class="h-3 w-3 sm:h-4 sm:w-4 ml-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
              </svg>
            </button>
            <button @click="selectLanguage('km')"
              class="w-full text-left px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors flex items-center gap-2 touch-target"
              :class="{ 'bg-blue-50 dark:bg-blue-900 text-blue-600 dark:text-blue-300': currentLanguage === 'km' }">

              <span>ខ្មែរ</span>
              <svg v-if="currentLanguage === 'km'" xmlns="http://www.w3.org/2000/svg"
                class="h-3 w-3 sm:h-4 sm:w-4 ml-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
              </svg>
            </button>
          </div>
        </div>

        <!-- Fullscreen Icon Button -->
        <button @click="toggleFullScreen"
          class="p-1.5 sm:p-2 rounded-sm hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors touch-target"
          :title="t('toggleFullscreen')">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 sm:h-5 sm:w-5 text-gray-600 dark:text-gray-300"
            fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
          </svg>
        </button>

        <!-- Website Icon Button -->
        <button @click="navigateToWebsite"
          class="p-1.5 sm:p-2 rounded-sm hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors touch-target"
          :title="t('goToWebsite')">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 sm:h-5 sm:w-5 text-gray-600 dark:text-gray-300"
            fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
          </svg>
        </button>

        <!-- Profile Section with Dropdown -->
        <div class="relative">
          <button @click="toggleProfileDropdown"
            class="flex items-center gap-1 sm:gap-2 md:gap-3 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-sm px-1 sm:px-2 py-1 transition-colors touch-target">
            <div
              class="w-7 h-7 sm:w-8 sm:h-8 md:w-9 md:h-9 lg:w-10 lg:h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-semibold text-[10px] sm:text-xs md:text-sm">
              {{ getUserInitials }}
            </div>
            <span
              class="text-[10px] sm:text-xs md:text-sm lg:text-base text-gray-700 dark:text-gray-300 font-medium hidden sm:inline">{{
                userName }}</span>
            <svg xmlns="http://www.w3.org/2000/svg"
              class="h-3 w-3 sm:h-4 sm:w-4 text-gray-600 dark:text-gray-300 transition-transform hidden sm:block"
              :class="{ 'rotate-180': showProfileDropdown }" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          <!-- Dropdown Menu -->
          <div v-if="showProfileDropdown"
            class="absolute right-0 mt-2 w-40 sm:w-48 bg-white dark:bg-gray-800 rounded-sm shadow-lg border border-gray-200 dark:border-gray-700 py-1 sm:py-2 z-50">
            <div class="px-3 sm:px-4 py-1.5 sm:py-2 border-b border-gray-200 dark:border-gray-700">
              <p class="text-xs sm:text-sm font-semibold text-gray-900 dark:text-white">{{ userName }}</p>
              <p class="text-xs text-gray-500 dark:text-gray-400">{{ userPhone }}</p>
            </div>
            <button @click="showLogoutDialog = true"
              class="w-full text-left px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors flex items-center gap-2 touch-target">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3 sm:h-4 sm:w-4 text-red-600 dark:text-red-400"
                fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
              {{ t('logout') }}
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Logout Confirmation Dialog -->
    <ConfirmationDialog :show="showLogoutDialog" type="warning" :title="t('confirmLogout')"
      :message="t('confirmLogoutMessage')" :confirm-text="t('logout')" :cancel-text="t('cancel')"
      @confirm="confirmLogout" @cancel="showLogoutDialog = false" />
  </nav>
</template>

<script setup>
import { ref, onMounted, onUnmounted, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { addHistory } from '../utils/history'
import { useCategoriesStore } from '../stores/categories'
import { useProductsStore } from '../stores/products'
import { useUsersStore } from '../stores/users'
import { useSalesStore } from '../stores/sales'
import { useToast } from '../composables/useToast'
import { useAuth } from '../composables/useAuth'
import { useI18n } from '../composables/useI18n'
import ConfirmationDialog from './ConfirmationDialog.vue'

const categoriesStore = useCategoriesStore()
const productsStore = useProductsStore()
const usersStore = useUsersStore()
const salesStore = useSalesStore()
const { success } = useToast()
const { logout: authLogout, user } = useAuth()

const router = useRouter()
const route = useRoute()

// Use Pinia UI store
import { useUIStore } from '../stores/ui'
const uiStore = useUIStore()

const toggleSidebar = () => uiStore.toggleSidebar()
const currentLanguage = computed(() => uiStore.currentLanguage)
const changeLanguage = (lang) => uiStore.changeLanguage(lang)
const isDarkMode = computed(() => uiStore.isDarkMode)
const toggleDarkMode = () => uiStore.toggleDarkMode()
const toggleFullscreen = () => uiStore.toggleFullscreen()

// Use i18n composable
const { t } = useI18n()

// Navigate to route
const navigateTo = (path) => {
  router.push(path)
  showProfileDropdown.value = false
}

// Navigate to website (word list)
const navigateToWebsite = () => {
  router.push('/words')
}

// Get user name
const userName = computed(() => {
  if (user.value?.username) {
    return user.value.username
  }
  if (user.value?.name) {
    return user.value.name
  }
  return t('admin')
})

// Get user phone
const userPhone = computed(() => {
  if (user.value?.phone) {
    return user.value.phone
  }
  return ''
})

// Get user initials for avatar
const getUserInitials = computed(() => {
  if (user.value?.username) {
    const name = user.value.username.trim()
    if (name.length > 0) {
      const parts = name.split(' ')
      if (parts.length >= 2) {
        return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
      }
      return name.substring(0, 2).toUpperCase()
    }
  }
  return 'AD'
})

// Search state
const searchQuery = ref('')
const searchResults = ref([])
const showSearchResults = ref(false)
const searchContainer = ref(null)

// Profile dropdown state
const showProfileDropdown = ref(false)

// Language dropdown state
const showLanguageDropdown = ref(false)

// Logout dialog state
const showLogoutDialog = ref(false)

// Toggle profile dropdown
const toggleProfileDropdown = () => {
  showProfileDropdown.value = !showProfileDropdown.value
  showLanguageDropdown.value = false // Close language dropdown when opening profile
}

// Toggle language dropdown
const toggleLanguageDropdown = () => {
  showLanguageDropdown.value = !showLanguageDropdown.value
  showProfileDropdown.value = false // Close profile dropdown when opening language
}


// Select language
const selectLanguage = (lang) => {
  changeLanguage(lang)
  showLanguageDropdown.value = false
}

// Close dropdown when clicking outside
const handleClickOutside = (event) => {
  const profileSection = event.target.closest('.relative')
  if (!profileSection) {
    if (showProfileDropdown.value) {
      showProfileDropdown.value = false
    }
    if (showLanguageDropdown.value) {
      showLanguageDropdown.value = false
    }
  }
}

// Force reactivity update when language changes
const languageKey = ref(0)

// Fullscreen toggle method - Browser fullscreen API
const toggleFullScreen = () => {
  if (!document.fullscreenElement) {
    // Enter fullscreen
    document.documentElement.requestFullscreen().then(() => {
      // Update UI store state when fullscreen is entered
      uiStore.isFullscreen = true
    }).catch((err) => {
      // Error attempting to enable fullscreen
    })
  } else {
    // Exit fullscreen
    document.exitFullscreen().then(() => {
      // Update UI store state when fullscreen is exited
      uiStore.isFullscreen = false
    }).catch((err) => {
      // Error attempting to exit fullscreen
    })
  }
}

// Handle fullscreen changes (user might exit via ESC key)
const handleFullscreenChange = () => {
  uiStore.isFullscreen = !!document.fullscreenElement
}

onMounted(() => {
  // Initialize stores for search
  categoriesStore.init()
  productsStore.init()
  usersStore.init()
  salesStore.init()

  document.addEventListener('click', handleClickOutside)
  // Listen for language change events
  window.addEventListener('languagechange', () => {
    languageKey.value++
  })

  // Listen for fullscreen changes
  document.addEventListener('fullscreenchange', handleFullscreenChange)

  // Initialize fullscreen state
  uiStore.isFullscreen = !!document.fullscreenElement
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
  window.removeEventListener('languagechange', () => { })
  document.removeEventListener('fullscreenchange', handleFullscreenChange)
})

// Logout handler
const confirmLogout = () => {
  showLogoutDialog.value = false
  showProfileDropdown.value = false

  // Log logout history
  addHistory('logout', {
    type: 'system',
    itemName: 'Admin',
    description: 'User logged out successfully',
    user: 'Admin'
  })

  // Clear authentication tokens and user data
  authLogout()

  // Show success toast
  success(t('logoutSuccess'))

  // Navigate to login page
  setTimeout(() => {
    router.push('/login')
  }, 500)
}

// Global search functionality
const handleSearch = () => {
  if (!searchQuery.value.trim()) {
    searchResults.value = []
    return
  }

  const query = searchQuery.value.toLowerCase().trim()
  const results = []

  // Search Categories
  categoriesStore.categories.forEach(category => {
    if (
      category.name.toLowerCase().includes(query) ||
      (category.description && category.description.toLowerCase().includes(query))
    ) {
      results.push({
        type: 'Category',
        id: category.id,
        title: category.name,
        subtitle: category.description || 'No description',
        route: '/category'
      })
    }
  })

  // Search Products
  productsStore.products.forEach(product => {
    if (
      product.name.toLowerCase().includes(query) ||
      product.sku.toLowerCase().includes(query) ||
      product.category.toLowerCase().includes(query)
    ) {
      results.push({
        type: 'Product',
        id: product.id,
        title: product.name,
        subtitle: `${product.category} - SKU: ${product.sku} - $${product.price.toFixed(2)}`,
        route: '/product'
      })
    }
  })

  // Search Users
  usersStore.users.forEach(user => {
    if (
      user.name.toLowerCase().includes(query) ||
      (user.email && user.email.toLowerCase().includes(query))
    ) {
      results.push({
        type: 'User',
        id: user.id,
        title: user.name,
        subtitle: user.email || 'No email',
        route: '/user'
      })
    }
  })

  // Search Sales
  salesStore.sales.forEach(sale => {
    if (
      sale.id.toLowerCase().includes(query) ||
      sale.topProducts.some(p => p.toLowerCase().includes(query))
    ) {
      results.push({
        type: 'Sale',
        id: sale.id,
        title: `Sale ${sale.id}`,
        subtitle: `${sale.itemsSold} items - $${sale.total.toFixed(2)} - ${sale.date}`,
        route: '/report'
      })
    }
  })

  // Limit results to 10
  searchResults.value = results.slice(0, 10)
}

// Navigate to search result
const navigateToResult = (result) => {
  router.push(result.route)
  searchQuery.value = ''
  showSearchResults.value = false
}

// Get result icon
const getResultIcon = (type) => {
  const icons = {
    'Category': '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" class="h-4 w-4"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" /></svg>',
    'Product': '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" class="h-4 w-4"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /></svg>',
    'User': '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" class="h-4 w-4"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>',
    'Sale': '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" class="h-4 w-4"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>'
  }
  return icons[type] || ''
}

// Get result icon background class
const getResultIconClass = (type) => {
  const classes = {
    'Category': 'bg-blue-100 text-blue-600',
    'Product': 'bg-green-100 text-green-600',
    'User': 'bg-purple-100 text-purple-600',
    'Sale': 'bg-orange-100 text-orange-600'
  }
  return classes[type] || 'bg-gray-100 text-gray-600'
}

// Get result type badge class
const getResultTypeClass = (type) => {
  const classes = {
    'Category': 'bg-blue-100 text-blue-800',
    'Product': 'bg-green-100 text-green-800',
    'User': 'bg-purple-100 text-purple-800',
    'Sale': 'bg-orange-100 text-orange-800'
  }
  return classes[type] || 'bg-gray-100 text-gray-800'
}

// Close search results when clicking outside
const handleSearchClickOutside = (event) => {
  if (searchContainer.value && !searchContainer.value.contains(event.target) && showSearchResults.value) {
    showSearchResults.value = false
  }
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
  document.addEventListener('click', handleSearchClickOutside)
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
  document.removeEventListener('click', handleSearchClickOutside)
})
</script>
