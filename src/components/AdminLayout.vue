<template>
  <div class="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
    <!-- Sidebar -->
    <Sidebar />

    <!-- Main Content Area -->
    <div :class="[
      'transition-all duration-300',
      // Mobile: no left margin (sidebar is overlay)
      // Desktop: margin based on sidebar state
      isSidebarCollapsed ? 'md:ml-16' : 'md:ml-64'
    ]">
      <!-- Navbar -->
      <Navbar />

      <!-- Page Content -->
      <main class="p-4 pt-20">
        <slot />
      </main>
    </div>

    <!-- Toast Container -->
    <ToastContainer />
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useUIStore } from '../stores/ui'
import Sidebar from '../Admin/Sidebar.vue'
import Navbar from '../Admin/Navbar.vue'
import ToastContainer from '../Admin/ToastContainer.vue'

const uiStore = useUIStore()
const isSidebarCollapsed = computed(() => uiStore.isSidebarCollapsed)
</script>
