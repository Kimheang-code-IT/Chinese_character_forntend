import { defineStore } from 'pinia'
import { ref } from 'vue'
import { api } from '../api/client'

export const useUsersStore = defineStore('users', () => {
  const users = ref([])
  const loading = ref(false)

  async function init(params = {}) {
    loading.value = true
    try {
      const response = await api.getUsers(params)
      if (Array.isArray(response)) {
        users.value = response
      } else if (response.results) {
        users.value = response.results
      } else {
        users.value = []
      }
    } catch (error) {
      users.value = []
      throw error
    } finally {
      loading.value = false
    }
  }

  async function addUser(userData) {
    try {
      const newUser = await api.createUser(userData)
      users.value.push(newUser)
      return newUser
    } catch (error) {
      throw error
    }
  }

  async function updateUser(userData) {
    try {
      const updatedUser = await api.updateUser(userData.id, userData)
      const index = users.value.findIndex(u => u.id === userData.id)
      if (index !== -1) {
        users.value[index] = updatedUser
      }
      return updatedUser
    } catch (error) {
      throw error
    }
  }

  async function deleteUser(userId) {
    try {
      await api.deleteUser(userId)
      users.value = users.value.filter(u => u.id !== userId)
    } catch (error) {
      throw error
    }
  }

  return {
    users,
    loading,
    init,
    addUser,
    updateUser,
    deleteUser
  }
})

