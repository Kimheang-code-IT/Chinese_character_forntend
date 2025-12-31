import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router/index.js'
import './style.css'
import { useTheme } from './composables/useTheme.js'
import { initSecurity } from './composables/useSecurity.js'
import ToastContainer from './Admin/ToastContainer.vue'

// Global error handler for Vue
const globalErrorHandler = (err, instance, info) => {
  // Error handling without console output
}

// Global unhandled promise rejection handler
window.addEventListener('unhandledrejection', (event) => {
  // Error handling without console output
})

// Initialize theme BEFORE mounting the app (prevents flash of wrong theme)
const { initTheme } = useTheme()
initTheme()

// Initialize security
initSecurity()

// Create Pinia instance
const pinia = createPinia()

const app = createApp(App)
app.use(pinia)
app.use(router)

// Register global error handler
app.config.errorHandler = globalErrorHandler

// Register ToastContainer globally
app.component('ToastContainer', ToastContainer)

// Import debug utility
import debug from './utils/debug.js'

// Development mode logging
if (import.meta.env.DEV) {
  // Router navigation
  router.beforeEach((to, from, next) => {
    next()
  })
  
  router.afterEach((to, from) => {
    // Route loaded
  })
  
  // Uncaught errors
  window.addEventListener('error', (event) => {
    // Error handling
  })
}

app.mount('#app')

