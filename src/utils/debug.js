/**
 * Debug utility for development
 * Provides helper functions for logging and debugging
 */

const isDev = import.meta.env.DEV

export const debug = {
  /**
   * Log info message (only in development)
   */
  log: (...args) => {
    // Console logging disabled
  },

  /**
   * Log warning message (only in development)
   */
  warn: (...args) => {
    // Console logging disabled
  },

  /**
   * Log error message (always shown)
   */
  error: (...args) => {
    // Console logging disabled
  },

  /**
   * Log API call
   */
  api: (method, url, data = null) => {
    // Console logging disabled
  },

  /**
   * Log component lifecycle
   */
  component: (name, lifecycle, data = null) => {
    // Console logging disabled
  },

  /**
   * Log user action
   */
  action: (action, details = null) => {
    // Console logging disabled
  },

  /**
   * Log state change
   */
  state: (store, action, data = null) => {
    // Console logging disabled
  },

  /**
   * Group console logs
   */
  group: (label, callback) => {
    if (isDev) {
      callback()
    }
  },

  /**
   * Table view for data
   */
  table: (data, columns = null) => {
    // Console logging disabled
  }
}

// Make debug available globally in development
if (isDev) {
  window.debug = debug
}

export default debug








