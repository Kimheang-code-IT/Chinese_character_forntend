<template>
  <div
    :class="['admin-font transition-all duration-300 -mt-[74px] -mx-1 sm:-mx-2', isSidebarCollapsed ? 'max-w-full' : 'max-w-7xl']">
    <!-- Summary Cards -->
    <div class="grid grid-cols-4 gap-1 sm:gap-1.5 md:gap-2 mb-1.5 sm:mb-2">
      <!-- Total Products Card -->
      <div class="bg-white dark:bg-gray-800 rounded-sm shadow p-1.5 sm:p-2 md:p-3 transition-colors duration-300 h-full flex flex-col">
        <div class="flex items-center justify-between flex-1">
          <div class="min-w-0 flex-1">
            <p class="text-xs sm:text-sm md:text-base lg:text-lg font-bold text-gray-800 dark:text-white truncate">{{ totalProducts }}</p>
            <p class="text-[9px] sm:text-[10px] md:text-xs text-gray-600 dark:text-gray-300 mt-0.5 sm:mt-1 truncate">{{ t('totalProducts') }}</p>
          </div>
          <div class="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 lg:w-8 lg:h-8 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center flex-shrink-0 ml-1">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-2.5 w-2.5 sm:h-3 sm:w-3 md:h-3.5 md:w-3.5 lg:h-4 lg:w-4 text-blue-600 dark:text-blue-400" fill="none"
              viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
          </div>
        </div>
      </div>

      <!-- Total Stock Units Card -->
      <div class="bg-white dark:bg-gray-800 rounded-sm shadow p-1.5 sm:p-2 md:p-3 transition-colors duration-300 h-full flex flex-col">
        <div class="flex items-center justify-between flex-1">
          <div class="min-w-0 flex-1">
            <p class="text-xs sm:text-sm md:text-base lg:text-lg font-bold text-gray-800 dark:text-white truncate">{{ totalStockUnits }}</p>
            <p class="text-[9px] sm:text-[10px] md:text-xs text-gray-600 dark:text-gray-300 mt-0.5 sm:mt-1 truncate">{{ t('totalStockUnits') }}</p>
            <p class="text-[9px] sm:text-[10px] text-red-600 dark:text-red-400 mt-0.5 sm:mt-1 truncate">{{ t('lowStockItems') }} {{ lowStockCount }}</p>
          </div>
          <div class="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 lg:w-8 lg:h-8 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center flex-shrink-0 ml-1">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-2.5 w-2.5 sm:h-3 sm:w-3 md:h-3.5 md:w-3.5 lg:h-4 lg:w-4 text-green-600 dark:text-green-400" fill="none"
              viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
        </div>
      </div>

      <!-- Total Users Card -->
      <div class="bg-white dark:bg-gray-800 rounded-sm shadow p-1.5 sm:p-2 md:p-3 transition-colors duration-300 h-full flex flex-col">
        <div class="flex items-center justify-between flex-1">
          <div class="min-w-0 flex-1">
            <p class="text-xs sm:text-sm md:text-base lg:text-lg font-bold text-gray-800 dark:text-white truncate">{{ totalUsersPurchased }}</p>
            <p class="text-[9px] sm:text-[10px] md:text-xs text-gray-600 dark:text-gray-300 mt-0.5 sm:mt-1 truncate">{{ t('totalUsers') }}</p>
            <p class="text-[9px] sm:text-[10px] text-gray-500 dark:text-gray-400 mt-0.5 sm:mt-1 truncate">{{ t('usersPurchasedProducts') }}</p>
          </div>
          <div class="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 lg:w-8 lg:h-8 bg-orange-100 dark:bg-orange-900/30 rounded-full flex items-center justify-center flex-shrink-0 ml-1">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-2.5 w-2.5 sm:h-3 sm:w-3 md:h-3.5 md:w-3.5 lg:h-4 lg:w-4 text-orange-600 dark:text-orange-400" fill="none"
              viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
          </div>
        </div>
      </div>

      <!-- Top Category Card -->
      <div class="bg-white dark:bg-gray-800 rounded-sm shadow p-1.5 sm:p-2 md:p-3 transition-colors duration-300 h-full flex flex-col">
        <div class="flex items-center justify-between flex-1">
          <div class="min-w-0 flex-1">
            <p class="text-xs sm:text-sm md:text-base lg:text-base font-bold text-gray-800 dark:text-white truncate">{{ topCategory.name }}</p>
            <p class="text-[9px] sm:text-[10px] md:text-xs text-gray-600 dark:text-gray-300 mt-0.5 sm:mt-1 truncate">{{ t('topSellingProduct') || 'Top Selling Product' }}</p>
            <p class="text-[9px] sm:text-[10px] md:text-xs text-gray-500 dark:text-gray-400 mt-0.5 sm:mt-1 truncate">{{ t('sold') }}: {{ topCategory.stock }}</p>
          </div>
          <div class="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 lg:w-8 lg:h-8 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center flex-shrink-0 ml-1">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-2.5 w-2.5 sm:h-3 sm:w-3 md:h-3.5 md:w-3.5 lg:h-4 lg:w-4 text-purple-600 dark:text-purple-400" fill="none"
              viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
        </div>
      </div>
    </div>


    <!-- Product Table -->
    <div class="bg-white dark:bg-gray-800 rounded-sm shadow transition-colors duration-300">

      <!-- Search and Filter Bar -->
      <div class="p-1.5 sm:p-2">
        <div class="flex flex-row gap-1.5 sm:gap-2 md:gap-4 items-center">
          <div class="relative flex-1 min-w-0 sm:w-[300px] md:w-[400px] sm:flex-none">
            <div class="absolute inset-y-0 left-0 pl-1.5 sm:pl-2 md:pl-3 flex items-center pointer-events-none">
              <svg class="h-3.5 w-3.5 sm:h-4 sm:w-4 md:h-5 md:w-5 text-gray-400 dark:text-gray-500" fill="none" stroke="currentColor"
                viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input v-model="searchQuery" type="text" :placeholder="t('search')"
              class="w-full pl-7 sm:pl-8 md:pl-10 pr-2 sm:pr-3 md:pr-4 py-1.5 sm:py-2 text-xs sm:text-[13px] border border-gray-300 dark:border-gray-600 rounded-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder:text-xs sm:placeholder:text-[13px]" />
          </div>
          <div class="flex items-center gap-1.5 sm:gap-2 md:gap-4 flex-shrink-0">
            <button @click="openAddDrawer"
              class="px-2 sm:px-3 md:px-4 lg:px-6 py-1.5 sm:py-2 bg-blue-600 text-white text-xs sm:text-[13px] rounded-sm hover:bg-blue-700 transition-colors font-medium flex items-center justify-center gap-1 sm:gap-1.5 md:gap-2 touch-target whitespace-nowrap">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 sm:h-5 sm:w-5" fill="none" viewBox="0 0 24 24"
                stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
              </svg>
              {{ t('addProduct') }}
            </button>
          </div>
        </div>
      </div>
      <!-- Scrollable table container with sticky header -->
      <div class="overflow-x-auto -mx-1 sm:-mx-2">
        <div class="inline-block min-w-full align-middle sm:px-1 md:px-2">
          <div
            :class="['overflow-y-auto border border-gray-200 dark:border-gray-700 rounded-sm transition-all duration-300', uiStore.isFullscreen ? 'max-h-[593px]' : 'max-h-[459px]']">
            <table class="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
          <!-- Sticky Header -->
          <thead class="bg-gray-50 dark:bg-gray-700 sticky top-0 z-10">
            <tr>
              <th
                class="px-1 sm:px-2 md:px-3 py-1 sm:py-1.5 md:py-2 text-left text-[9px] sm:text-[10px] font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider border-b dark:border-gray-600">
                {{ t('no') }}
              </th>
              <th
                class="px-1 sm:px-2 md:px-3 py-1 sm:py-1.5 md:py-2 text-left text-[9px] sm:text-[10px] font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider border-b dark:border-gray-600">
                {{ t('productName') }}
              </th>
              <th
                class="px-1 sm:px-2 md:px-3 py-1 sm:py-1.5 md:py-2 text-left text-[9px] sm:text-[10px] font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider border-b dark:border-gray-600">
                {{ t('stockTotal') }}
              </th>
              <th
                class="px-1 sm:px-2 md:px-3 py-1 sm:py-1.5 md:py-2 text-left text-[9px] sm:text-[10px] font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider border-b dark:border-gray-600">
                {{ t('inStock') }}
              </th>
              <th
                class="px-1 sm:px-2 md:px-3 py-1 sm:py-1.5 md:py-2 text-left text-[9px] sm:text-[10px] font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider border-b dark:border-gray-600">
                {{ t('priceUSD') }}
              </th>
              <th
                class="px-1 sm:px-2 md:px-3 py-1 sm:py-1.5 md:py-2 text-left text-[9px] sm:text-[10px] font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider border-b dark:border-gray-600">
                {{ t('priceKHR') }}
              </th>
              <th
                class="px-1 sm:px-2 md:px-3 py-1 sm:py-1.5 md:py-2 text-left text-[9px] sm:text-[10px] font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider border-b dark:border-gray-600">
                {{ t('added') }}
              </th>
              <th
                class="px-1 sm:px-2 md:px-3 py-1 sm:py-1.5 md:py-2 text-left text-[9px] sm:text-[10px] font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider border-b dark:border-gray-600">
                {{ t('sold') }}
              </th>
              <th
                class="px-1 sm:px-2 md:px-3 py-1 sm:py-1.5 md:py-2 text-left text-[9px] sm:text-[10px] font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider border-b dark:border-gray-600">
                {{ t('damaged') }}
              </th>
              <th
                class="px-1 sm:px-2 md:px-3 py-1 sm:py-1.5 md:py-2 text-left text-[9px] sm:text-[10px] font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider border-b dark:border-gray-600">
                {{ t('stockStatus') || 'Stock Status' }}
              </th>
              <th
                class="px-1 sm:px-2 md:px-3 py-1 sm:py-1.5 md:py-2 text-left text-[9px] sm:text-[10px] font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider border-b dark:border-gray-600">
                {{ t('created') }}
              </th>
              <th
                class="px-1 sm:px-2 md:px-3 py-1 sm:py-1.5 md:py-2 text-left text-[9px] sm:text-[10px] font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider border-b dark:border-gray-600">
                {{ t('actions') }}
              </th>
            </tr>
          </thead>
          <tbody class="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
            <tr v-if="loading" class="hover:bg-gray-50 dark:hover:bg-gray-700">
              <td colspan="12" class="px-1 sm:px-2 md:px-3 py-2 sm:py-3 md:py-4 text-center text-[10px] sm:text-xs text-gray-500 dark:text-gray-400">
                {{ t('loading') || 'Loading...' }}
              </td>
            </tr>
            <tr v-else-if="!loading && filteredProducts.length === 0" class="hover:bg-gray-50 dark:hover:bg-gray-700">
              <td colspan="12" class="px-1 sm:px-2 md:px-3 py-2 sm:py-3 md:py-4 text-center text-[10px] sm:text-xs text-gray-500 dark:text-gray-400">
                <div class="flex flex-col items-center gap-1 sm:gap-2">
                  <p>{{ t('noRecordsFound') || 'No records found' }}</p>
                  <p class="text-[10px] sm:text-xs text-gray-400">Make sure the backend server is running on http://localhost:8000</p>
                </div>
              </td>
            </tr>
            <tr v-for="(product, index) in filteredProducts" :key="product.id"
              class="hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
              <td class="px-1 sm:px-2 md:px-3 py-1 sm:py-1.5 md:py-2 whitespace-nowrap text-[10px] sm:text-xs text-gray-700 dark:text-gray-300">{{ index + 1 }}</td>
              <td class="px-1 sm:px-2 md:px-3 py-1 sm:py-1.5 md:py-2 text-[10px] sm:text-xs">
                <div class="flex items-center gap-1.5 sm:gap-2">
                  <div
                    :class="['w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 rounded flex items-center justify-center overflow-hidden flex-shrink-0 relative', (!product.image || hasImageFailed(product.id)) ? 'border border-gray-300 bg-blue-100 dark:bg-gray-700' : '']">
                    <img v-if="product.image && !hasImageFailed(product.id)" :src="product.image" :alt="product.name"
                      class="w-full h-full object-cover" @error="handleProductImageError($event, product.id)" />
                    <svg v-if="!product.image || hasImageFailed(product.id)" xmlns="http://www.w3.org/2000/svg"
                      class="h-3 w-3 sm:h-4 sm:w-4 md:h-5 md:w-5 text-blue-600 dark:text-blue-400" fill="none" viewBox="0 0 24 24"
                      stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                        d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                    </svg>
                  </div>
                  <div>
                    <div class="font-medium text-gray-900 dark:text-white text-xs sm:text-sm">{{ product.name || '-' }}</div>
                    <div v-if="product.sku" class="text-[9px] sm:text-[10px] text-gray-500 dark:text-gray-400">{{ t('sku') }}: {{
                      product.sku }}</div>
                  </div>
                </div>
              </td>
              <td class="px-1 sm:px-2 md:px-3 py-1 sm:py-1.5 md:py-2 whitespace-nowrap text-[10px] sm:text-xs text-gray-700 dark:text-gray-300">
                {{ parseInt(product.stock_total) || parseInt(product.totalStock) || 0 }}
              </td>
              <td class="px-1 sm:px-2 md:px-3 py-1 sm:py-1.5 md:py-2 whitespace-nowrap text-[10px] sm:text-xs text-gray-700 dark:text-gray-300">
                {{ parseInt(product.in_stock) || parseInt(product.inStock) || 0 }}
              </td>
              <td class="px-1 sm:px-2 md:px-3 py-1 sm:py-1.5 md:py-2 whitespace-nowrap text-[10px] sm:text-xs font-medium text-gray-900 dark:text-white">
                ${{ parseFloat(product.price_usd || product.price || 0).toFixed(2) }}
              </td>
              <td class="px-1 sm:px-2 md:px-3 py-1 sm:py-1.5 md:py-2 whitespace-nowrap text-[10px] sm:text-xs font-medium text-gray-900 dark:text-white">
                {{ formatKHR(parseFloat(product.price_khr || (product.price_usd || product.price || 0) * 4100)) }}
              </td>
              <td class="px-1 sm:px-2 md:px-3 py-1 sm:py-1.5 md:py-2 whitespace-nowrap text-[10px] sm:text-xs text-green-600 dark:text-green-400 font-medium">
                <button @click="openAddStockDrawer(product)" class="hover:underline cursor-pointer touch-target"
                  :title="t('addStock')">
                  +{{ product.added || 0 }}
                </button>
              </td>
              <td class="px-1 sm:px-2 md:px-3 py-1 sm:py-1.5 md:py-2 whitespace-nowrap text-[10px] sm:text-xs text-gray-700 dark:text-gray-300">
                {{ parseInt(product.sold) || 0 }}
              </td>
              <td class="px-1 sm:px-2 md:px-3 py-1 sm:py-1.5 md:py-2 whitespace-nowrap text-[10px] sm:text-xs text-red-600 dark:text-red-400">
                <button @click="openAddDamagedDrawer(product)" class="hover:underline cursor-pointer touch-target"
                  :title="t('addDamaged')">
                  {{ product.damaged || 0 }}
                </button>
              </td>
              <td class="px-2 sm:px-3 md:px-4 py-2 sm:py-2.5 md:py-3 whitespace-nowrap">
                <span class="px-1 sm:px-1.5 py-0.5 text-[9px] sm:text-[10px] font-medium rounded-full"
                  :class="getStockStatusClass(product)">
                  {{ getStockStatusText(product) }}
                </span>
              </td>
              <td class="px-1 sm:px-2 md:px-3 py-1 sm:py-1.5 md:py-2 whitespace-nowrap text-[10px] sm:text-xs text-gray-700 dark:text-gray-300">
                {{ formatDate(product.created_at || product.created) }}
              </td>
              <td class="px-1 sm:px-2 md:px-3 py-1 sm:py-1.5 md:py-2 whitespace-nowrap text-[10px] sm:text-xs font-medium">
                <div class="relative">
                  <button @click="toggleActionMenu(product.id)"
                    class="text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 transition-colors touch-target"
                    title="Actions">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-3.5 w-3.5 sm:h-4 sm:w-4" fill="currentColor" viewBox="0 0 24 24">
                      <path
                        d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z" />
                    </svg>
                  </button>

                  <!-- Dropdown Menu -->
                  <div v-if="activeActionMenu === product.id"
                    class="absolute right-0 mt-2 w-32 sm:w-36 md:w-40 bg-white dark:bg-gray-800 rounded-sm shadow-lg border border-gray-200 dark:border-gray-700 py-1 z-50">
                    <button @click="handleView(product)"
                      class="w-full text-left px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors flex items-center gap-1.5 sm:gap-2 touch-target">
                      <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3 sm:h-4 sm:w-4" fill="none" viewBox="0 0 24 24"
                        stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                          d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                          d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                      {{ t('view') }}
                    </button>
                    <button @click="handleEdit(product)"
                      class="w-full text-left px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors flex items-center gap-1.5 sm:gap-2 touch-target">
                      <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3 sm:h-4 sm:w-4" fill="none" viewBox="0 0 24 24"
                        stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                          d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                      </svg>
                      {{ t('edit') }}
                    </button>
                    <button @click="handleDelete(product)"
                      class="w-full text-left px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors flex items-center gap-1.5 sm:gap-2 touch-target">
                      <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3 sm:h-4 sm:w-4" fill="none" viewBox="0 0 24 24"
                        stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                          d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                      {{ t('delete') }}
                    </button>
                  </div>
                </div>
              </td>
            </tr>
          </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>

    <!-- Right Side Drawer for Add/Edit Product -->
    <Transition name="drawer">
      <div v-if="showDrawer" class="fixed inset-0 bg-black bg-opacity-50 z-50" @click.self="closeDrawer">
        <div
          class="absolute right-0 top-0 h-full w-full md:w-full md:max-w-md bg-white dark:bg-gray-800 shadow-xl overflow-y-auto transition-colors duration-300">
          <div
            class="sticky top-0 bg-white dark:bg-gray-800 text-black dark:text-white px-3 sm:px-4 md:px-6 py-3 sm:py-4 md:py-5 flex items-center justify-between z-10 border-b border-gray-200 dark:border-gray-700 transition-colors duration-300">
            <div class="flex items-center gap-2 sm:gap-3">
              <div class="w-8 h-8 sm:w-10 sm:h-10 bg-gray-100 rounded-sm flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6 text-black" fill="none" viewBox="0 0 24 24"
                  stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
              </div>
              <h2 class="text-base sm:text-lg md:text-xl font-bold text-black dark:text-white">
                {{ isViewMode ? t('viewProduct') : (editingProduct ? t('editProduct') : t('addProduct')) }}
              </h2>
            </div>
            <button @click="closeDrawer"
              class="text-black dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 rounded-sm p-1.5 sm:p-2 transition-colors touch-target">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 sm:h-6 sm:w-6 text-black" fill="none" viewBox="0 0 24 24"
                stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <form @submit.prevent="handleSubmit" class="p-3 sm:p-4 md:p-6 space-y-3 sm:space-y-4">
            <!-- Product Name -->
            <div>
              <label for="name" class="block text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                {{ t('productName') }} <span class="text-red-500">*</span>
              </label>
              <input id="name" v-model="form.name" type="text" required :disabled="isViewMode"
                :class="['w-full px-2 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-300 dark:border-gray-600 rounded-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder:text-xs sm:placeholder:text-[13px] placeholder-gray-500 dark:placeholder-gray-400', isViewMode ? 'opacity-60 cursor-not-allowed' : '']"
                :placeholder="t('productName')" />
              <p v-if="errors.name" class="mt-0.5 sm:mt-1 text-xs sm:text-sm text-red-600">{{ errors.name }}</p>
            </div>

            <!-- Image Upload -->
            <div>
              <label for="image" class="block text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                {{ t('productImage') }} <span class="text-red-500">*</span>
              </label>

              <!-- File Input for Browsing with Preview -->
              <div class="relative">
                <label for="imageFile"
                  :class="['block w-full h-32 sm:h-40 md:h-48 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-sm transition-colors overflow-hidden', isViewMode ? 'cursor-default' : 'cursor-pointer hover:border-blue-400 dark:hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20']">
                  <input id="imageFile" ref="imageFileInput" type="file" accept="image/*"
                    @change="handleImageFileSelect" class="hidden" :disabled="isViewMode" />

                  <!-- Show preview if image exists -->
                  <div v-if="form.image" class="w-full h-full relative flex items-center justify-center bg-gray-50">
                    <img :src="form.image" alt="Preview" class="max-w-full max-h-full object-contain"
                      @error="handleImageError" />
                    <div
                      class="absolute inset-0 bg-black bg-opacity-0 hover:bg-opacity-30 transition-all flex items-center justify-center">
                      <div class="opacity-0 hover:opacity-100 transition-opacity">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 text-white" fill="none"
                          viewBox="0 0 24 24" stroke="currentColor">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                            d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        <p class="text-white text-sm mt-1">{{ t('clickToChange') }}</p>
                      </div>
                    </div>
                    <button type="button" @click.stop="clearImage"
                      class="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1.5 hover:bg-red-600 transition-colors z-10"
                      :title="t('removeImage')">
                      <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24"
                        stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                          d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>

                  <!-- Show placeholder if no image -->
                  <div v-else
                    class="w-full h-full flex flex-col items-center justify-center text-gray-400 dark:text-gray-500">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-12 w-12 mb-2" fill="none" viewBox="0 0 24 24"
                      stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                        d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <p class="text-sm font-medium">{{ t('clickToBrowse') }}</p>
                    <p class="text-xs mt-1">{{ t('pngJpgGif') }}</p>
                  </div>
                </label>
              </div>

              <p v-if="errors.image" class="mt-1 text-sm text-red-600">{{ errors.image }}</p>
            </div>

            <!-- Price USD -->
            <div>
              <label for="price" class="block text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                {{ t('priceUSD') }} <span class="text-red-500">*</span>
              </label>
              <input id="price" v-model.number="form.price" type="number" step="0.01" min="0" required
                :disabled="isViewMode"
                :class="['w-full px-2 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-300 dark:border-gray-600 rounded-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder:text-xs sm:placeholder:text-[13px] placeholder-gray-500 dark:placeholder-gray-400', isViewMode ? 'opacity-60 cursor-not-allowed' : '']"
                placeholder="0.00" />
              <p v-if="errors.price" class="mt-0.5 sm:mt-1 text-xs sm:text-sm text-red-600">{{ errors.price }}</p>
            </div>

            <!-- In Stock -->
            <div>
              <label for="inStock" class="block text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                {{ t('inStock') }} <span class="text-red-500">*</span>
              </label>
              <input id="inStock" v-model.number="form.inStock" type="number" min="0" required :disabled="isViewMode"
                :class="['w-full px-2 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-300 dark:border-gray-600 rounded-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder:text-xs sm:placeholder:text-[13px] placeholder-gray-500 dark:placeholder-gray-400', isViewMode ? 'opacity-60 cursor-not-allowed' : '']"
                placeholder="0" />
              <p v-if="errors.inStock" class="mt-0.5 sm:mt-1 text-xs sm:text-sm text-red-600">{{ errors.inStock }}</p>
            </div>

            <!-- Buttons -->
            <div class="flex flex-col sm:flex-row gap-2 sm:gap-3 pt-3 sm:pt-4">
              <button v-if="!isViewMode" type="submit"
                class="flex-1 px-3 sm:px-4 py-2 bg-blue-600 text-white rounded-sm hover:bg-blue-700 transition-colors font-medium text-xs sm:text-sm touch-target">
                {{ editingProduct ? t('update') + ' ' + t('products') : t('addProduct') }}
              </button>
              <button v-if="isViewMode" type="button" @click="handleEdit(viewingProduct)"
                class="flex-1 px-3 sm:px-4 py-2 bg-blue-600 text-white rounded-sm hover:bg-blue-700 transition-colors font-medium text-xs sm:text-sm touch-target">
                {{ t('edit') }}
              </button>
              <button type="button" @click="closeDrawer"
                class="px-3 sm:px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-sm hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors font-medium text-xs sm:text-sm touch-target">
                {{ isViewMode ? t('close') : t('cancel') }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </Transition>

    <!-- Confirmation Dialogs -->
    <ConfirmationDialog :show="showAddConfirmDialog" type="info" :title="t('confirmAdd')"
      :message="`${t('confirmAddMessage')} ${t('products')}: ${form.name}`" :confirm-text="t('add')"
      :cancel-text="t('cancel')" @confirm="confirmAdd" @cancel="showAddConfirmDialog = false" />

    <ConfirmationDialog :show="showEditConfirmDialog" type="info" :title="t('confirmUpdate')"
      :message="`${t('confirmUpdateMessage')} ${t('products')}: ${form.name}`" :confirm-text="t('update')"
      :cancel-text="t('cancel')" @confirm="confirmEdit" @cancel="showEditConfirmDialog = false" />

    <ConfirmationDialog :show="showDeleteDialog" type="delete" :title="t('confirmDelete')"
      :message="`${t('confirmDeleteMessage')} ${t('products')}: ${productToDelete?.name || ''}`"
      :confirm-text="t('yes') + ', ' + t('delete')" :cancel-text="t('no')" @confirm="confirmDelete"
      @cancel="showDeleteDialog = false" />

    <!-- Add Stock/Damaged Drawer (Top Center) -->
    <Transition name="drawer-top">
      <div v-if="showStockDrawer" class="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-start justify-center "
        @click.self="closeStockDrawer">
        <div class="bg-white dark:bg-gray-800 shadow-xl w-full sm:w-[350px] md:w-[400px] transition-colors duration-300">
          <div class="px-4 sm:px-6 py-2 sm:py-3 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
            <h3 class="text-base sm:text-lg font-semibold text-gray-800 dark:text-white">
              {{ stockDrawerType === 'add' ? t('addStock') : t('addDamaged') }}
            </h3>
            <button @click="closeStockDrawer"
              class="text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 transition-colors touch-target">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 sm:h-5 sm:w-5" fill="none" viewBox="0 0 24 24"
                stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <form @submit.prevent="handleStockSubmit" class="p-4 sm:p-6 space-y-4 sm:space-y-6">
            <!-- Product Name -->
            <div>
              <label class="block text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 sm:mb-4">{{ t('productName')
              }}</label>
              <p class="text-xs sm:text-sm text-gray-900 dark:text-white font-medium bg-slate-100 dark:bg-gray-700 p-2 sm:p-3 rounded-md">
                {{ selectedProduct?.name }}</p>
            </div>

            <!-- Quantity Input -->
            <div>
              <label for="quantity" class="block text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                {{ stockDrawerType === 'add' ? t('addQuantity') : t('damagedQuantity') }} <span
                  class="text-red-500">*</span>
              </label>
              <input id="quantity" v-model.number="stockForm.quantity" type="number" min="1" required
                class="w-full px-2 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-300 dark:border-gray-600 rounded-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder:text-xs sm:placeholder:text-[13px] placeholder-gray-500 dark:placeholder-gray-400"
                :placeholder="stockDrawerType === 'add' ? t('enterQuantityToAdd') : t('enterDamagedQuantity')" />
              <p v-if="stockForm.errors.quantity" class="mt-0.5 sm:mt-1 text-xs sm:text-sm text-red-600">{{ stockForm.errors.quantity }}</p>
            </div>

            <!-- Buttons -->
            <div class="flex flex-col sm:flex-row gap-2 sm:gap-3 pt-2">
              <button type="submit"
                class="flex-1 px-3 sm:px-4 py-2 bg-blue-600 text-white rounded-sm hover:bg-blue-700 transition-colors font-medium text-xs sm:text-sm touch-target">
                {{ t('submit') }}
              </button>
              <button type="button" @click="closeStockDrawer"
                class="px-3 sm:px-4 py-2 bg-gray-200 text-gray-700 rounded-sm hover:bg-gray-300 transition-colors font-medium text-xs sm:text-sm touch-target">
                {{ t('cancel') }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </Transition>

    <!-- Stock/Damaged Confirmation Dialog -->
    <ConfirmationDialog :show="showStockConfirmDialog" type="info"
      :title="stockDrawerType === 'add' ? t('addStock') : t('addDamaged')"
      :message="`${t('areYouSure')} ${stockDrawerType === 'add' ? t('areYouSureAddStock') : t('areYouSureAddDamaged')} ${stockForm.quantity} ${stockForm.quantity === 1 ? t('item') : t('items')}? ${t('products')}: ${selectedProduct?.name || ''}`"
      :confirm-text="t('confirm')" :cancel-text="t('cancel')" @confirm="confirmStockAction"
      @cancel="showStockConfirmDialog = false" />
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted, onUnmounted, watch } from 'vue'
import { addHistory } from '../utils/history'
import { useI18n } from '../composables/useI18n'
import { useToast } from '../composables/useToast'
import ConfirmationDialog from './ConfirmationDialog.vue'
import { useUIStore } from '../stores/ui'
import { useProductsStore } from '../stores/products'
import { useUsersStore } from '../stores/users'
import { useFinancialStore } from '../stores/financial'
import { useReportsStore } from '../stores/reports'
import { useAuth } from '../composables/useAuth'

const uiStore = useUIStore()
const productsStore = useProductsStore()
const usersStore = useUsersStore()
const financialStore = useFinancialStore()
const reportsStore = useReportsStore()
const { success, error: showErrorToast } = useToast()
const { getCurrentUser } = useAuth()

const isSidebarCollapsed = computed(() => uiStore.isSidebarCollapsed)
const { t } = useI18n()

// Use products from store
const products = computed(() => productsStore.products)
const loading = computed(() => productsStore.loading)

// Initialize stores on mount
onMounted(async () => {
  await productsStore.init()
  await usersStore.init()
  await financialStore.init()
})

const searchQuery = ref('')

// Action menu state
const activeActionMenu = ref(null)

// Drawer state
const showDrawer = ref(false)
const editingProduct = ref(null)
const viewingProduct = ref(null)
const isViewMode = ref(false)

// Image file input ref
const imageFileInput = ref(null)

// Track failed product images
const failedImages = ref(new Set())

// Form state
const form = reactive({
  name: '',
  image: '', // Will store base64 data URL
  price: 0, // Price USD
  inStock: 0
})

// Form validation errors
const errors = reactive({
  name: '',
  image: '',
  price: '',
  inStock: ''
})

// Helper functions
const formatKHR = (amount) => {
  return new Intl.NumberFormat('km-KH', { style: 'currency', currency: 'KHR', minimumFractionDigits: 0 }).format(amount)
}

const formatDate = (dateString) => {
  if (!dateString) return '-'
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  })
}

