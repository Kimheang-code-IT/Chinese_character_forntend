import { defineStore } from 'pinia'
import { ref } from 'vue'
import { api } from '../api/client'

export const useProductsStore = defineStore('products', () => {
  const products = ref([])
  const loading = ref(false)

  async function init(params = {}) {
    loading.value = true
    try {
      const response = await api.getProducts(params)
      if (Array.isArray(response)) {
        products.value = response
      } else if (response.results) {
        products.value = response.results
      } else {
        products.value = []
      }
    } catch (error) {
      // Don't throw error, just set empty array to prevent UI breaking
      products.value = []
    } finally {
      loading.value = false
    }
  }

  async function addProduct(productData) {
    try {
      const newProduct = await api.createProduct(productData)
      products.value.push(newProduct)
      return newProduct
    } catch (error) {
      throw error
    }
  }

  async function updateProduct(productData) {
    try {
      const updatedProduct = await api.updateProduct(productData.id, productData)
      const index = products.value.findIndex(p => p.id === productData.id)
      if (index !== -1) {
        products.value[index] = updatedProduct
      }
      return updatedProduct
    } catch (error) {
      throw error
    }
  }

  async function deleteProduct(productId) {
    try {
      await api.deleteProduct(productId)
      products.value = products.value.filter(p => p.id !== productId)
    } catch (error) {
      throw error
    }
  }

  return {
    products,
    loading,
    init,
    addProduct,
    updateProduct,
    deleteProduct
  }
})
