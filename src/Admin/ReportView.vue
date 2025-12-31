<template>
  <div
    :class="['admin-font transition-all duration-300 -mt-[74px] -mx-1 sm:-mx-2', isSidebarCollapsed ? 'max-w-full' : 'max-w-7xl']">
    <!-- Summary Cards -->
    <div class="grid grid-cols-4 gap-1 sm:gap-1.5 md:gap-2 mb-1.5 sm:mb-2">
      <!-- Total Operations Card -->
      <div class="bg-white dark:bg-gray-800 rounded-sm shadow p-1.5 sm:p-2 md:p-3 transition-colors duration-300 h-full flex flex-col">
        <div class="flex items-center justify-between flex-1">
          <div class="min-w-0 flex-1">
            <p class="text-xs sm:text-sm md:text-base lg:text-lg font-bold text-gray-800 dark:text-white truncate">{{ totalOperations }}</p>
            <p class="text-[9px] sm:text-[10px] md:text-xs text-gray-600 dark:text-gray-300 mt-0.5 sm:mt-1 truncate">{{ t('totalOperations') || 'Total Operations' }}</p>
          </div>
          <div class="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 lg:w-8 lg:h-8 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center flex-shrink-0 ml-1">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-2.5 w-2.5 sm:h-3 sm:w-3 md:h-3.5 md:w-3.5 lg:h-4 lg:w-4 text-blue-600 dark:text-blue-400" fill="none"
              viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
        </div>
      </div>

      <!-- Today's Operations Card -->
      <div class="bg-white dark:bg-gray-800 rounded-sm shadow p-1.5 sm:p-2 md:p-3 transition-colors duration-300 h-full flex flex-col">
        <div class="flex items-center justify-between flex-1">
          <div class="min-w-0 flex-1">
            <p class="text-xs sm:text-sm md:text-base lg:text-lg font-bold text-gray-800 dark:text-white truncate">{{ todayOperations }}</p>
            <p class="text-[9px] sm:text-[10px] md:text-xs text-gray-600 dark:text-gray-300 mt-0.5 sm:mt-1 truncate">{{ t('todayOperations') || 'Today\'s Operations' }}</p>
          </div>
          <div class="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 lg:w-8 lg:h-8 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center flex-shrink-0 ml-1">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-2.5 w-2.5 sm:h-3 sm:w-3 md:h-3.5 md:w-3.5 lg:h-4 lg:w-4 text-green-600 dark:text-green-400" fill="none"
              viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
        </div>
      </div>

      <!-- Create Operations Card -->
      <div class="bg-white dark:bg-gray-800 rounded-sm shadow p-1.5 sm:p-2 md:p-3 transition-colors duration-300 h-full flex flex-col">
        <div class="flex items-center justify-between flex-1">
          <div class="min-w-0 flex-1">
            <p class="text-xs sm:text-sm md:text-base lg:text-lg font-bold text-gray-800 dark:text-white truncate">{{ createCount }}</p>
            <p class="text-[9px] sm:text-[10px] md:text-xs text-gray-600 dark:text-gray-300 mt-0.5 sm:mt-1 truncate">{{ t('createOperations') || 'Create Operations' }}</p>
          </div>
          <div class="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 lg:w-8 lg:h-8 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center flex-shrink-0 ml-1">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-2.5 w-2.5 sm:h-3 sm:w-3 md:h-3.5 md:w-3.5 lg:h-4 lg:w-4 text-purple-600 dark:text-purple-400" fill="none"
              viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
            </svg>
          </div>
        </div>
      </div>

      <!-- Update Operations Card -->
      <div class="bg-white dark:bg-gray-800 rounded-sm shadow p-1.5 sm:p-2 md:p-3 transition-colors duration-300 h-full flex flex-col">
        <div class="flex items-center justify-between flex-1">
          <div class="min-w-0 flex-1">
            <p class="text-xs sm:text-sm md:text-base lg:text-lg font-bold text-gray-800 dark:text-white truncate">{{ updateCount }}</p>
            <p class="text-[9px] sm:text-[10px] md:text-xs text-gray-600 dark:text-gray-300 mt-0.5 sm:mt-1 truncate">{{ t('updateOperations') || 'Update Operations' }}</p>
          </div>
          <div class="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 lg:w-8 lg:h-8 bg-yellow-100 dark:bg-yellow-900/30 rounded-full flex items-center justify-center flex-shrink-0 ml-1">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-2.5 w-2.5 sm:h-3 sm:w-3 md:h-3.5 md:w-3.5 lg:h-4 lg:w-4 text-yellow-600 dark:text-yellow-400" fill="none"
              viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
          </div>
        </div>
      </div>
    </div>

    <!-- Reports Table -->
    <div class="bg-white dark:bg-gray-800 rounded-sm shadow transition-colors duration-300">
      <!-- Row 1: Header with Export Button -->
      <div class="p-1.5 sm:p-2 border-b border-gray-200 dark:border-gray-700 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2">
        <h3 class="text-base sm:text-lg font-semibold text-gray-800 dark:text-white">{{ t('registrationReports') }}</h3>
        <div class="flex items-center gap-2">
          <button @click="handleExport('csv')"
            class="w-full sm:w-auto px-3 sm:px-4 py-1.5 sm:py-2 bg-green-600 text-white text-xs sm:text-[13px] rounded-sm hover:bg-green-700 transition-colors font-medium flex items-center justify-center gap-1.5 sm:gap-2 touch-target">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 sm:h-5 sm:w-5" fill="none" viewBox="0 0 24 24"
              stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            {{ t('export') || 'Export CSV' }}
          </button>
        </div>
      </div>

      <!-- Row 2: Search with Filter -->
      <div class="p-1.5 sm:p-2 border-b border-gray-200 dark:border-gray-700">
        <div class="flex flex-row gap-1.5 sm:gap-2 md:gap-4 items-center">
          <div class="relative flex-1 min-w-0">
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
          <div class="relative flex-shrink-0">
            <select v-model="selectedAction"
              class="w-auto appearance-none bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-sm px-2 sm:px-3 md:px-4 py-1.5 sm:py-2 pr-6 sm:pr-7 md:pr-8 text-xs sm:text-[13px] focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 dark:text-white">
              <option value="">{{ t('allActions') || 'All Actions' }}</option>
              <option value="create">{{ t('create') || 'Create' }}</option>
              <option value="read">{{ t('read') || 'Read' }}</option>
              <option value="update">{{ t('update') || 'Update' }}</option>
              <option value="delete">{{ t('delete') || 'Delete' }}</option>
            </select>
            <div class="absolute inset-y-0 right-0 flex items-center pr-1.5 sm:pr-2 pointer-events-none">
              <svg class="h-3 w-3 sm:h-3.5 sm:w-3.5 md:h-4 md:w-4 text-gray-400 dark:text-gray-500" fill="none" stroke="currentColor"
                viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      <!-- Row 3: Date Pickers -->
      <div class="p-1.5 sm:p-2 border-b border-gray-200 dark:border-gray-700">
        <div class="flex flex-row gap-1.5 sm:gap-2 md:gap-4 items-center">
          <div class="relative flex-1">
            <label class="block text-[10px] sm:text-xs text-gray-600 dark:text-gray-400 mb-1">{{ t('dateFrom') || 'Date From' }}</label>
            <input v-model="dateFrom" type="date"
              class="w-full appearance-none bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-sm px-2 sm:px-3 md:px-4 py-1.5 sm:py-2 text-xs sm:text-[13px] focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 dark:text-white" />
          </div>
          <div class="relative flex-1">
            <label class="block text-[10px] sm:text-xs text-gray-600 dark:text-gray-400 mb-1">{{ t('dateTo') || 'Date To' }}</label>
            <input v-model="dateTo" type="date"
              class="w-full appearance-none bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-sm px-2 sm:px-3 md:px-4 py-1.5 sm:py-2 text-xs sm:text-[13px] focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 dark:text-white" />
          </div>
        </div>
      </div>

      <!-- Scrollable table container -->
      <div class="overflow-x-auto -mx-1 sm:-mx-2">
        <div class="inline-block min-w-full align-middle sm:px-1 md:px-2">
          <div
            :class="['overflow-y-auto border border-gray-200 dark:border-gray-700 rounded-sm transition-all duration-300', uiStore.isFullscreen ? 'max-h-[540px]' : 'max-h-[407px]']">
            <div v-if="reportsStore.loading" class="p-8 text-center text-sm text-gray-500 dark:text-gray-400">
              {{ t('loading') || 'Loading...' }}
            </div>
            <table v-else class="min-w-full divide-y divide-gray-200 dark:divide-gray-700 table-header-english">
          <thead class="bg-gray-50 dark:bg-gray-700 sticky top-0 z-10">
            <tr>
              <th
                class="px-1 sm:px-2 md:px-3 py-1 sm:py-1.5 md:py-2 text-left text-[9px] sm:text-[10px] font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider border-b dark:border-gray-600">
                No.</th>
              <th
                class="px-1 sm:px-2 md:px-3 py-1 sm:py-1.5 md:py-2 text-left text-[9px] sm:text-[10px] font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider border-b dark:border-gray-600">
                {{ t('action') || 'Action' }}</th>
              <th
                class="px-1 sm:px-2 md:px-3 py-1 sm:py-1.5 md:py-2 text-left text-[9px] sm:text-[10px] font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider border-b dark:border-gray-600">
                {{ t('performedBy') || 'Performed By' }}</th>
              <th
                class="px-1 sm:px-2 md:px-3 py-1 sm:py-1.5 md:py-2 text-left text-[9px] sm:text-[10px] font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider border-b dark:border-gray-600">
                {{ t('targetUser') || 'Target User' }}</th>
              <th
                class="px-1 sm:px-2 md:px-3 py-1 sm:py-1.5 md:py-2 text-left text-[9px] sm:text-[10px] font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider border-b dark:border-gray-600">
                {{ t('dateTime') || 'Date/Time' }}</th>
              <th
                class="px-2 sm:px-3 md:px-4 py-2 sm:py-2.5 md:py-3 text-center text-[10px] sm:text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider border-b dark:border-gray-600">
                {{ t('actions') || 'Actions' }}</th>
            </tr>
          </thead>
          <tbody class="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
            <tr v-if="!reportsStore.loading && filteredReports.length === 0">
              <td colspan="6" class="px-1 sm:px-2 md:px-3 py-2 sm:py-3 md:py-4 text-center text-[10px] sm:text-xs text-gray-500 dark:text-gray-400">
                {{ t('noRecordsFound') || 'No records found' }}
              </td>
            </tr>
            <tr v-for="(report, index) in filteredReports" :key="report.id"
              class="hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
              <td class="px-1 sm:px-2 md:px-3 py-1 sm:py-1.5 md:py-2 whitespace-nowrap text-[10px] sm:text-xs text-gray-700 dark:text-gray-300">{{ index + 1 }}</td>
              <td class="px-2 sm:px-3 md:px-4 py-2 sm:py-2.5 md:py-3 whitespace-nowrap">
                <span class="px-1 sm:px-1.5 py-0.5 text-[9px] sm:text-[10px] font-medium rounded-full" :class="getActionClass(report.action)">
                  {{ getActionText(report.action) }}
                </span>
              </td>
              <td class="px-1 sm:px-2 md:px-3 py-1 sm:py-1.5 md:py-2 whitespace-nowrap text-[10px] sm:text-xs text-gray-700 dark:text-gray-300">
                <div>
                  <div class="font-medium">{{ report.performed_by_username || '-' }}</div>
                  <div class="text-[9px] sm:text-[10px] text-gray-500">{{ report.performed_by_role || '-' }}</div>
                </div>
              </td>
              <td class="px-1 sm:px-2 md:px-3 py-1 sm:py-1.5 md:py-2 whitespace-nowrap text-[10px] sm:text-xs text-gray-700 dark:text-gray-300">
                <div>
                  <div class="font-medium">{{ report.target_user_username_display || report.target_user_username || '-'
                  }}</div>
                  <div class="text-[9px] sm:text-[10px] text-gray-500">{{ report.target_user_phone_display || report.target_user_phone ||
                    '-' }}</div>
                </div>
              </td>
              <td class="px-1 sm:px-2 md:px-3 py-1 sm:py-1.5 md:py-2 whitespace-nowrap text-[10px] sm:text-xs text-gray-700 dark:text-gray-300">{{
                formatDateTime(report.created_at) }}</td>
              <td class="px-1 sm:px-2 md:px-3 py-1 sm:py-1.5 md:py-2 whitespace-nowrap text-[10px] sm:text-xs font-medium text-center">
                <div class="flex items-center justify-center gap-1.5 sm:gap-2">
                  <button @click="handleViewDetails(report)"
                    class="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 transition-colors touch-target"
                    :title="t('viewDetails') || 'View Details'">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-3.5 w-3.5 sm:h-4 sm:w-4" fill="none" viewBox="0 0 24 24"
                      stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                        d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  </button>
                  <button @click="handleDelete(report)"
                    class="text-red-600 dark:text-red-400 hover:text-red-800 dark:hover:text-red-300 transition-colors touch-target"
                    :title="t('delete') || 'Delete'">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-3.5 w-3.5 sm:h-4 sm:w-4" fill="none" viewBox="0 0 24 24"
                      stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                        d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>

    <!-- View Details Drawer -->
    <Transition name="drawer">
      <div v-if="showDetailsDrawer" class="fixed inset-0 bg-black bg-opacity-50 z-50" @click.self="closeDetailsDrawer">
        <div
          class="absolute right-0 top-0 h-full w-full md:w-full md:max-w-lg bg-white dark:bg-gray-800 shadow-2xl overflow-y-auto transition-colors duration-300">
          <div
            class="sticky top-0 bg-white dark:bg-gray-800 text-black dark:text-white px-3 sm:px-4 md:px-6 py-3 sm:py-4 md:py-5 flex items-center justify-between z-10 border-b border-gray-200 dark:border-gray-700">
            <h2 class="text-base sm:text-lg md:text-xl font-bold">{{ t('reportDetails') || 'Report Details' }}</h2>
            <div class="flex items-center gap-2 sm:gap-3">
              <!-- Restore Button (only for delete actions with deleted user) -->
              <button v-if="selectedReport && selectedReport.action === 'delete' && !selectedReport.target_user"
                @click="handleRestore"
                class="px-3 sm:px-4 py-1.5 sm:py-2 bg-green-600 hover:bg-green-700 text-white text-xs sm:text-sm font-medium rounded-sm transition-colors flex items-center gap-1.5 sm:gap-2 touch-target">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24"
                  stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                {{ t('restore') || 'Restore User' }}
              </button>
              <button @click="closeDetailsDrawer"
                class="text-black dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 rounded-sm p-2 transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24"
                  stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>
          <div v-if="selectedReport" class="p-6 space-y-6">
            <!-- Report ID Section -->
            <div class="pb-4 border-b border-gray-200 dark:border-gray-700">
              <label class="block text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
                {{ t('reportId') || 'Report ID' }}
              </label>
              <p class="text-lg font-mono font-semibold text-gray-900 dark:text-white">#{{ selectedReport.id }}</p>
            </div>

            <!-- Action Section -->
            <div>
              <label class="block text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
                {{ t('action') || 'Action' }}
              </label>
              <span class="px-3 py-1.5 text-sm font-medium rounded-full inline-flex items-center gap-2"
                :class="getActionClass(selectedReport.action)">
                <svg v-if="selectedReport.action === 'create'" xmlns="http://www.w3.org/2000/svg" class="h-4 w-4"
                  fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
                </svg>
                <svg v-else-if="selectedReport.action === 'update'" xmlns="http://www.w3.org/2000/svg" class="h-4 w-4"
                  fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
                <svg v-else-if="selectedReport.action === 'delete'" xmlns="http://www.w3.org/2000/svg" class="h-4 w-4"
                  fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
                <svg v-else xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24"
                  stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
                {{ getActionText(selectedReport.action) }}
              </span>
            </div>

            <!-- Performed By Section -->
            <div class="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 space-y-3">
              <label class="block text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                {{ t('performedBy') || 'Performed By' }}
              </label>
              <div class="space-y-2">
                <div class="flex items-center justify-between">
                  <span class="text-sm font-medium text-gray-700 dark:text-gray-300">{{ t('username') || 'Username'
                  }}:</span>
                  <span class="text-sm text-gray-900 dark:text-white font-semibold">{{
                    selectedReport.performed_by_username || '-' }}</span>
                </div>
                <div class="flex items-center justify-between">
                  <span class="text-sm font-medium text-gray-700 dark:text-gray-300">{{ t('role') || 'Role' }}:</span>
                  <span
                    class="px-2 py-1 text-xs font-medium rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300">
                    {{ selectedReport.performed_by_role || '-' }}
                  </span>
                </div>
                <div class="flex items-center justify-between">
                  <span class="text-sm font-medium text-gray-700 dark:text-gray-300">{{ t('userId') || 'User ID'
                  }}:</span>
                  <span class="text-sm font-mono text-gray-600 dark:text-gray-400">{{ selectedReport.performed_by || '-'
                  }}</span>
                </div>
                <div class="flex items-center justify-between">
                  <span class="text-sm font-medium text-gray-700 dark:text-gray-300">{{ t('status') || 'Status'
                  }}:</span>
                  <span class="px-2 py-1 text-xs font-medium rounded-full"
                    :class="getUserStatusClass(selectedReport.performed_by)">
                    {{ getUserStatusText(selectedReport.performed_by) }}
                  </span>
                </div>
              </div>
            </div>

            <!-- Target User Section -->
            <div class="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 space-y-3">
              <label class="block text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                {{ t('targetUser') || 'Target User' }}
              </label>
              <div class="space-y-2">
                <div class="flex items-center justify-between">
                  <span class="text-sm font-medium text-gray-700 dark:text-gray-300">{{ t('username') || 'Username'
                  }}:</span>
                  <span class="text-sm text-gray-900 dark:text-white font-semibold">{{
                    selectedReport.target_user_username_display || selectedReport.target_user_username || '-' }}</span>
                </div>
                <div class="flex items-center justify-between">
                  <span class="text-sm font-medium text-gray-700 dark:text-gray-300">{{ t('phone') || 'Phone' }}:</span>
                  <span class="text-sm text-gray-900 dark:text-white font-mono">{{
                    selectedReport.target_user_phone_display || selectedReport.target_user_phone || '-' }}</span>
                </div>
                <div class="flex items-center justify-between">
                  <span class="text-sm font-medium text-gray-700 dark:text-gray-300">{{ t('userId') || 'User ID'
                  }}:</span>
                  <span class="text-sm font-mono text-gray-600 dark:text-gray-400">{{ selectedReport.target_user || '-'
                  }}</span>
                </div>
                <div class="flex items-center justify-between">
                  <span class="text-sm font-medium text-gray-700 dark:text-gray-300">{{ t('status') || 'Status'
                  }}:</span>
                  <span class="px-2 py-1 text-xs font-medium rounded-full"
                    :class="getUserStatusClass(selectedReport.target_user, selectedReport.target_user_username)">
                    {{ getUserStatusText(selectedReport.target_user, selectedReport.target_user_username) }}
                  </span>
                </div>
              </div>
            </div>

            <!-- Changes Section -->
            <div>
              <label class="block text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3">
                {{ t('changes') || 'Changes' }}
              </label>
              <div v-if="selectedReport.changes && Object.keys(selectedReport.changes).length > 0"
                class="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 space-y-3">
                <div v-for="(change, field) in selectedReport.changes" :key="field"
                  class="border-l-4 border-blue-500 pl-3 py-2">
                  <div class="flex items-center gap-2 mb-1">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-gray-500 dark:text-gray-400" fill="none"
                      viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                        d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
                    </svg>
                    <span class="text-sm font-semibold text-gray-900 dark:text-white">{{ getFieldLabel(field) }}</span>
                  </div>
                  <div class="flex items-center gap-3 text-sm">
                    <div class="flex-1">
                      <span class="text-xs text-gray-500 dark:text-gray-400 block mb-1">{{ t('oldValue') || 'Old Value'
                      }}</span>
                      <span class="text-red-600 dark:text-red-400 line-through font-medium">{{ change.old || '-'
                      }}</span>
                    </div>
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-gray-400 dark:text-gray-500" fill="none"
                      viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                        d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                    <div class="flex-1">
                      <span class="text-xs text-gray-500 dark:text-gray-400 block mb-1">{{ t('newValue') || 'New Value'
                      }}</span>
                      <span class="text-green-600 dark:text-green-400 font-medium">{{ change.new || '-' }}</span>
                    </div>
                  </div>
                </div>
              </div>
              <div v-else class="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 text-center">
                <p class="text-sm text-gray-500 dark:text-gray-400 italic">{{ t('noChanges') || 'No changes recorded' }}
                </p>
              </div>
            </div>

            <!-- Description Section -->
            <div>
              <label class="block text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3">
                {{ t('description') || 'Description' }}
              </label>
              <div v-if="selectedReport.description" class="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                <p class="text-sm text-gray-900 dark:text-white whitespace-pre-wrap">{{ selectedReport.description }}
                </p>
              </div>
              <div v-else class="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 text-center">
                <p class="text-sm text-gray-500 dark:text-gray-400 italic">{{ t('noDescription') }}</p>
              </div>
            </div>

            <!-- Related Data Section (for delete actions) -->
            <div v-if="selectedReport.action === 'delete'" class="pt-4 border-t border-gray-200 dark:border-gray-700">
              <label class="block text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3">
                {{ t('relatedData') || 'Related Data' }}
              </label>
              <div class="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 space-y-3">
                <div v-if="!selectedReport.target_user" class="space-y-2">
                  <div class="flex items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-red-500" fill="none" viewBox="0 0 24 24"
                      stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                        d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                    <span class="text-sm font-semibold text-gray-900 dark:text-white">{{ t('deletedUser') }}</span>
                  </div>
                  <div class="pl-7 space-y-1 text-sm">
                    <p class="text-gray-700 dark:text-gray-300">
                      <span class="font-medium">{{ t('username') || 'Username' }}:</span>
                      <span class="ml-2">{{ selectedReport.target_user_username_display ||
                        selectedReport.target_user_username || '-' }}</span>
                    </p>
                    <p class="text-gray-700 dark:text-gray-300">
                      <span class="font-medium">{{ t('phone') || 'Phone' }}:</span>
                      <span class="ml-2 font-mono">{{ selectedReport.target_user_phone_display ||
                        selectedReport.target_user_phone || '-' }}</span>
                    </p>
                    <p class="text-gray-700 dark:text-gray-300">
                      <span class="font-medium">{{ t('deletedOn') || 'Deleted On' }}:</span>
                      <span class="ml-2">{{ formatDateTime(selectedReport.created_at) }}</span>
                    </p>
                  </div>
                  <div v-if="canRestore"
                    class="mt-3 p-3 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-sm">
                    <p class="text-sm text-green-800 dark:text-green-300 flex items-center gap-2">
                      <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24"
                        stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                          d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      {{ t('canRestore') || 'This user can be restored. Click the Restore button above.' }}
                    </p>
                  </div>
                  <div v-else-if="selectedReport.target_user_username || selectedReport.target_user_phone"
                    class="mt-3 p-3 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-sm">
                    <p class="text-sm text-yellow-800 dark:text-yellow-300 flex items-center gap-2">
                      <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24"
                        stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                          d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                      </svg>
                      {{ t('cannotRestore') || 'User may already exist or insufficient data to restore.' }}
                    </p>
                  </div>
                </div>
                <div v-else
                  class="p-3 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-sm">
                  <p class="text-sm text-blue-800 dark:text-blue-300 flex items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24"
                      stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {{ t('userStillExists') || 'User still exists in the system.' }}
                  </p>
                </div>
              </div>
            </div>

            <!-- Date/Time Section -->
            <div class="pt-4 border-t border-gray-200 dark:border-gray-700">
              <label class="block text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
                {{ t('dateTime') || 'Date/Time' }}
              </label>
              <div class="flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-gray-400 dark:text-gray-500" fill="none"
                  viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p class="text-sm font-medium text-gray-900 dark:text-white">{{
                  formatDateTime(selectedReport.created_at) }}</p>
              </div>
              <p class="text-xs text-gray-500 dark:text-gray-400 mt-1">{{ formatRelativeTime(selectedReport.created_at)
              }}</p>
            </div>
          </div>
        </div>
      </div>
    </Transition>

    <!-- Confirmation Dialogs -->
    <ConfirmationDialog :show="showDeleteDialog" type="delete" :title="t('confirmDelete')"
      :message="`${t('confirmDeleteMessage')} ${t('report') || 'report'}: ${reportToDelete?.id || ''}`"
      :confirm-text="t('delete')" :cancel-text="t('cancel')" @confirm="confirmDelete"
      @cancel="showDeleteDialog = false" />

    <ConfirmationDialog :show="showRestoreDialog" type="info" :title="t('confirmRestore') || 'Restore User'"
      :message="`${t('confirmRestoreMessage') || 'Are you sure you want to restore this user?'} ${selectedReport?.target_user_username_display || selectedReport?.target_user_username || selectedReport?.target_user_phone || ''}`"
      :confirm-text="t('restore') || 'Restore'" :cancel-text="t('cancel')" @confirm="confirmRestore"
      @cancel="showRestoreDialog = false" />
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useI18n } from '../composables/useI18n'
import { useToast } from '../composables/useToast'
import ConfirmationDialog from './ConfirmationDialog.vue'
import { useUIStore } from '../stores/ui'
import { useReportsStore } from '../stores/reports'