// Get stock status text based on in_stock value
const getStockStatusText = (product) => {
  const inStock = parseInt(product.in_stock || product.inStock || 0)
  if (inStock > 15) {
    return t('inStock') || 'In Stock'
  } else if (inStock > 0) {
    return t('lowStock') || 'Low Stock'
  } else {
    return t('noStock') || 'No Stock'
  }
}

// Get stock status CSS classes based on in_stock value
const getStockStatusClass = (product) => {
  const inStock = parseInt(product.in_stock || product.inStock || 0)
  if (inStock > 15) {
    return 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300'
  } else if (inStock > 0) {
    return 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-300'
  } else {
    return 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300'
  }
}

// Confirmation dialogs state
const showAddConfirmDialog = ref(false)
const showEditConfirmDialog = ref(false)
const showDeleteDialog = ref(false)
const productToDelete = ref(null)

// Removed old toast state - using useToast composable now

// Stock/Damaged drawer state
const showStockDrawer = ref(false)
const stockDrawerType = ref('add') // 'add' or 'damaged'
const selectedProduct = ref(null)
const stockForm = reactive({
  quantity: 1,
  errors: {
    quantity: ''
  }
})
const showStockConfirmDialog = ref(false)


const filteredProducts = computed(() => {
  let filtered = products.value || []

  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    filtered = filtered.filter(p =>
      p && (
        (p.name && p.name.toLowerCase().includes(query))
      )
    )
  }

  return filtered
})

