import { defineStore } from 'pinia'
import { ref } from 'vue'
import { api } from '../api/client'

export const useFinancialStore = defineStore('financial', () => {
  const records = ref([])
  const loading = ref(false)

  async function init() {
    loading.value = true
    try {
      const response = await api.getFinancialRecords()
      if (Array.isArray(response)) {
        records.value = response
      } else if (response.results) {
        records.value = response.results
      } else {
        records.value = []
      }
    } catch (error) {
      records.value = []
    } finally {
      loading.value = false
    }
  }

  async function addRecord(recordData) {
    try {
      const newRecord = await api.createFinancialRecord(recordData)
      // Add to local array for immediate UI update
      records.value.push(newRecord)
      // Sort by date descending (backend already does this, but ensure consistency)
      records.value.sort((a, b) => {
        const dateA = new Date(a.date)
        const dateB = new Date(b.date)
        if (dateA > dateB) return -1
        if (dateA < dateB) return 1
        return 0
      })
      return newRecord
    } catch (error) {
      throw error
    }
  }

  async function updateRecord(recordData) {
    try {
      const updatedRecord = await api.updateFinancialRecord(recordData.id, recordData)
      const index = records.value.findIndex(r => r.id === recordData.id)
      if (index !== -1) {
        records.value[index] = updatedRecord
      }
      return updatedRecord
    } catch (error) {
      throw error
    }
  }

  async function deleteRecord(recordId) {
    try {
      await api.deleteFinancialRecord(recordId)
      records.value = records.value.filter(r => r.id !== recordId)
    } catch (error) {
      throw error
    }
  }

  async function createRegistrationIncome(userName, userId, amount = 10.00, discountPercentage = 0) {
    let description = `Registration fee from ${userName}`
    if (discountPercentage > 0) {
      description += ` (${discountPercentage.toFixed(2)}% discount applied)`
    }
    const incomeRecord = {
      date: new Date().toISOString().split('T')[0],
      type: 'income',
      category: 'Registration Fee',
      description: description,
      amount: amount,
      source: 'registration'
    }
    return await addRecord(incomeRecord)
  }

  return {
    records,
    loading,
    init,
    addRecord,
    updateRecord,
    deleteRecord,
    createRegistrationIncome
  }
})