const uiStore = useUIStore()
const reportsStore = useReportsStore()
const { success, error: showError } = useToast()

const isSidebarCollapsed = computed(() => uiStore.isSidebarCollapsed)
const { t } = useI18n()

// State
const searchQuery = ref('')
const selectedAction = ref('')
const dateFrom = ref('')
const dateTo = ref('')
const showDetailsDrawer = ref(false)
const selectedReport = ref(null)
const showDeleteDialog = ref(false)
const reportToDelete = ref(null)
const showRestoreDialog = ref(false)

// Computed
const reports = computed(() => reportsStore.reports || [])

const filteredReports = computed(() => {
  let filtered = [...reports.value]

  // Filter by search query
  if (searchQuery.value && searchQuery.value.trim() !== '') {
    const query = searchQuery.value.toLowerCase().trim()
    filtered = filtered.filter(r => {
      return (
        (r.target_user_username_display || r.target_user_username || '').toLowerCase().includes(query) ||
        (r.target_user_phone_display || r.target_user_phone || '').toLowerCase().includes(query) ||
        (r.description || '').toLowerCase().includes(query) ||
        (r.performed_by_username || '').toLowerCase().includes(query)
      )
    })
  }

  // Filter by action
  if (selectedAction.value && selectedAction.value !== '') {
    filtered = filtered.filter(r => r.action === selectedAction.value)
  }

  // Filter by date range
  if (dateFrom.value) {
    const fromDate = new Date(dateFrom.value)
    filtered = filtered.filter(r => {
      const reportDate = new Date(r.created_at)
      return reportDate >= fromDate
    })
  }

  if (dateTo.value) {
    const toDate = new Date(dateTo.value)
    toDate.setHours(23, 59, 59, 999) // End of day
    filtered = filtered.filter(r => {
      const reportDate = new Date(r.created_at)
      return reportDate <= toDate
    })
  }

  return filtered
})