// Total Products - count all products
const totalProducts = computed(() => {
  if (!products.value || products.value.length === 0) return 0
  return products.value.filter(p => p !== null && p !== undefined).length
})

// Total Stock Units - sum of all stock_total from products
const totalStockUnits = computed(() => {
  if (!products.value || products.value.length === 0) return 0
  return products.value.reduce((sum, p) => {
    if (!p) return sum
    const stockTotal = parseInt(p.stock_total || p.totalStock || 0)
    return sum + stockTotal
  }, 0)
})

// Low Stock Count - products with in_stock <= 5
const lowStockCount = computed(() => {
  if (!products.value || products.value.length === 0) return 0
  return products.value.filter(p => {
    if (!p) return false
    const inStock = parseInt(p.in_stock || p.inStock || 0)
    return inStock > 0 && inStock <= 5
  }).length
})

// Total Users Purchased - count unique users who purchased products
const totalUsersPurchased = computed(() => {
  // Method 1: Count users with role='user' (they are the ones who purchase products)
  const users = usersStore.users || []
  const userRoleCount = users.filter(user => user.role === 'user').length
  
  // Method 2: Count financial records with source='registration' (each registration is a purchase)
  const records = financialStore.records || []
  const registrationCount = records.filter(record => 
    record.type === 'income' && record.source === 'registration'
  ).length
  
  // Use the higher of the two counts, or user count if available
  // This ensures we show the most accurate count
  if (userRoleCount > 0) {
    return userRoleCount
  } else if (registrationCount > 0) {
    return registrationCount
  }
  
  // Fallback: Sum total_users from products if stores are not loaded
  if (products.value && products.value.length > 0) {
    const totalUsers = products.value.reduce((sum, p) => {
      if (!p) return sum
      return sum + (parseInt(p.total_users) || 0)
    }, 0)
    return totalUsers
  }
  
  return 0
})

