import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useCategoriesStore = defineStore('categories', () => {
  const categories = ref([])
  const loading = ref(false)

  function init() {
    // Initialize with empty array
    // Categories might not be needed if this is a word learning app
    categories.value = []
    loading.value = false
  }

  return {
    categories,
    loading,
    init
  }
})