const totalOperations = computed(() => reports.value.length)
const todayOperations = computed(() => {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  return reports.value.filter(r => {
    const reportDate = new Date(r.created_at)
    reportDate.setHours(0, 0, 0, 0)
    return reportDate.getTime() === today.getTime()
  }).length
})
const createCount = computed(() => reports.value.filter(r => r.action === 'create').length)
const updateCount = computed(() => reports.value.filter(r => r.action === 'update').length)

// Methods
const getActionText = (action) => {
  const actionMap = {
    'create': t('create') || 'Create',
    'read': t('read') || 'Read',
    'update': t('update') || 'Update',
    'delete': t('delete') || 'Delete'
  }
  return actionMap[action] || action
}

const getActionClass = (action) => {
  const classMap = {
    'create': 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300',
    'read': 'bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300',
    'update': 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-300',
    'delete': 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300'
  }
  return classMap[action] || 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-300'
}

const formatDateTime = (dateString) => {
  if (!dateString) return '-'
  const date = new Date(dateString)
  return date.toLocaleString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true
  })
}

const formatRelativeTime = (dateString) => {
  if (!dateString) return '-'
  const date = new Date(dateString)
  const now = new Date()
  const diffInSeconds = Math.floor((now - date) / 1000)

  if (diffInSeconds < 60) {
    return diffInSeconds <= 1 ? (t('justNow') || 'Just now') : `${diffInSeconds} ${t('secondsAgo') || 'seconds ago'}`
  }

  const diffInMinutes = Math.floor(diffInSeconds / 60)
  if (diffInMinutes < 60) {
    return diffInMinutes === 1 ? (t('minuteAgo') || '1 minute ago') : `${diffInMinutes} ${t('minutesAgo') || 'minutes ago'}`
  }

  const diffInHours = Math.floor(diffInMinutes / 60)
  if (diffInHours < 24) {
    return diffInHours === 1 ? (t('hourAgo') || '1 hour ago') : `${diffInHours} ${t('hoursAgo') || 'hours ago'}`
  }

  const diffInDays = Math.floor(diffInHours / 24)
  if (diffInDays < 30) {
    return diffInDays === 1 ? (t('dayAgo') || '1 day ago') : `${diffInDays} ${t('daysAgo') || 'days ago'}`
  }

  const diffInMonths = Math.floor(diffInDays / 30)
  if (diffInMonths < 12) {
    return diffInMonths === 1 ? (t('monthAgo') || '1 month ago') : `${diffInMonths} ${t('monthsAgo') || 'months ago'}`
  }

  const diffInYears = Math.floor(diffInDays / 365)
  return diffInYears === 1 ? (t('yearAgo') || '1 year ago') : `${diffInYears} ${t('yearsAgo') || 'years ago'}`
}