// Top Selling Product - product with highest sold count
const topCategory = computed(() => {
  if (!products.value || products.value.length === 0) {
    return { name: 'N/A', stock: 0 }
  }
  
  // Find product with highest sold count
  let topProduct = null
  let maxSold = 0
  
  products.value.forEach(p => {
    if (!p) return
    const sold = parseInt(p.sold || 0)
    if (sold > maxSold) {
      maxSold = sold
      topProduct = p
    }
  })
  
  if (!topProduct) {
    return { name: 'N/A', stock: 0 }
  }
  
  return {
    name: topProduct.name || 'N/A',
    stock: maxSold
  }
})

const getCategoryColorClass = (category) => {
  const colors = {
    'Laptops': 'bg-purple-100 text-purple-800',
    'Accessories': 'bg-blue-100 text-blue-800',
    'Courses': 'bg-green-100 text-green-800',
    'Electronics': 'bg-yellow-100 text-yellow-800',
    'Office': 'bg-pink-100 text-pink-800'
  }
  return colors[category] || 'bg-gray-100 text-gray-800'
}

// Helper function to check if image has failed
const hasImageFailed = (productId) => {
  return failedImages.value && failedImages.value.has(productId)
}

// Drawer functions
const openAddDrawer = () => {
  editingProduct.value = null
  viewingProduct.value = null
  isViewMode.value = false
  resetForm()
  showDrawer.value = true
}

