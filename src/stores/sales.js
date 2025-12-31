import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useSalesStore = defineStore('sales', () => {
  const sales = ref([])
  const loading = ref(false)

  function init() {
    // Initialize with empty array or fetch from API if needed
    // For now, using empty array as sales might come from financial records
    sales.value = []
    loading.value = false
  }

  const totalSales = computed(() => {
    if (!sales.value || sales.value.length === 0) return 0
    return sales.value.reduce((sum, sale) => sum + (sale.total || 0), 0)
  })

  const totalOrders = computed(() => {
    return sales.value.length
  })

  return {
    sales,
    loading,
    totalSales,
    totalOrders,
    init
  }
})

