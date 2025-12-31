<template>
  <div
    class="min-h-screen bg-slate-50 dark:bg-slate-900 flex items-center justify-center px-4 transition-colors duration-200">
    <div class="max-w-md w-full bg-white dark:bg-slate-800 rounded-lg shadow-lg p-4 sm:p-6 lg:p-8 transition-colors duration-200">
      <!-- Logo Section -->
      <div class="flex flex-col items-center mb-3 sm:mb-4">
        <div class="w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24">
          <svg viewBox="0 0 120 120" class="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <!-- Lightbulb with Brain -->
            <g transform="translate(62, 16)">
              <!-- White background circle -->
              <circle cx="0" cy="0" r="16" fill="white" class="dark:fill-gray-900" />
              <!-- Lightbulb outer shape (light blue) -->
              <path
                d="M0,-11 Q-6.5,-11 -8.5,-4.5 Q-8.5,2 -6.5,6.5 Q-4.5,10.5 0,12.5 Q4.5,10.5 6.5,6.5 Q8.5,2 8.5,-4.5 Q6.5,-11 0,-11"
                fill="#87CEEB" stroke="#1e40af" stroke-width="2.2" class="dark:stroke-blue-50" />
              <!-- Brain inside (yellow with detailed convolutions) -->
              <g transform="translate(0, 0)">
                <!-- Brain main shape -->
                <path
                  d="M-5.5,-2.5 Q-5.5,-5.5 -2.8,-5.5 Q0,-5.5 0,-2.8 Q0,-5.5 2.8,-5.5 Q5.5,-5.5 5.5,-2.8 Q5.5,0 2.8,2.8 Q0,5.5 -2.8,2.8 Q-5.5,0 -5.5,-2.8"
                  fill="#FFD700" stroke="#1e40af" stroke-width="1.8" class="dark:stroke-blue-50" />
                <!-- Brain convolutions/ridges -->
                <path d="M-3.5,-4 Q-1.5,-4 0,-3 Q1.5,-4 3.5,-4" stroke="#1e40af" stroke-width="1.2" fill="none"
                  class="dark:stroke-blue-50" />
                <path d="M-4,-1.5 Q-2,-1.5 0,-0.5 Q2,-1.5 4,-1.5" stroke="#1e40af" stroke-width="1.2" fill="none"
                  class="dark:stroke-blue-50" />
                <path d="M-3.5,1 Q-1.5,1 0,2 Q1.5,1 3.5,1" stroke="#1e40af" stroke-width="1.2" fill="none"
                  class="dark:stroke-blue-50" />
                <!-- Brain hemispheres division -->
                <line x1="0" y1="-5.5" x2="0" y2="2.8" stroke="#1e40af" stroke-width="1" class="dark:stroke-blue-50" />
              </g>
              <!-- Lightbulb base -->
              <rect x="-3.5" y="12.5" width="7" height="2.5" rx="1.2" fill="#1e40af" class="dark:fill-blue-50" />
              <rect x="-2.5" y="15" width="5" height="1.2" rx="0.6" fill="#1e40af" class="dark:fill-blue-50" />
              <!-- Light rays from top and sides (centered) -->
              <line x1="1" y1="-11" x2="0" y2="-18" stroke="#1e40af" stroke-width="2.5" stroke-linecap="round"
                class="dark:stroke-blue-50" />
              <line x1="-6.5" y1="-7" x2="-11" y2="-12" stroke="#1e40af" stroke-width="2.5" stroke-linecap="round"
                class="dark:stroke-blue-50" />
              <line x1="6.5" y1="-7" x2="11" y2="-12" stroke="#1e40af" stroke-width="2.5" stroke-linecap="round"
                class="dark:stroke-blue-50" />
              <line x1="-8.5" y1="0" x2="-13" y2="0" stroke="#1e40af" stroke-width="2.5" stroke-linecap="round"
                class="dark:stroke-blue-50" />
              <line x1="8.5" y1="0" x2="13" y2="0" stroke="#1e40af" stroke-width="2.5" stroke-linecap="round"
                class="dark:stroke-blue-50" />
              <line x1="-7" y1="5" x2="-11" y2="9" stroke="#1e40af" stroke-width="2.5" stroke-linecap="round"
                class="dark:stroke-blue-50" />
              <line x1="7" y1="5" x2="11" y2="9" stroke="#1e40af" stroke-width="2.5" stroke-linecap="round"
                class="dark:stroke-blue-50" />
            </g>

            <!-- Top-left circle - Yellow with Laptop -->
            <g transform="translate(30, 50)">
              <circle cx="13" cy="-7.5" r="13" fill="#FFD700" stroke="#1e293b" stroke-width="1.8"
                class="dark:stroke-gray-50" />
              <rect x="6.5  " y="-13.5" width="14" height="10" rx="0.6" fill="#1e293b" class="dark:fill-gray-600" />
              <rect x="7.5" y="-4" width="12" height="2.4" rx="0.4" fill="#1e293b" class="dark:fill-gray-600" />
            </g>

            <!-- Top-right circle - Blue with A -->
            <g transform="translate(90, 50)">
              <circle cx="-8" cy="-8" r="13" fill="#3b82f6" stroke="#1e293b" stroke-width="1.8"
                class="dark:stroke-gray-50" />
              <text x="-8" y="-3" font-family="Arial, sans-serif" font-size="18" font-weight="bold" fill="white"
                text-anchor="middle">
                A
              </text>
            </g>

            <!-- Bottom-left circle - Red with 文 -->
            <g transform="translate(30, 80  )">
              <circle cx="13" cy="-4" r="13" fill="#ef4444" stroke="#1e293b" stroke-width="1.8"
                class="dark:stroke-gray-50" />
              <text x="13" y="3" font-family="Arial, sans-serif" font-size="18px" font-weight="bold" fill="white"
                text-anchor="middle">
                文
              </text>
            </g>

            <!-- Bottom-right circle - Green with Music Note -->
            <g transform="translate(90, 80)">
              <circle cx="-8" cy="-4" r="13" fill="#22c55e" stroke="#1e293b" stroke-width="1.8"
                class="dark:stroke-gray-50" />
              <!-- Music note centered in circle -->
              <g transform="translate(-10, -4 )">
                <path d="M-3,-4 L-3,4 M-3,-4 L3,-4 L3,4" stroke="white" stroke-width="2.5" fill="none"
                  stroke-linecap="round" />
                <circle cx="4.5" cy="3" r="2" fill="white" />
              </g>
            </g>

            <!-- Horizontal connections between circles -->
            <line x1="55" y1="42" x2="70" y2="42" stroke="#1e293b" stroke-width="4" class="dark:stroke-gray-50" />
            <line x1="55" y1="76" x2="70" y2="76" stroke="#1e293b" stroke-width="4" class="dark:stroke-gray-50" />
            <line x1="43" y1="54" x2="43" y2="64" stroke="#1e293b" stroke-width="4" class="dark:stroke-gray-50" />
            <line x1="81" y1="54" x2="81" y2="64" stroke="#1e293b" stroke-width="4" class="dark:stroke-gray-50" />
          </svg>
        </div>
        <!-- Logo Text -->
        <div class="flex flex-col items-center">
          <span class="text-xl sm:text-2xl lg:text-[30px] text-blue-900 dark:text-white akbalthom-khmer" style="line-height: 0.8">
            ដំណាក់សិក្សា
          </span>
          <span
            class="text-[6px] sm:text-[7px] font-normal text-blue-950 dark:text-blue-400 leading-tight pr-4 sm:pr-6 uppercase tracking-wider mt-0.5">
            LEARNING FOR GROWING
          </span>
        </div>
      </div>

      <div class="text-center mb-2">
        <h1 class="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-1 font-chinese">汉字笔画</h1>
        <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-400">Chinese Character Learning</p>
      </div>

      <form @submit.prevent="handleLogin" class="space-y-4">
        <!-- Phone Input -->
        <div>
          <label for="phone" class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
            Phone Number
          </label>
          <input id="phone" v-model="phone" type="tel" required placeholder="01234567 (8-12 digits)" minlength="8" maxlength="12"
            pattern="[0-9]{8,12}" @input="sanitizePhone" @keypress="validatePhoneKey" @paste.prevent="handlePhonePaste"
            class="w-full px-4 py-2 border rounded-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-200"
            :class="[
              phoneError
                ? 'border-red-500 dark:border-red-500 bg-white dark:bg-slate-700'
                : 'border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700',
              'text-slate-900 dark:text-slate-100'
            ]" :disabled="loading" />
          <p v-if="phoneError" class="mt-1 text-xs text-red-600 dark:text-red-400">
            {{ phoneError }}
          </p>

        </div>

        <!-- Password Input -->
        <div>
          <label for="password" class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
            Password
          </label>
          <div class="relative">
            <input id="password" v-model="password" :type="showPassword ? 'text' : 'password'" required
              placeholder="Enter your password" minlength="6" maxlength="10" @input="sanitizePassword"
              @paste.prevent="handlePasswordPaste" @keypress="validatePasswordKey"
              class="w-full px-4 py-2 pr-10 border rounded-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-200"
              :class="[
                passwordError
                  ? 'border-red-500 dark:border-red-500 bg-white dark:bg-slate-700'
                  : 'border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700',
                'text-slate-900 dark:text-slate-100'
              ]" :disabled="loading" />
            <!-- Show/Hide Password Toggle -->
            <button type="button" @click="showPassword = !showPassword" class="absolute right-3 top-1/2 -translate-y-1/2 
                     text-slate-500 dark:text-slate-400 
                     hover:text-slate-700 dark:hover:text-slate-300
                     focus:outline-none transition-colors duration-200" :disabled="loading"
              :title="showPassword ? 'Hide password' : 'Show password'">
              <!-- Eye icon (show password) -->
              <svg v-if="!showPassword" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
              <!-- Eye slash icon (hide password) -->
              <svg v-else class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.29 3.29m13.42 13.42l-3.29-3.29M3 3l18 18" />
              </svg>
            </button>
          </div>
          <p v-if="passwordError" class="mt-1 text-xs text-red-600 dark:text-red-400">
            {{ passwordError }}
          </p>
        </div>

        <!-- Error Message -->
        <div v-if="error" class="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 
                    text-red-700 dark:text-red-400 px-4 py-3 rounded-lg text-sm transition-colors duration-200">
          {{ error }}
        </div>
        <br>
        <!-- Submit Button -->
        <button type="submit" :disabled="loading" class="w-full py-3 px-4 sm:py-2 bg-blue-600 dark:bg-blue-500 
                 text-white font-medium rounded-lg sm:rounded-sm 
                 hover:bg-blue-700 dark:hover:bg-blue-600 active:bg-blue-800 dark:active:bg-blue-700
                 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 
                 disabled:opacity-50 disabled:cursor-not-allowed 
                 transition-colors duration-200 touch-target tap-highlight min-h-[48px] sm:min-h-[44px]">
          <span v-if="loading">Logging in...</span>
          <span v-else>Login</span>
        </button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuth } from '../composables/useAuth.js'

