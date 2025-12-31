import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useUIStore = defineStore('ui', () => {
  const isSidebarCollapsed = ref(false)
  const isDarkMode = ref(false)
  const currentLanguage = ref('en')
  const isFullscreen = ref(false)

  function toggleSidebar() {
    isSidebarCollapsed.value = !isSidebarCollapsed.value
  }

  function toggleDarkMode() {
    isDarkMode.value = !isDarkMode.value
    // Save to localStorage
    localStorage.setItem('darkMode', isDarkMode.value.toString())
  }

  function changeLanguage(lang) {
    currentLanguage.value = lang
    localStorage.setItem('language', lang)
  }

  function toggleFullscreen() {
    isFullscreen.value = !isFullscreen.value
  }

  // Initialize from localStorage
  function init() {
    const savedDarkMode = localStorage.getItem('darkMode')
    if (savedDarkMode !== null) {
      isDarkMode.value = savedDarkMode === 'true'
    }

    const savedLanguage = localStorage.getItem('language')
    if (savedLanguage) {
      currentLanguage.value = savedLanguage
    }
  }

  // Initialize on store creation
  init()

  return {
    isSidebarCollapsed,
    isDarkMode,
    currentLanguage,
    isFullscreen,
    toggleSidebar,
    toggleDarkMode,
    changeLanguage,
    toggleFullscreen,
    init
  }
})

