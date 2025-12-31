/**
 * Authentication composable for managing user login state.
 * Stores JWT tokens in localStorage.
 */
import { ref, computed } from 'vue'
import { api } from '../api/client.js'

const user = ref(null)
const isAuthenticated = computed(() => user.value !== null)

// Generate or get device ID
const getDeviceId = () => {
  let deviceId = localStorage.getItem('device_id')
  if (!deviceId) {
    // Generate device ID from browser fingerprint
    const canvas = document.createElement('canvas')
    const ctx = canvas.getContext('2d')
    ctx.textBaseline = 'top'
    ctx.font = '14px Arial'
    ctx.fillText('Device fingerprint', 2, 2)
    
    const fingerprint = [
      navigator.userAgent,
      navigator.language,
      screen.width + 'x' + screen.height,
      new Date().getTimezoneOffset(),
      canvas.toDataURL(),
      navigator.hardwareConcurrency || 'unknown',
    ].join('|')
    
    // Simple hash
    deviceId = btoa(fingerprint).replace(/[^a-zA-Z0-9]/g, '').substring(0, 32)
    localStorage.setItem('device_id', deviceId)
  }
  return deviceId
}

export function useAuth() {
  /**
   * Check if user is logged in by checking for token in localStorage
   */
  const checkAuth = () => {
    const token = localStorage.getItem('access_token')
    if (token) {
      // Token exists, try to get user info from localStorage
      const userStr = localStorage.getItem('user')
      if (userStr) {
        try {
          user.value = JSON.parse(userStr)
        } catch (e) {
          logout()
        }
      }
    } else {
      user.value = null
    }
  }

  /**
   * Refresh user data from API
   */
  const refreshUser = async () => {
    const token = localStorage.getItem('access_token')
    if (token) {
      try {
        const currentUser = await api.getCurrentUser()
        if (currentUser) {
          user.value = currentUser
          localStorage.setItem('user', JSON.stringify(currentUser))
        }
      } catch (error) {
        // Failed to fetch current user
      }
    }
  }

  /**
   * Login with phone and password
   */
  const login = async (phone, password) => {
    const deviceId = getDeviceId() // Get device ID
    const response = await api.login(phone, password, deviceId) // Pass device ID
    
    // Store tokens and device ID
    localStorage.setItem('access_token', response.access)
    localStorage.setItem('refresh_token', response.refresh)
    localStorage.setItem('user', JSON.stringify(response.user))
    localStorage.setItem('device_id', response.device_id || deviceId)
    
    // Update user state
    user.value = response.user
    
    // Refresh user data from API to ensure we have latest info
    await refreshUser()
    
    return response
  }

  /**
   * Logout - clear tokens and user data
   */
  const logout = () => {
    localStorage.removeItem('access_token')
    localStorage.removeItem('refresh_token')
    localStorage.removeItem('user')
    // Keep device_id for next login
    user.value = null
  }

  /**
   * Get current user
   */
  const getCurrentUser = () => {
    return user.value
  }

  /**
   * Check if current user is admin
   */
  const isAdmin = computed(() => {
    if (!user.value) {
      return false
    }
    // Check role field only
    const admin = user.value?.role === 'admin' || user.value?.role === 'Admin'
    return admin
  })

  /**
   * Check if current user is employee
   */
  const isEmployee = computed(() => {
    if (!user.value) return false
    return user.value?.role === 'employee' || user.value?.role === 'Employee'
  })

  /**
   * Check if current user is regular user
   */
  const isRegularUser = computed(() => {
    return (user.value?.role === 'user' || user.value?.role === 'User') && 
           !isAdmin.value && 
           !isEmployee.value && 
           user.value !== null
  })

  // Initialize auth state on load
  checkAuth()

  return {
    user,
    isAuthenticated,
    isAdmin,
    isEmployee,
    isRegularUser,
    login,
    logout,
    getCurrentUser,
    checkAuth,
    refreshUser,
  }
}