const closeDrawer = () => {
  showDrawer.value = false
  editingProduct.value = null
  viewingProduct.value = null
  isViewMode.value = false
  resetForm()
}

const resetForm = () => {
  form.name = ''
  form.image = ''
  form.price = 0
  form.inStock = 0
  Object.keys(errors).forEach(key => errors[key] = '')
  // Reset file input
  if (imageFileInput.value) {
    imageFileInput.value.value = ''
  }
}

// Action menu functions
const toggleActionMenu = (productId) => {
  activeActionMenu.value = activeActionMenu.value === productId ? null : productId
}

const handleView = (product) => {
  viewingProduct.value = product
  editingProduct.value = null
  isViewMode.value = true
  form.name = product.name
  form.image = product.image || ''
  form.price = product.price_usd || 0
  form.inStock = product.in_stock || 0
  activeActionMenu.value = null
  showDrawer.value = true
}

const handleEdit = (product) => {
  editingProduct.value = product
  viewingProduct.value = null
  isViewMode.value = false
  form.name = product.name
  form.image = product.image || ''
  form.price = product.price_usd || 0
  form.inStock = product.in_stock || 0
  activeActionMenu.value = null
  showDrawer.value = true
}

const handleDelete = (product) => {
  productToDelete.value = product
  showDeleteDialog.value = true
  activeActionMenu.value = null
}