const getUserStatusText = (userId, username = null) => {
  if (userId) {
    return t('active') || 'Active'
  }
  if (username) {
    return t('deleted') || 'Deleted'
  }
  return t('notApplicable') || 'N/A'
}

const getUserStatusClass = (userId, username = null) => {
  if (userId) {
    return 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300'
  }
  if (username) {
    return 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300'
  }
  return 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-300'
}

const getFieldLabel = (fieldName) => {
  const fieldMap = {
    'username': t('username') || 'Username',
    'phone': t('phone') || 'Phone Number',
    'role': t('role') || 'Role',
    'discount_percentage': t('discountPercentage') || 'Discount Percentage',
    'is_active': t('isActive') || 'Is Active',
    'password': t('password') || 'Password',
    'name': t('name') || 'Name',
    'price_usd': t('priceUsd') || 'Price (USD)',
    'price_khr': t('priceKhr') || 'Price (KHR)',
    'in_stock': t('inStock') || 'In Stock',
    'added': t('added') || 'Added',
    'sold': t('sold') || 'Sold',
    'damaged': t('damaged') || 'Damaged Items',
    'status': t('status') || 'Status',
    'total_users': t('totalUsers') || 'Total Users',
    'stock_total': t('stockTotal') || 'Stock Total',
    'address': t('address') || 'Address',
    'date_joined': t('dateJoined') || 'Date Joined',
    'last_login': t('lastLogin') || 'Last Login'
  }

  // If field name has underscores, convert to title case
  if (!fieldMap[fieldName]) {
    return fieldName
      .split('_')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ')
  }

  return fieldMap[fieldName] || fieldName
}

