import { ref, onMounted, onUnmounted } from 'vue'

/**
 * Composable for network connectivity detection
 * Provides reactive online/offline status
 */
export function useNetwork() {
  const isOnline = ref(navigator.onLine)
  const wasOffline = ref(false)

  const updateOnlineStatus = () => {
    isOnline.value = navigator.onLine
    if (!navigator.onLine) {
      wasOffline.value = true
    } else if (wasOffline.value) {
      // User came back online
      wasOffline.value = false
    }
  }

  onMounted(() => {
    window.addEventListener('online', updateOnlineStatus)
    window.addEventListener('offline', updateOnlineStatus)
    // Initial check
    updateOnlineStatus()
  })

  onUnmounted(() => {
    window.removeEventListener('online', updateOnlineStatus)
    window.removeEventListener('offline', updateOnlineStatus)
  })

  return {
    isOnline,
    wasOffline
  }
}