// Form validation
const validateForm = () => {
  Object.keys(errors).forEach(key => errors[key] = '')
  let hasErrors = false

  if (!form.name.trim()) {
    errors.name = 'Product name is required'
    hasErrors = true
  }

  if (!form.image.trim()) {
    errors.image = 'Product image is required'
    hasErrors = true
  }

  if (!form.price || form.price <= 0) {
    errors.price = 'Price must be greater than 0'
    hasErrors = true
  }

  if (form.inStock < 0) {
    errors.inStock = 'In stock cannot be negative'
    hasErrors = true
  }

  return !hasErrors
}

// Handle image error
const handleImageError = (event) => {
  event.target.style.display = 'none'
}

// Handle product image error in table
const handleProductImageError = (event, productId) => {
  // Hide the image and track the failure
  event.target.style.display = 'none'
  if (failedImages.value) {
    failedImages.value.add(productId)
  }
}

// Handle image file selection
const handleImageFileSelect = (event) => {
  const file = event.target.files[0]
  if (!file) return

  // Validate file type
  if (!file.type.startsWith('image/')) {
    errors.image = 'Please select a valid image file'
    showErrorToast('Invalid File: Please select a valid image file')
    return
  }

  // Validate file size (max 5MB)
  if (file.size > 5 * 1024 * 1024) {
    errors.image = 'Image size must be less than 5MB'
    showErrorToast('File Too Large: Image size must be less than 5MB')
    return
  }

  // Read file as base64
  const reader = new FileReader()
  reader.onload = (e) => {
    form.image = e.target.result
    errors.image = ''
  }
  reader.onerror = () => {
    errors.image = 'Failed to read image file'
    showErrorToast('Error: Failed to read image file')
  }
  reader.readAsDataURL(file)
}

