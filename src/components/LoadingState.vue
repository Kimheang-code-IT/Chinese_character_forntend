<template>
  <div class="flex flex-col items-center justify-center py-16 px-4">
    <!-- Animated Spinner -->
    <div class="relative mb-6">
      <div class="w-16 h-16 border-4 rounded-full animate-spin 
                   border-slate-200 dark:border-slate-700 
                   border-t-blue-600 dark:border-t-blue-500"></div>
      <div class="absolute inset-0 w-16 h-16 border-4 rounded-full animate-spin 
                  border-transparent 
                  border-r-emerald-600 dark:border-r-emerald-500" 
           style="animation-duration: 1.5s; animation-direction: reverse;"></div>
    </div>
    
    <!-- Loading Text -->
    <p class="text-lg font-medium text-slate-700 dark:text-slate-300">
      {{ message }}
    </p>
    <p class="text-sm mt-2 text-slate-500">
      Please wait...
    </p>
  </div>
</template>

<script setup>
import { useTheme } from '../composables/useTheme.js'

const props = defineProps({
  message: {
    type: String,
    default: 'Loading...'
  }
})

const { isDark } = useTheme()
</script>

<style scoped>
@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>