const router = useRouter()
const route = useRoute()
const { login, isAdmin, isEmployee } = useAuth()

const phone = ref('')
const password = ref('')
const showPassword = ref(false)
const loading = ref(false)
const error = ref('')
const phoneError = ref('')
const passwordError = ref('')

// Comprehensive security: Escape HTML to prevent XSS
const escapeHtml = (text) => {
  const map = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  }
  return text.replace(/[&<>"']/g, m => map[m])
}

// Sanitize phone input - 8 to 12 digits only
const sanitizePhone = (event) => {
  let input = event.target.value
  
  // Remove all non-numeric characters
  let sanitized = input.replace(/[^0-9]/g, '')
  
  // Limit to maximum 12 digits
  sanitized = sanitized.slice(0, 12)
  
  phone.value = sanitized
  
  // Validate phone number
  validatePhone(sanitized)
}

// Handle phone paste event with security
const handlePhonePaste = (event) => {
  event.preventDefault()
  const pastedText = (event.clipboardData || window.clipboardData).getData('text')
  
  // Remove all non-numeric characters
  let sanitized = pastedText.replace(/[^0-9]/g, '')
  
  // Limit to maximum 12 digits
  sanitized = sanitized.slice(0, 12)
  
  phone.value = sanitized
  validatePhone(sanitized)
}

// Validate phone key press - only allow numbers
const validatePhoneKey = (event) => {
  const char = String.fromCharCode(event.which)
  const currentValue = phone.value
  
  // Only allow digits (0-9)
  if (!/[0-9]/.test(char)) {
    event.preventDefault()
    return false
  }
  
  // Prevent exceeding 12 digits
  if (currentValue.length >= 12) {
    event.preventDefault()
    return false
  }
  
  return true
}

// Validate phone number format - 8 to 12 digits
const validatePhone = (value) => {
  if (!value) {
    phoneError.value = ''
    return false
  }

  // Check if it's all digits
  if (!/^[0-9]+$/.test(value)) {
    phoneError.value = 'Phone number must contain only digits'
    return false
  }

  // Check length (8-12 digits)
  if (value.length < 8) {
    phoneError.value = 'Phone number must be at least 8 digits'
    return false
  }

  if (value.length > 12) {
    phoneError.value = 'Phone number must not exceed 12 digits'
    return false
  }

  phoneError.value = ''
  return true
}

// Comprehensive security patterns to block
const SECURITY_PATTERNS = [
  // XSS patterns
  /<script/i,
  /<\/script/i,
  /javascript:/i,
  /on\w+\s*=/i, // onclick, onerror, onload, etc.
  /data:text\/html/i,
  /vbscript:/i,
  /onload=/i,
  /onerror=/i,
  // SQL injection patterns
  /(\b(SELECT|INSERT|UPDATE|DELETE|DROP|CREATE|ALTER|EXEC|EXECUTE|UNION|SCRIPT)\b)/i,
  /('|(\\')|(;)|(--)|(\/\*)|(\*\/)|(\+)|(\%27)|(\%22)|(\%3B)|(\%2D)|(\%2F))/i,
  // Command injection
  /[;&|`$(){}[\]]/,
  /(\||\||&|&&|;|`|\$\(|\))/,
  // Path traversal
  /\.\./,
  /\.\.\//,
  /\.\.\\/,
  // Null bytes
  /\x00/,
  // Control characters
  /[\x00-\x1F\x7F-\x9F]/
]

