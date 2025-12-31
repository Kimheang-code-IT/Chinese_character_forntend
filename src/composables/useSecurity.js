/**
 * Security utilities for preventing screenshots, copying, and unauthorized access.
 * This runs immediately when imported, not as a Vue composable.
 */

// Disable right-click - allow in development mode
const disableRightClick = (e) => {
  // Allow right-click in development mode (for devtools access)
  const isDev = import.meta.env.DEV
  if (isDev) {
    return true
  }
  e.preventDefault()
  return false
}

// Disable keyboard shortcuts (Ctrl+S, Ctrl+P, F12, etc.) - Allow Ctrl+C and Ctrl+A for text selection
// Skip devtools blocking in development mode
const disableKeyboardShortcuts = (e) => {
  // Allow devtools in development mode
  const isDev = import.meta.env.DEV
  
  // Allow Ctrl+C and Ctrl+A for copying and selecting text
  // Disable Ctrl+S, Ctrl+P, Ctrl+U (always)
  if (
    (e.ctrlKey || e.metaKey) && (
      e.key === 's' || 
      e.key === 'S' ||
      e.key === 'p' || 
      e.key === 'P' ||
      e.key === 'u' || 
      e.key === 'U'
    )
  ) {
    e.preventDefault()
    return false
  }

  // Disable Ctrl+I, Ctrl+J only in production (allow in dev for devtools)
  if (!isDev && (e.ctrlKey || e.metaKey) && (
    e.key === 'i' || 
    e.key === 'I' ||
    e.key === 'j' || 
    e.key === 'J'
  )) {
    e.preventDefault()
    return false
  }

  // Disable F12 (Developer Tools) - only in production
  if (e.key === 'F12' && !isDev) {
    e.preventDefault()
    return false
  }

  // Disable Ctrl+Shift+I, Ctrl+Shift+J, Ctrl+Shift+C - only in production
  if (!isDev && (e.ctrlKey || e.metaKey) && e.shiftKey && (
    e.key === 'I' || e.key === 'J' || e.key === 'C'
  )) {
    e.preventDefault()
    return false
  }
}

// Allow text selection - disabled security feature
// const disableTextSelection = (e) => {
//   if (e.target.tagName !== 'INPUT' && 
//       e.target.tagName !== 'TEXTAREA' && 
//       !e.target.isContentEditable) {
//     e.preventDefault()
//     return false
//   }
// }

// Detect DevTools opening (basic detection) - only in production
const detectDevTools = () => {
  // Skip devtools detection in development mode
  const isDev = import.meta.env.DEV
  if (isDev) {
    return
  }
  
  const threshold = 160
  setInterval(() => {
    if (window.outerHeight - window.innerHeight > threshold ||
        window.outerWidth - window.innerWidth > threshold) {
      // DevTools might be open
      console.clear()
      document.body.innerHTML = '<h1 style="text-align: center; padding: 50px; color: red;">Developer tools detected. Access denied.</h1>'
      setTimeout(() => {
        window.location.href = '/login'
      }, 1000)
    }
  }, 500)
}

// Blur content when window loses focus (prevents screenshots while switching apps)
const handleVisibilityChange = () => {
  if (document.hidden) {
    document.body.style.filter = 'blur(10px)'
    document.body.style.pointerEvents = 'none'
  } else {
    document.body.style.filter = 'none'
    document.body.style.pointerEvents = 'auto'
  }
}

// Disable print screen
const disablePrintScreen = (e) => {
  if (e.key === 'PrintScreen') {
    navigator.clipboard.writeText('')
    e.preventDefault()
    return false
  }
}

// Initialize security when DOM is ready
export function initSecurity() {
  // Wait for DOM to be ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', setupSecurity)
  } else {
    setupSecurity()
  }
}

function setupSecurity() {
  // Add event listeners
  document.addEventListener('contextmenu', disableRightClick)
  document.addEventListener('keydown', disableKeyboardShortcuts)
  // Allow text selection - disabled
  // document.addEventListener('selectstart', disableTextSelection)
  document.addEventListener('keydown', disablePrintScreen)
  document.addEventListener('visibilitychange', handleVisibilityChange)
  
  // Disable drag
  document.addEventListener('dragstart', (e) => e.preventDefault())
  document.addEventListener('drop', (e) => e.preventDefault())

  // Detect DevTools
  detectDevTools()
}