// Clear image
const clearImage = () => {
  form.image = ''
  if (imageFileInput.value) {
    imageFileInput.value.value = ''
  }
  errors.image = ''
}

// Handle form submit
const handleSubmit = () => {
  if (!validateForm()) {
    showErrorToast('Validation Error: Please fix the errors in the form')
    return
  }

  // Show confirmation dialog
  if (editingProduct.value) {
    showEditConfirmDialog.value = true
  } else {
    showAddConfirmDialog.value = true
  }
}

// Confirm Add
const confirmAdd = async () => {
  try {
    // Calculate price KHR from USD
    const priceKHR = Math.round(form.price * 4100)

    const productData = {
      name: form.name,
      image: form.image,
      price_usd: form.price,
      price_khr: priceKHR,
      in_stock: form.inStock,
      added: 0,
      sold: 0,
      damaged: 0,
      status: 'Active',
      total_users: 0
    }

    const newProduct = await productsStore.addProduct(productData)

    // Refresh products list to get the latest data from backend
    await productsStore.init()

    // Create registration report for product create
    try {
      const currentUser = getCurrentUser()
      const reportData = {
        action: 'create',
        target_user: null, // Products don't have target_user
        description: `Product created: ${form.name} - Price: $${form.price.toFixed(2)}, In Stock: ${form.inStock}`
      }
      await reportsStore.addReport(reportData)
    } catch (reportError) {
      // Failed to create registration report
    }

    // Log add history
    addHistory('add', {
      type: 'product',
      itemName: form.name,
      itemId: newProduct.id,
      description: `Product "${form.name}" added`,
      user: 'Admin'
    })
    showAddConfirmDialog.value = false
    closeDrawer()
    success(`${t('productAdded')}: "${form.name}" ${t('productAddedSuccess')}`)
  } catch (error) {
    showAddConfirmDialog.value = false
    showErrorToast('Error: Failed to add product. ' + (error.response?.data?.detail || error.message || 'Please try again.'))
  }
}

// Confirm Edit
const confirmEdit = async () => {
  try {
    // Get old product data for change tracking
    const oldProduct = editingProduct.value
    const changes = {}
    
    if (oldProduct.name !== form.name) {
      changes.name = { old: oldProduct.name || '', new: form.name || '' }
    }
    if (parseFloat(oldProduct.price_usd || 0) !== parseFloat(form.price || 0)) {
      changes.price_usd = { old: String(parseFloat(oldProduct.price_usd || 0).toFixed(2)), new: String(parseFloat(form.price || 0).toFixed(2)) }
    }
    if (parseInt(oldProduct.in_stock || 0) !== parseInt(form.inStock || 0)) {
      changes.in_stock = { old: String(parseInt(oldProduct.in_stock || 0)), new: String(parseInt(form.inStock || 0)) }
    }

    // Calculate price KHR from USD
    const priceKHR = Math.round(form.price * 4100)

    const productData = {
      id: editingProduct.value.id,
      name: form.name,
      image: form.image,
      price_usd: form.price,
      price_khr: priceKHR,
      in_stock: form.inStock,
      // Keep existing values for sold, damaged, added, total_users
      sold: editingProduct.value.sold || 0,
      damaged: editingProduct.value.damaged || 0,
      added: editingProduct.value.added || 0,
      total_users: editingProduct.value.total_users || 0,
      status: editingProduct.value.status || 'Active'
    }

    await productsStore.updateProduct(productData)

    // Refresh products list
    await productsStore.init()

    // Create registration report for product update
    try {
      const currentUser = getCurrentUser()
      const reportData = {
        action: 'update',
        target_user: null, // Products don't have target_user
        changes: changes,
        description: `Product updated: ${form.name}${Object.keys(changes).length > 0 ? ` - Changes: ${Object.keys(changes).join(', ')}` : ''}`
      }
      await reportsStore.addReport(reportData)
    } catch (reportError) {
      // Failed to create registration report
    }

    // Log update history
    addHistory('update', {
      type: 'product',
      itemName: form.name,
      itemId: editingProduct.value.id,
      description: `Product "${form.name}" updated`,
      user: 'Admin'
    })
    showEditConfirmDialog.value = false
    closeDrawer()
    success(`${t('productUpdated')}: "${form.name}" ${t('productUpdatedSuccess')}`)
  } catch (error) {
    showEditConfirmDialog.value = false
    showErrorToast('Error: Failed to update product. ' + (error.response?.data?.detail || error.message))
  }
}

// Confirm Delete
const confirmDelete = async () => {
  try {
    if (productToDelete.value) {
      const productName = productToDelete.value.name
      const productId = productToDelete.value.id

      // Create registration report for product delete (before deletion)
      try {
        const currentUser = getCurrentUser()
        const reportData = {
          action: 'delete',
          target_user: null, // Products don't have target_user
          description: `Product deleted: ${productName} - Price: $${parseFloat(productToDelete.value.price_usd || 0).toFixed(2)}, In Stock: ${productToDelete.value.in_stock || 0}`
        }
        await reportsStore.addReport(reportData)
      } catch (reportError) {
        // Failed to create registration report
      }

      await productsStore.deleteProduct(productId)

      // Refresh products list
      await productsStore.init()

      // Log delete history
      addHistory('delete', {
        type: 'product',
        itemName: productName,
        itemId: productId,
        description: `Product "${productName}" deleted`,
        user: 'Admin'
      })
      showDeleteDialog.value = false
      productToDelete.value = null
      success(`${t('productDeleted')}: "${productName}" ${t('productDeletedSuccess')}`)
    }
  } catch (error) {
    showDeleteDialog.value = false
    showErrorToast('Error: Failed to delete product. ' + (error.response?.data?.detail || error.message))
  }
}