// Sanitize password input - only allow letters (a-z, A-Z), numbers (0-9), and signs
const sanitizePassword = (event) => {
  let input = event.target.value
  
  // Remove all characters that are NOT: letters (a-z, A-Z), numbers (0-9), or common password signs
  // Allowed signs: !@#$%^&*()_+-=[]{}|;:,.<>?
  const allowedPattern = /[a-zA-Z0-9!@#$%^&*()_+\-=\[\]{}|;:,.<>?]/g
  let sanitized = input.match(allowedPattern)?.join('') || ''
  
  // Remove dangerous patterns
  for (const pattern of SECURITY_PATTERNS) {
    sanitized = sanitized.replace(pattern, '')
  }
  
  // Limit to exactly 10 characters
  sanitized = sanitized.slice(0, 10)
  
  password.value = sanitized
  
  // Validate password
  validatePassword(sanitized)
}

// Handle password paste event with security
const handlePasswordPaste = (event) => {
  event.preventDefault()
  const pastedText = (event.clipboardData || window.clipboardData).getData('text')
  
  // Only allow letters, numbers, and signs
  const allowedPattern = /[a-zA-Z0-9!@#$%^&*()_+\-=\[\]{}|;:,.<>?]/g
  let sanitized = pastedText.match(allowedPattern)?.join('') || ''
  
  // Remove dangerous patterns
  for (const pattern of SECURITY_PATTERNS) {
    sanitized = sanitized.replace(pattern, '')
  }
  
  // Limit to exactly 10 characters
  sanitized = sanitized.slice(0, 10)
  
  password.value = sanitized
  validatePassword(sanitized)
}

// Validate password key press - only allow letters, numbers, and signs
const validatePasswordKey = (event) => {
  const char = String.fromCharCode(event.which)
  
  // Allow letters (a-z, A-Z), numbers (0-9), and signs
  const allowedPattern = /[a-zA-Z0-9!@#$%^&*()_+\-=\[\]{}|;:,.<>?]/
  
  if (!allowedPattern.test(char)) {
    event.preventDefault()
    return false
  }
  
  // Prevent exceeding 10 characters
  if (password.value.length >= 10) {
    event.preventDefault()
    return false
  }
  
  return true
}

// Validate password format - only letters, numbers, signs, 6-10 characters
const validatePassword = (value) => {
  if (!value) {
    passwordError.value = ''
    return false
  }

  // Check minimum length (6 characters)
  if (value.length < 6) {
    passwordError.value = 'Password must be at least 6 characters'
    return false
  }

  // Check maximum length (10 characters)
  if (value.length > 10) {
    passwordError.value = 'Password must not exceed 10 characters'
    return false
  }

  // Check if it contains only allowed characters
  // Allowed: letters (a-z, A-Z), numbers (0-9), and signs (!@#$%^&*()_+-=[]{}|;:,.<>?)
  const allowedPattern = /^[a-zA-Z0-9!@#$%^&*()_+\-=\[\]{}|;:,.<>?]+$/
  if (!allowedPattern.test(value)) {
    passwordError.value = 'Password can only contain letters, numbers, and signs'
    return false
  }

  // Check for dangerous patterns
  for (const pattern of SECURITY_PATTERNS) {
    if (pattern.test(value)) {
      passwordError.value = 'Password contains invalid or dangerous characters'
      return false
    }
  }

  passwordError.value = ''
  return true
}

const handleLogin = async () => {
  // Validate phone before submitting
  if (!validatePhone(phone.value)) {
    error.value = phoneError.value || 'Please enter a valid phone number'
    return
  }

  // Validate password before submitting
  if (!validatePassword(password.value)) {
    error.value = passwordError.value || 'Please enter a valid password'
    return
  }

  // Final security sanitization before sending
  // Phone: 8 to 12 digits
  let sanitizedPhone = phone.value.replace(/[^0-9]/g, '')
  sanitizedPhone = sanitizedPhone.slice(0, 12)
  
  if (sanitizedPhone.length < 8) {
    error.value = 'Phone number must be at least 8 digits'
    return
  }
  
  if (sanitizedPhone.length > 12) {
    error.value = 'Phone number must not exceed 12 digits'
    return
  }
  
  if (!/^[0-9]{8,12}$/.test(sanitizedPhone)) {
    error.value = 'Invalid phone number format'
    return
  }

  // Password: Only letters, numbers, signs, 6-10 characters
  const allowedPasswordPattern = /[a-zA-Z0-9!@#$%^&*()_+\-=\[\]{}|;:,.<>?]/g
  let sanitizedPassword = password.value.match(allowedPasswordPattern)?.join('') || ''
  
  // Remove any dangerous patterns
  for (const pattern of SECURITY_PATTERNS) {
    sanitizedPassword = sanitizedPassword.replace(pattern, '')
  }
  
  sanitizedPassword = sanitizedPassword.slice(0, 10)
  
  if (sanitizedPassword.length < 6) {
    error.value = 'Password must be at least 6 characters'
    return
  }
  
  if (sanitizedPassword.length > 10) {
    error.value = 'Password must not exceed 10 characters'
    return
  }
  
  // Final validation
  if (!/^[a-zA-Z0-9!@#$%^&*()_+\-=\[\]{}|;:,.<>?]+$/.test(sanitizedPassword)) {
    error.value = 'Password contains invalid characters'
    return
  }

  loading.value = true
  error.value = ''

  try {
    // Use sanitized credentials
    const response = await login(sanitizedPhone, sanitizedPassword)
    
    // Wait a moment for auth state to update after login
    await new Promise(resolve => setTimeout(resolve, 200))
    
    // Check user role from response and computed values
    const userFromResponse = response.user || response
    const userRole = userFromResponse.role || 'user'
    const userIsAdmin = isAdmin.value || userRole === 'admin'
    const userIsEmployee = isEmployee.value || userRole === 'employee'
    
    // Login redirect check
    
    // If there's a redirect query, use it (but check if user has access)
    const redirect = route.query.redirect
    
    if (redirect) {
      // Check if redirect is an admin route
      const adminRoutes = ['/dashboard', '/user', '/financial', '/product', '/invoice', '/book', '/category', '/pos', '/report', '/tax', '/order', '/history']
      const isAdminRoute = adminRoutes.some(route => redirect.startsWith(route)) || redirect === '/'
      
      if (isAdminRoute) {
        if (userIsAdmin) {
          // Admin can access any admin route
          router.push(redirect)
        } else if (userIsEmployee) {
          // Employee can only access /user and /invoice admin routes
          if (redirect === '/user' || redirect === '/invoice' || redirect.startsWith('/user') || redirect.startsWith('/invoice')) {
        router.push(redirect)
          } else {
            // Employee trying to access restricted admin route - redirect to /user
            router.push('/user')
          }
        } else {
          // Regular user trying to access admin route - redirect to website
          router.push('/words')
        }
      } else {
        // Any user accessing website route - allow
        router.push(redirect)
      }
    } else {
      // No redirect query, redirect based on role
      if (userIsAdmin) {
        router.push('/') // Admin goes to dashboard
      } else if (userIsEmployee) {
        router.push('/user') // Employee goes to user page (they can't access dashboard)
      } else {
        router.push('/words') // Regular users go to word list
      }
    }
  } catch (err) {
    // Sanitize error message to prevent XSS
    const errorMessage = err.response?.data?.detail || err.response?.data?.phone?.[0] || 'Invalid phone number or password'
    error.value = escapeHtml(String(errorMessage))
  } finally {
    loading.value = false
  }
}
</script>
