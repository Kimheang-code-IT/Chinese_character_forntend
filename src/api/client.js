/**
 * API client for communicating with Django backend.
 * Handles authentication tokens and base URL configuration.
 * 
 * To change the API base URL, update the API_BASE_URL constant below.
 */
import axios from 'axios'

// API Base URL - change this if your backend runs on a different port/host
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api'

// Create axios instance
const client = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor to add auth token
client.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('access_token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Helper function to get friendly error message
const getFriendlyErrorMessage = (error) => {
  // Network error (no internet or server unreachable)
  if (!error.response) {
    if (error.code === 'ECONNABORTED' || error.message?.includes('timeout')) {
      return 'Request timed out. Please check your internet connection and try again.'
    }
    if (error.message === 'Network Error' || error.code === 'ERR_NETWORK') {
      return 'Unable to connect to the server. Please check your internet connection.'
    }
    return 'Network error. Please check your internet connection and try again.'
  }

  const status = error.response?.status
  const data = error.response?.data

  // Get user-friendly message from API response if available
  if (data?.detail) {
    return data.detail
  }
  if (data?.message) {
    return data.message
  }
  if (data?.error) {
    return data.error
  }

  // Status code based messages
  switch (status) {
    case 400:
      return 'Invalid request. Please check your input and try again.'
    case 401:
      return 'Your session has expired. Please log in again.'
    case 403:
      return 'You do not have permission to perform this action.'
    case 404:
      return 'The requested resource was not found.'
    case 409:
      return 'This action conflicts with existing data. Please try again.'
    case 422:
      return 'Validation error. Please check your input and try again.'
    case 429:
      return 'Too many requests. Please wait a moment and try again.'
    case 500:
      return 'Server error. Our team has been notified. Please try again later.'
    case 502:
      return 'Service temporarily unavailable. Please try again later.'
    case 503:
      return 'Service is currently under maintenance. Please try again later.'
    default:
      return `An error occurred (${status}). Please try again.`
  }
}

// Response interceptor to handle errors
client.interceptors.response.use(
  (response) => {
    return response
  },
  (error) => {
    // Add friendly error message to error object
    error.friendlyMessage = getFriendlyErrorMessage(error)
    
    if (error.response?.status === 401) {
      // Clear tokens and redirect to login
      localStorage.removeItem('access_token')
      localStorage.removeItem('refresh_token')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

// API functions
export const api = {
  /**
   * Login with phone and password
   * POST /api/auth/login/
   */
  async login(phone, password, deviceId = '') {
    const response = await client.post('/auth/login/', {
      phone,
      password,
      device_id: deviceId, // Add device_id
    })
    return response.data
  },

  /**
   * Get list of words with optional search and pagination
   * GET /api/words/
   */
  async getWords(params) {
    const response = await client.get('/words/', { params })
    return response.data
  },

  /**
   * Get a single word by ID
   * GET /api/words/<id>/
   */
  async getWord(id) {
    const response = await client.get(`/words/${id}/`)
    return response.data
  },

  /**
   * Create a new word
   * POST /api/words/
   */
  async createWord(word) {
    const response = await client.post('/words/', word)
    return response.data
  },

  /**
   * Update an existing word
   * PATCH /api/words/<id>/
   */
  async updateWord(id, word) {
    const response = await client.patch(`/words/${id}/`, word)
    return response.data
  },

  /**
   * Delete a word
   * DELETE /api/words/<id>/
   */
  async deleteWord(id) {
    await client.delete(`/words/${id}/`)
  },

  /**
   * Get audio pronunciation for a word
   * GET /api/words/<id>/audio/
   * Returns audio file URL
   */
  getWordAudioUrl(id) {
    return `${API_BASE_URL}/words/${id}/audio/`
  },

  /**
   * Get current authenticated user
   * GET /api/auth/me/
   */
  async getCurrentUser() {
    const response = await client.get('/auth/me/')
    return response.data
  },

  /**
   * Get dashboard statistics
   * GET /api/dashboard/stats/
   */
  async getDashboardStats() {
    const response = await client.get('/dashboard/stats/')
    return response.data
  },

  /**
   * Get list of users with optional search and pagination
   * GET /api/users/
   */
  async getUsers(params) {
    const response = await client.get('/users/', { params })
    return response.data
  },

  /**
   * Get a single user by ID
   * GET /api/users/<id>/
   */
  async getUser(id) {
    const response = await client.get(`/users/${id}/`)
    return response.data
  },

  /**
   * Create a new user
   * POST /api/users/
   */
  async createUser(user) {
    const response = await client.post('/users/', user)
    return response.data
  },

  /**
   * Update an existing user
   * PATCH /api/users/<id>/
   */
  async updateUser(id, user) {
    const response = await client.patch(`/users/${id}/`, user)
    return response.data
  },

  /**
   * Delete a user
   * DELETE /api/users/<id>/
   */
  async deleteUser(id) {
    await client.delete(`/users/${id}/`)
  },

  /**
   * Get list of financial records with optional filters
   * GET /api/financial/
   */
  async getFinancialRecords(params) {
    const response = await client.get('/financial/', { params })
    return response.data
  },

  /**
   * Get a single financial record by ID
   * GET /api/financial/<id>/
   */
  async getFinancialRecord(id) {
    const response = await client.get(`/financial/${id}/`)
    return response.data
  },

  /**
   * Create a new financial record
   * POST /api/financial/
   */
  async createFinancialRecord(record) {
    const response = await client.post('/financial/', record)
    return response.data
  },

  /**
   * Update an existing financial record
   * PATCH /api/financial/<id>/
   */
  async updateFinancialRecord(id, record) {
    const response = await client.patch(`/financial/${id}/`, record)
    return response.data
  },

  /**
   * Delete a financial record
   * DELETE /api/financial/<id>/
   */
  async deleteFinancialRecord(id) {
    await client.delete(`/financial/${id}/`)
  },

  /**
   * Get list of products with optional search and pagination
   * GET /api/products/
   */
  async getProducts(params) {
    const response = await client.get('/products/', { params })
    return response.data
  },

  /**
   * Get a single product by ID
   * GET /api/products/<id>/
   */
  async getProduct(id) {
    const response = await client.get(`/products/${id}/`)
    return response.data
  },

  /**
   * Create a new product
   * POST /api/products/
   */
  async createProduct(product) {
    const response = await client.post('/products/', product)
    return response.data
  },

  /**
   * Update an existing product
   * PATCH /api/products/<id>/
   */
  async updateProduct(id, product) {
    const response = await client.patch(`/products/${id}/`, product)
    return response.data
  },

  /**
   * Delete a product
   * DELETE /api/products/<id>/
   */
  async deleteProduct(id) {
    await client.delete(`/products/${id}/`)
  },

  /**
   * Get list of registration reports with optional filters
   * GET /api/reports/registration/
   */
  async getRegistrationReports(params = {}) {
    const response = await client.get('/reports/registration/', { params })
    return response.data
  },

  /**
   * Get a single registration report by ID
   * GET /api/reports/registration/<id>/
   */
  async getRegistrationReport(id) {
    const response = await client.get(`/reports/registration/${id}/`)
    return response.data
  },

  /**
   * Create a new registration report
   * POST /api/reports/registration/
   */
  async createRegistrationReport(report) {
    const response = await client.post('/reports/registration/', report)
    return response.data
  },

  /**
   * Delete a registration report
   * DELETE /api/reports/registration/<id>/
   */
  async deleteRegistrationReport(id) {
    await client.delete(`/reports/registration/${id}/`)
  },

  /**
   * Restore a deleted user from a delete report
   * POST /api/reports/registration/<id>/restore/
   */
  async restoreUserFromReport(reportId) {
    const response = await client.post(`/reports/registration/${reportId}/restore/`)
    return response.data
  },

  /**
   * Export registration reports
   * GET /api/reports/registration/?export=csv|json
   */
  async exportRegistrationReports(format = 'csv', params = {}) {
    const exportParams = { ...params, export: format }
    const response = await client.get('/reports/registration/', { 
      params: exportParams,
      responseType: format === 'csv' ? 'blob' : 'json'
    })
    return response.data
  },
}

export default client

