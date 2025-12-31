import { ref, computed } from 'vue'

const THEME_KEY = 'theme'

// Global theme state: 'light' | 'dark'
const theme = ref('light')

// Computed boolean for dark mode
const isDark = computed(() => theme.value === 'dark')

// Apply theme to document (add/remove 'dark' class on <html>)
const applyThemeToDocument = () => {
  if (typeof window === 'undefined') return
  
  const root = document.documentElement
  if (isDark.value) {
    root.classList.add('dark')
    document.body.classList.add('dark')
  } else {
    root.classList.remove('dark')
    document.body.classList.remove('dark')
  }
}

// Set theme explicitly
const setTheme = (mode) => {
  const newTheme = mode === 'dark' ? 'dark' : 'light'
  theme.value = newTheme
  localStorage.setItem(THEME_KEY, newTheme)
  applyThemeToDocument()
}

// Toggle between light and dark
const toggleTheme = () => {
  setTheme(isDark.value ? 'light' : 'dark')
}

// Initialize theme from localStorage or OS preference
const initTheme = () => {
  if (typeof window === 'undefined') return
  
  // 1. Check localStorage first
  const saved = localStorage.getItem(THEME_KEY)
  if (saved === 'dark' || saved === 'light') {
    theme.value = saved
  } else {
    // 2. Check OS preference if no saved preference
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      theme.value = 'dark'
    } else {
      theme.value = 'light'
    }
  }
  
  applyThemeToDocument()
  
  // Watch for system preference changes (only if user hasn't set a preference)
  if (window.matchMedia) {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
    mediaQuery.addEventListener('change', (e) => {
      const saved = localStorage.getItem(THEME_KEY)
      // Only update if user hasn't manually set a preference
      if (!saved || (saved !== 'dark' && saved !== 'light')) {
        theme.value = e.matches ? 'dark' : 'light'
        applyThemeToDocument()
      }
    })
  }
}

// Export composable
export function useTheme() {
  return {
    theme,        // ref('light' | 'dark')
    isDark,       // computed boolean
    setTheme,     // function(mode: 'light' | 'dark')
    toggleTheme,  // function()
    initTheme     // function()
  }
}