// Stock/Damaged drawer functions
const openAddStockDrawer = (product) => {
  selectedProduct.value = product
  stockDrawerType.value = 'add'
  stockForm.quantity = 1
  stockForm.errors.quantity = ''
  showStockDrawer.value = true
}

const openAddDamagedDrawer = (product) => {
  selectedProduct.value = product
  stockDrawerType.value = 'damaged'
  stockForm.quantity = 1
  stockForm.errors.quantity = ''
  showStockDrawer.value = true
}

const closeStockDrawer = () => {
  showStockDrawer.value = false
  selectedProduct.value = null
  stockForm.quantity = 1
  stockForm.errors.quantity = ''
}

const handleStockSubmit = () => {
  // Validate
  stockForm.errors.quantity = ''

  if (!stockForm.quantity || stockForm.quantity < 1) {
    stockForm.errors.quantity = 'Quantity must be at least 1'
    return
  }

  if (stockDrawerType.value === 'damaged' && stockForm.quantity > selectedProduct.value.inStock) {
    stockForm.errors.quantity = 'Damaged quantity cannot exceed in stock quantity'
    return
  }

  // Show confirmation dialog
  showStockConfirmDialog.value = true
}

const confirmStockAction = async () => {
  try {
    const product = selectedProduct.value

    if (stockDrawerType.value === 'add') {
      // Add stock logic
      const newInStock = product.in_stock + stockForm.quantity
      const newAdded = product.added + stockForm.quantity

      const productData = {
        id: product.id,
        name: product.name,
        image: product.image,
        price_usd: product.price_usd,
        price_khr: product.price_khr,
        in_stock: newInStock,
        added: newAdded,
        sold: product.sold || 0,
        damaged: product.damaged || 0,
        status: product.status || 'Active',
        total_users: product.total_users || 0
      }

      await productsStore.updateProduct(productData)

      // Refresh products list
      await productsStore.init()

      // Log stock history
      addHistory('stock', {
        type: 'product',
        itemName: product.name,
        itemId: product.id,
        description: `${stockForm.quantity} ${stockForm.quantity === 1 ? 'item' : 'items'} added to stock`,
        user: 'Admin'
      })
      success(`${t('stockAdded')}: ${stockForm.quantity} ${stockForm.quantity === 1 ? t('item') : t('items')} ${t('stockAddedSuccess')} "${product.name}" ${t('successfully')}`)
    } else {
      // Add damaged logic
      if (stockForm.quantity > product.in_stock) {
        showErrorToast('Error: Damaged quantity cannot exceed in stock quantity')
        showStockConfirmDialog.value = false
        return
      }

      const newInStock = product.in_stock - stockForm.quantity
      const newDamaged = product.damaged + stockForm.quantity

      const productData = {
        id: product.id,
        name: product.name,
        image: product.image,
        price_usd: product.price_usd,
        price_khr: product.price_khr,
        in_stock: newInStock,
        added: product.added || 0,
        sold: product.sold || 0,
        damaged: newDamaged,
        status: product.status || 'Active',
        total_users: product.total_users || 0
      }

      await productsStore.updateProduct(productData)

      // Refresh products list
      await productsStore.init()

      // Create registration report for damaged items
      try {
        const currentUser = getCurrentUser()
        const reportData = {
          action: 'update',
          target_user: null,
          changes: {
            in_stock: { old: String(product.in_stock || 0), new: String(newInStock) },
            damaged: { old: String(product.damaged || 0), new: String(newDamaged) }
          },
          description: `Damaged items: ${stockForm.quantity} ${stockForm.quantity === 1 ? 'item' : 'items'} marked as damaged for "${product.name}" - Remaining stock: ${newInStock}`
        }
        await reportsStore.addReport(reportData)
      } catch (reportError) {
        // Failed to create registration report
      }

      // Log damaged history
      addHistory('damaged', {
        type: 'product',
        itemName: product.name,
        itemId: product.id,
        description: `${stockForm.quantity} ${stockForm.quantity === 1 ? 'item' : 'items'} marked as damaged`,
        user: 'Admin'
      })
      success(`${t('damagedItemsAdded')}: ${stockForm.quantity} ${stockForm.quantity === 1 ? t('item') : t('items')} ${t('damagedItemsSuccess')} "${product.name}"`)
    }

    showStockConfirmDialog.value = false
    closeStockDrawer()
  } catch (error) {
    showStockConfirmDialog.value = false
    showErrorToast(`Error: Failed to ${stockDrawerType.value === 'add' ? 'add stock' : 'add damaged items'}. ` + (error.response?.data?.detail || error.message))
  }
}

// Toast functions - using useToast composable
// Removed - using useToast composable directly

// Close action menu when clicking outside
const handleClickOutside = (event) => {
  if (!event.target.closest('.relative')) {
    activeActionMenu.value = null
  }
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
})
</script>

<style scoped>
/* Drawer Animation */
.drawer-enter-active,
.drawer-leave-active {
  transition: opacity 0.3s ease;
}

.drawer-enter-active .absolute,
.drawer-leave-active .absolute {
  transition: transform 0.3s ease;
}

.drawer-enter-from,
.drawer-leave-to {
  opacity: 0;
}

.drawer-enter-from .absolute,
.drawer-leave-to .absolute {
  transform: translateX(100%);
}

/* Toast Animation */
.toast-enter-active {
  transition: all 0.3s ease-out;
}

.toast-leave-active {
  transition: all 0.3s ease-in;
}

.toast-enter-from {
  opacity: 0;
  transform: translateX(100%);
}

.toast-leave-to {
  opacity: 0;
  transform: translateX(100%);
}

/* Top Drawer Animation */
.drawer-top-enter-active,
.drawer-top-leave-active {
  transition: opacity 0.3s ease;
}

.drawer-top-enter-active .bg-white,
.drawer-top-leave-active .bg-white {
  transition: transform 0.3s ease, opacity 0.3s ease;
}

.drawer-top-enter-from,
.drawer-top-leave-to {
  opacity: 0;
}

.drawer-top-enter-from .bg-white,
.drawer-top-leave-to .bg-white {
  transform: translateY(-50px);
  opacity: 0;
}
</style>
