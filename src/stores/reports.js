import { defineStore } from 'pinia'
import { ref } from 'vue'
import { api } from '../api/client'

export const useReportsStore = defineStore('reports', () => {
  const reports = ref([])
  const loading = ref(false)

  async function init(params = {}) {
    loading.value = true
    try {
      const response = await api.getRegistrationReports(params)
      if (Array.isArray(response)) {
        reports.value = response
      } else if (response.results) {
        reports.value = response.results
      } else {
        reports.value = []
      }
      
      // Also sync to localStorage for quick access
      try {
        const storedReports = JSON.parse(localStorage.getItem('registrationReports') || '[]')
        // Merge with API data, keeping API as source of truth
        localStorage.setItem('registrationReports', JSON.stringify(reports.value))
      } catch (error) {
        // Failed to sync reports to localStorage
      }
    } catch (error) {
      reports.value = []
      throw error
    } finally {
      loading.value = false
    }
  }

  async function addReport(reportData) {
    try {
      const newReport = await api.createRegistrationReport(reportData)
      reports.value.unshift(newReport) // Add to beginning
      
      // Also save to localStorage
      try {
        const storedReports = JSON.parse(localStorage.getItem('registrationReports') || '[]')
        storedReports.unshift(newReport)
        // Keep only last 1000 entries in localStorage
        if (storedReports.length > 1000) {
          storedReports.splice(1000)
        }
        localStorage.setItem('registrationReports', JSON.stringify(storedReports))
      } catch (error) {
        // Failed to save report to localStorage
      }
      
      return newReport
    } catch (error) {
      throw error
    }
  }

  async function deleteReport(reportId) {
    try {
      await api.deleteRegistrationReport(reportId)
      reports.value = reports.value.filter(r => r.id !== reportId)
      
      // Also remove from localStorage
      try {
        const storedReports = JSON.parse(localStorage.getItem('registrationReports') || '[]')
        const filtered = storedReports.filter(r => r.id !== reportId)
        localStorage.setItem('registrationReports', JSON.stringify(filtered))
      } catch (error) {
        // Failed to remove report from localStorage
      }
    } catch (error) {
      throw error
    }
  }

  async function exportReports(format = 'csv', params = {}) {
    // For now, we'll export from the frontend data
    // The backend export endpoint can be implemented later if needed
    // This ensures the exported data matches what the user sees
    return reports.value
  }

  async function restoreUser(reportId) {
    try {
      const response = await api.restoreUserFromReport(reportId)
      // Refresh reports to show the new restore report
      await init()
      return response
    } catch (error) {
      throw error
    }
  }

  // Helper to get reports from localStorage (for offline access)
  function getLocalReports() {
    try {
      return JSON.parse(localStorage.getItem('registrationReports') || '[]')
    } catch (error) {
      return []
    }
  }

  return {
    reports,
    loading,
    init,
    addReport,
    deleteReport,
    exportReports,
    restoreUser,
    getLocalReports
  }
})