const handleViewDetails = (report) => {
  selectedReport.value = report
  showDetailsDrawer.value = true
}

const closeDetailsDrawer = () => {
  showDetailsDrawer.value = false
  selectedReport.value = null
}

const handleDelete = (report) => {
  reportToDelete.value = report
  showDeleteDialog.value = true
}

const confirmDelete = async () => {
  if (reportToDelete.value) {
    try {
      await reportsStore.deleteReport(reportToDelete.value.id)
      success(`${t('reportDeleted') || 'Report deleted'} successfully`)
      showDeleteDialog.value = false
      reportToDelete.value = null
    } catch (error) {
      showError('Failed to delete report: ' + (error.response?.data?.detail || error.message))
      showDeleteDialog.value = false
    }
  }
}

// Restore functionality
const canRestore = computed(() => {
  if (!selectedReport.value) return false
  return selectedReport.value.action === 'delete' &&
    !selectedReport.value.target_user &&
    (selectedReport.value.target_user_username || selectedReport.value.target_user_phone)
})

const handleRestore = () => {
  if (canRestore.value) {
    showRestoreDialog.value = true
  }
}

const confirmRestore = async () => {
  if (!selectedReport.value) return

  try {
    const response = await reportsStore.restoreUser(selectedReport.value.id)
    success(`${t('userRestored') || 'User restored'} successfully. ${t('password') || 'Password'}: ${response.password || 'N/A'}`)
    showRestoreDialog.value = false
    // Refresh reports to show the new restore report
    await reportsStore.init()
    // Optionally close the drawer or keep it open to show the new restore report
  } catch (error) {
    showError('Failed to restore user: ' + (error.response?.data?.detail || error.message))
    showRestoreDialog.value = false
  }
}

