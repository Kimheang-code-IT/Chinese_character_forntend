import { ref } from 'vue'

const toasts = ref([])
let toastIdCounter = 0

export function useToast() {
  const showToast = (message, type = 'info', duration = 3000, title = null) => {
    const id = ++toastIdCounter
    const toast = {
      id,
      message,
      type, // 'success', 'error', 'warning', 'info'
      duration,
      title,
      progress: 100
    }
    
    toasts.value.push(toast)
    
    // Auto remove after duration
    if (duration > 0) {
      setTimeout(() => {
        removeToast(id)
      }, duration)
    }
    
    return id
  }
  
  const success = (message, duration = 3000, title = null) => {
    return showToast(message, 'success', duration, title)
  }
  
  const error = (message, duration = 5000, title = null) => {
    return showToast(message, 'error', duration, title)
  }
  
  const warning = (message, duration = 4000, title = null) => {
    return showToast(message, 'warning', duration, title)
  }
  
  const info = (message, duration = 3000, title = null) => {
    return showToast(message, 'info', duration, title)
  }
  
  const removeToast = (id) => {
    const index = toasts.value.findIndex(t => t.id === id)
    if (index !== -1) {
      toasts.value.splice(index, 1)
    }
  }
  
  return {
    toasts,
    success,
    error,
    warning,
    info,
    removeToast
  }
}