const handleExport = async (format = 'csv') => {
  try {
    // Use filteredReports directly for export (already filtered by search, action, dates)
    // This ensures the exported data matches what the user sees in the table

    if (format === 'csv') {
      // Create CSV content
      const headers = ['No.', 'Action', 'Performed By', 'Performed By Role', 'Target User', 'Target Phone', 'Changes', 'Description', 'Date/Time']
      const rows = filteredReports.value.map((report, index) => [
        index + 1,
        report.action,
        report.performed_by_username || '',
        report.performed_by_role || '',
        report.target_user_username_display || report.target_user_username || '',
        report.target_user_phone_display || report.target_user_phone || '',
        JSON.stringify(report.changes || {}),
        report.description || '',
        formatDateTime(report.created_at)
      ])

      const csvContent = [
        headers.join(','),
        ...rows.map(row => row.map(cell => `"${String(cell).replace(/"/g, '""')}"`).join(','))
      ].join('\n')

      // Download CSV
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
      const link = document.createElement('a')
      const url = URL.createObjectURL(blob)
      link.setAttribute('href', url)
      link.setAttribute('download', `registration_reports_${new Date().toISOString().split('T')[0]}.csv`)
      link.style.visibility = 'hidden'
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)

      success(`${t('exported') || 'Exported'} CSV successfully`)
    } else {
      // JSON export
      const jsonContent = JSON.stringify(filteredReports.value, null, 2)
      const blob = new Blob([jsonContent], { type: 'application/json' })
      const link = document.createElement('a')
      const url = URL.createObjectURL(blob)
      link.setAttribute('href', url)
      link.setAttribute('download', `registration_reports_${new Date().toISOString().split('T')[0]}.json`)
      link.style.visibility = 'hidden'
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)

      success(`${t('exported') || 'Exported'} JSON successfully`)
    }
  } catch (error) {
    showError('Failed to export reports: ' + (error.response?.data?.detail || error.message))
  }
}

// Initialize on mount
onMounted(async () => {
  try {
    await reportsStore.init()
  } catch (error) {
    // Failed to load reports
  }
})

// Watch filters and reload data
watch([selectedAction, dateFrom, dateTo], async () => {
  const params = {}
  if (selectedAction.value) params.action = selectedAction.value
  if (dateFrom.value) params.date_from = dateFrom.value
  if (dateTo.value) params.date_to = dateTo.value

  try {
    await reportsStore.init(params)
  } catch (error) {
    // Failed to reload reports
  }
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
</style>