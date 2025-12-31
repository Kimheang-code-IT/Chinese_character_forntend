<template>
  <div :class="['admin-font transition-all duration-300 -mt-[74px] -mx-1 sm:-mx-2', isSidebarCollapsed ? 'max-w-full' : 'max-w-7xl']">
    <!-- Summary Cards -->
    <div class="grid grid-cols-4 gap-1 sm:gap-1.5 md:gap-2 mb-1.5 sm:mb-2">
      <!-- Total Users Card -->
      <div class="bg-white dark:bg-gray-800 rounded-sm shadow p-1.5 sm:p-2 md:p-3 transition-colors duration-300 h-full flex flex-col">
        <div class="flex items-center justify-between flex-1">
          <div class="min-w-0 flex-1">
            <p class="text-xs sm:text-sm md:text-base lg:text-lg font-bold text-gray-800 dark:text-white truncate">{{ totalUsers }}</p>
            <p class="text-[9px] sm:text-[10px] md:text-xs text-gray-600 dark:text-gray-300 mt-0.5 sm:mt-1 truncate">{{ t('totalUsers') }}</p>
          </div>
          <div class="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 lg:w-8 lg:h-8 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center flex-shrink-0 ml-1">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-2.5 w-2.5 sm:h-3 sm:w-3 md:h-3.5 md:w-3.5 lg:h-4 lg:w-4 text-blue-600 dark:text-blue-400" fill="none" viewBox="0 0 24 24"
              stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
          </div>
        </div>
      </div>

      <!-- Active Users Card -->
      <div class="bg-white dark:bg-gray-800 rounded-sm shadow p-1.5 sm:p-2 md:p-3 transition-colors duration-300 h-full flex flex-col">
        <div class="flex items-center justify-between flex-1">
          <div class="min-w-0 flex-1">
            <p class="text-xs sm:text-sm md:text-base lg:text-lg font-bold text-gray-800 dark:text-white truncate">{{ activeUsers }}</p>
            <p class="text-[9px] sm:text-[10px] md:text-xs text-gray-600 dark:text-gray-300 mt-0.5 sm:mt-1 truncate">{{ t('activeUsers') }}</p>
            <p class="text-[9px] sm:text-[10px] text-gray-500 dark:text-gray-400 mt-0.5 sm:mt-1 truncate">{{ t('last24Hours') }}</p>
          </div>
          <div class="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 lg:w-8 lg:h-8 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center flex-shrink-0 ml-1">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-2.5 w-2.5 sm:h-3 sm:w-3 md:h-3.5 md:w-3.5 lg:h-4 lg:w-4 text-green-600 dark:text-green-400" fill="none" viewBox="0 0 24 24"
              stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
        </div>
      </div>

      <!-- Regular Users Card -->
      <div class="bg-white dark:bg-gray-800 rounded-sm shadow p-1.5 sm:p-2 md:p-3 transition-colors duration-300 h-full flex flex-col">
        <div class="flex items-center justify-between flex-1">
          <div class="min-w-0 flex-1">
            <p class="text-xs sm:text-sm md:text-base lg:text-lg font-bold text-gray-800 dark:text-white truncate">{{ regularUsers }}</p>
            <p class="text-[9px] sm:text-[10px] md:text-xs text-gray-600 dark:text-gray-300 mt-0.5 sm:mt-1 truncate">{{ t('regularUsers') || 'Regular Users' }}</p>
            <p class="text-[9px] sm:text-[10px] text-gray-500 dark:text-gray-400 mt-0.5 sm:mt-1 truncate">{{ regularUsersPercentage }}% {{ t('ofTotal') }}</p>
          </div>
          <div class="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 lg:w-8 lg:h-8 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center flex-shrink-0 ml-1">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-2.5 w-2.5 sm:h-3 sm:w-3 md:h-3.5 md:w-3.5 lg:h-4 lg:w-4 text-purple-600 dark:text-purple-400" fill="none" viewBox="0 0 24 24"
              stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
          </div>
        </div>
      </div>

      <!-- New Users This Month Card -->
      <div class="bg-white dark:bg-gray-800 rounded-sm shadow p-1.5 sm:p-2 md:p-3 transition-colors duration-300 h-full flex flex-col">
        <div class="flex items-center justify-between flex-1">
          <div class="min-w-0 flex-1">
            <p class="text-xs sm:text-sm md:text-base lg:text-lg font-bold text-gray-800 dark:text-white truncate">{{ newUsersThisMonth }}</p>
            <p class="text-[9px] sm:text-[10px] md:text-xs text-gray-600 dark:text-gray-300 mt-0.5 sm:mt-1 truncate">{{ t('newUsersThisMonth') || 'New This Month' }}</p>
            <p class="text-[9px] sm:text-[10px] text-gray-500 dark:text-gray-400 mt-0.5 sm:mt-1 truncate">{{ t('last30Days') || 'Last 30 days' }}</p>
          </div>
          <div class="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 lg:w-8 lg:h-8 bg-pink-100 dark:bg-pink-900/30 rounded-full flex items-center justify-center flex-shrink-0 ml-1">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-2.5 w-2.5 sm:h-3 sm:w-3 md:h-3.5 md:w-3.5 lg:h-4 lg:w-4 text-pink-600 dark:text-pink-400" fill="none" viewBox="0 0 24 24"
              stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
            </svg>
          </div>
        </div>
      </div>
    </div>

      <!-- Users Table -->
      <div class="bg-white dark:bg-gray-800 rounded-sm shadow transition-colors duration-300">
        <!-- Search Bar -->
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
              <input v-model="searchQuery" type="text" :placeholder="t('searchByUsernameOrPhone')"
                class="w-full pl-7 sm:pl-8 md:pl-10 pr-2 sm:pr-3 md:pr-4 py-1.5 sm:py-2 text-xs sm:text-[13px] border border-gray-300 dark:border-gray-600 rounded-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder:text-xs sm:placeholder:text-[13px]" />
            </div>
          </div>
        </div>
        <!-- Scrollable table container with sticky header -->
        <div class="overflow-x-auto -mx-1 sm:-mx-2">
          <div class="inline-block min-w-full align-middle sm:px-1 md:px-2">
            <div
              :class="['overflow-y-auto border border-gray-200 dark:border-gray-700 rounded-sm transition-all duration-300', uiStore.isFullscreen ? 'max-h-[540px]' : 'max-h-[407px]']">
              <div v-if="loading" class="p-8 text-center text-sm text-gray-500 dark:text-gray-400">
                {{ t('loading') || 'Loading...' }}
              </div>
              <table v-else class="min-w-full divide-y divide-gray-200 dark:divide-gray-700 table-header-english">
            <!-- Sticky Header -->
            <thead class="bg-gray-50 dark:bg-gray-700 sticky top-0 z-10">
              <tr>
                <th
                  class="px-1 sm:px-2 md:px-3 py-1 sm:py-1.5 md:py-2 text-left text-[9px] sm:text-[10px] font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider border-b dark:border-gray-600">
                  No.</th>
                <th
                  class="px-1 sm:px-2 md:px-3 py-1 sm:py-1.5 md:py-2 text-left text-[9px] sm:text-[10px] font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider border-b dark:border-gray-600">
                  Username</th>
                <th
                  class="px-1 sm:px-2 md:px-3 py-1 sm:py-1.5 md:py-2 text-left text-[9px] sm:text-[10px] font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider border-b dark:border-gray-600">
                  Phone</th>
                <th
                  class="px-1 sm:px-2 md:px-3 py-1 sm:py-1.5 md:py-2 text-left text-[9px] sm:text-[10px] font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider border-b dark:border-gray-600">
                  Password</th>
                <th
                  class="px-1 sm:px-2 md:px-3 py-1 sm:py-1.5 md:py-2 text-left text-[9px] sm:text-[10px] font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider border-b dark:border-gray-600">
                  Role</th>
                <th
                  class="px-1 sm:px-2 md:px-3 py-1 sm:py-1.5 md:py-2 text-left text-[9px] sm:text-[10px] font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider border-b dark:border-gray-600">
                  Discount %</th>
                <th
                  class="px-1 sm:px-2 md:px-3 py-1 sm:py-1.5 md:py-2 text-left text-[9px] sm:text-[10px] font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider border-b dark:border-gray-600">
                  Date Joined</th>
                <th
                  class="px-1 sm:px-2 md:px-3 py-1 sm:py-1.5 md:py-2 text-left text-[9px] sm:text-[10px] font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider border-b dark:border-gray-600">
                  Actions</th>
              </tr>
            </thead>
            <tbody class="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
              <tr v-if="!loading && filteredUsers.length === 0">
                <td colspan="7" class="px-1 sm:px-2 md:px-3 py-2 sm:py-3 md:py-4 text-center text-[10px] sm:text-xs text-gray-500 dark:text-gray-400">
                  {{ t('noRecordsFound') || 'No records found' }}
                </td>
              </tr>
              <tr v-for="(user, index) in filteredUsers" :key="user.id"
                class="hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                <td class="px-1 sm:px-2 md:px-3 py-1 sm:py-1.5 md:py-2 whitespace-nowrap text-[10px] sm:text-xs text-gray-700 dark:text-gray-300">{{ index + 1 }}</td>
                <td class="px-1 sm:px-2 md:px-3 py-1 sm:py-1.5 md:py-2 text-[10px] sm:text-xs">
                  <div class="font-medium text-gray-900 dark:text-white">{{ user.username || '-' }}</div>
                </td>
                <td class="px-1 sm:px-2 md:px-3 py-1 sm:py-1.5 md:py-2 whitespace-nowrap text-[10px] sm:text-xs text-gray-700 dark:text-gray-300">{{ user.phone || '-' }}
                </td>
                <td class="px-1 sm:px-2 md:px-3 py-1 sm:py-1.5 md:py-2 whitespace-nowrap text-[10px] sm:text-xs text-gray-700 dark:text-gray-300">
                  <div class="flex items-center gap-1.5 sm:gap-2">
                    <span class="font-mono text-[9px] sm:text-[10px]">{{ showPassword[user.id] ? (passwordCache[user.id] || user.password || t('notAvailable')) : '********' }}</span>
                    <button @click="togglePasswordVisibility(user.id)"
                      class="text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 transition-colors touch-target"
                      :title="showPassword[user.id] ? t('hidePassword') : (user.password ? t('showPassword') : t('passwordNotSet'))">
                      <svg v-if="!showPassword[user.id]" xmlns="http://www.w3.org/2000/svg" class="h-2.5 w-2.5 sm:h-3 sm:w-3" fill="none"
                        viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                          d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                          d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                      <svg v-else xmlns="http://www.w3.org/2000/svg" class="h-2.5 w-2.5 sm:h-3 sm:w-3" fill="none" viewBox="0 0 24 24"
                        stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                          d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                      </svg>
                    </button>
                  </div>
                </td>
                <td class="px-1 sm:px-2 md:px-3 py-1 sm:py-1.5 md:py-2 whitespace-nowrap text-[10px] sm:text-xs">
                  <span class="px-1 sm:px-1.5 py-0.5 text-[9px] sm:text-[10px] font-medium rounded-full"
                    :class="user.role === 'admin' ? 'bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-300' : user.role === 'employee' ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300' : 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300'">
                    {{ user.role === 'admin' ? t('admin') : user.role === 'employee' ? (t('employee') || 'Employee') : t('user') }}
                  </span>
                </td>
                <td class="px-1 sm:px-2 md:px-3 py-1 sm:py-1.5 md:py-2 whitespace-nowrap text-[10px] sm:text-xs text-gray-700 dark:text-gray-300">
                  {{ user.discount_percentage || '0.00' }}%
                </td>
                <td class="px-1 sm:px-2 md:px-3 py-1 sm:py-1.5 md:py-2 whitespace-nowrap text-[10px] sm:text-xs text-gray-700 dark:text-gray-300">
                  {{ formatDate(user.date_joined) || '-' }}
                </td>
                <td class="px-1 sm:px-2 md:px-3 py-1 sm:py-1.5 md:py-2 whitespace-nowrap text-[10px] sm:text-xs font-medium">
                  <div class="flex items-center gap-1.5 sm:gap-2">
                    <div class="relative">
                      <button @click="toggleActionMenu(user.id)"
                        class="text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 transition-colors touch-target"
                        title="Actions">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-3.5 w-3.5 sm:h-4 sm:w-4" fill="currentColor" viewBox="0 0 24 24">
                          <path
                            d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z" />
                        </svg>
                      </button>

                      <!-- Dropdown Menu -->
                      <div v-if="activeActionMenu === user.id"
                        class="absolute right-0 mt-2 w-36 sm:w-40 md:w-48 bg-white dark:bg-gray-800 rounded-sm shadow-lg border border-gray-200 dark:border-gray-700 py-1 z-50">
                        <button v-if="!(isEmployee && (user.role === 'admin' || user.role === 'employee'))" @click="handleEdit(user)"
                          class="w-full text-left px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors flex items-center gap-1.5 sm:gap-2 touch-target">
                          <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3 sm:h-4 sm:w-4" fill="none" viewBox="0 0 24 24"
                            stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                              d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                          {{ t('edit') }}
                        </button>
                        <button @click="handleViewInvoice(user)"
                          class="w-full text-left px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors flex items-center gap-1.5 sm:gap-2 touch-target">
                          <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3 sm:h-4 sm:w-4" fill="none" viewBox="0 0 24 24"
                            stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                              d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                          </svg>
                          {{ t('invoice') || 'Invoice' }}
                        </button>
                        <button @click="handleDelete(user)"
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
                  </div>
                </td>
              </tr>
            </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      <!-- Add/Edit User Drawer -->
      <Transition name="drawer">
        <div v-if="showDrawer" class="fixed inset-0 bg-black bg-opacity-50 z-50" @click.self="closeDrawer">
          <div
            class="absolute right-0 top-0 h-full w-full md:w-full md:max-w-lg bg-white dark:bg-gray-800 shadow-2xl overflow-y-auto transition-colors duration-300">
            <!-- Header -->
            <div
              class="sticky top-0 bg-gradient-to-r from-blue-600 to-blue-700 dark:from-blue-800 dark:to-blue-900 text-white px-3 sm:px-4 md:px-6 py-3 sm:py-4 flex items-center justify-between z-10 shadow-lg">
              <div class="flex items-center gap-2 sm:gap-3">
                <div class="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6 text-white" fill="none" viewBox="0 0 24 24"
                    stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <div>
                  <h2 class="text-base sm:text-lg md:text-xl font-bold text-white">
                    {{ isEditMode ? t('editUser') : t('addUser') }}
                  </h2>
                  <p class="text-[10px] sm:text-xs text-blue-100 mt-0.5">
                    {{ isEditMode ? t('updateUserInformation') : t('addNewUserToSystem') }}
                  </p>
                </div>
              </div>
              <button @click="closeDrawer" class="text-white hover:bg-white/20 rounded-lg p-1.5 sm:p-2 transition-colors touch-target">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 sm:h-6 sm:w-6" fill="none" viewBox="0 0 24 24"
                  stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <!-- Form Content -->
            <form @submit.prevent="handleSubmit" class="p-3 sm:p-4 md:p-6 space-y-4 sm:space-y-6">
              <!-- Basic Information Section -->
              <div class="space-y-3 sm:space-y-4">
                <h3
                  class="text-xs sm:text-sm font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wide flex items-center gap-1.5 sm:gap-2">
                  <div class="w-0.5 sm:w-1 h-3 sm:h-4 bg-blue-600 rounded"></div>
                  Basic Information
                </h3>

                <!-- Username Field -->
                <div>
                  <label for="username" class="block text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 sm:mb-2">
                    {{ t('username') || 'Username' }} <span class="text-red-500">*</span>
                  </label>
                  <input id="username" v-model="form.username" type="text" required
                    :placeholder="t('username') || 'Username'"
                    class="w-full px-3 sm:px-4 py-2 sm:py-2.5 text-xs sm:text-sm border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 transition-all" />
                </div>

                <!-- Phone Field -->
                <div>
                  <label for="phone" class="block text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 sm:mb-2">
                    {{ t('phone') }} <span class="text-red-500">*</span>
                  </label>
                  <input id="phone" v-model="form.phone" type="tel" required :placeholder="t('phone')"
                    class="w-full px-3 sm:px-4 py-2 sm:py-2.5 text-xs sm:text-sm border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 transition-all" />
                </div>

                <!-- Password Field -->
                <div>
                  <label for="password" class="block text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 sm:mb-2">
                    {{ t('password') }} <span :class="isEditMode ? '' : 'text-red-500'">{{ isEditMode ? '' : '*'
                    }}</span>
                  </label>
                  <div class="relative">
                    <input id="password" v-model="form.password" :type="showDrawerPassword ? 'text' : 'password'" :required="!isEditMode"
                      :placeholder="isEditMode ? t('leaveBlankToKeepCurrentPassword') : t('password')"
                      class="w-full px-3 sm:px-4 py-2 sm:py-2.5 pr-10 sm:pr-12 text-xs sm:text-sm border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 transition-all" />
                    <button type="button" @click="showDrawerPassword = !showDrawerPassword"
                      class="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 transition-colors touch-target"
                      :title="showDrawerPassword ? t('hidePassword') : t('showPassword')">
                      <svg v-if="!showDrawerPassword" xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 sm:h-5 sm:w-5" fill="none"
                        viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                          d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                          d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                      <svg v-else xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 sm:h-5 sm:w-5" fill="none" viewBox="0 0 24 24"
                        stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                          d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                      </svg>
                    </button>
                  </div>
                  <p v-if="isEditMode" class="mt-1 sm:mt-1.5 text-xs sm:text-sm text-gray-500 dark:text-gray-400">
                    Leave blank to keep current password
                  </p>
                </div>
              </div>

              <!-- Account Settings Section -->
              <div class="space-y-3 sm:space-y-4">
                <h3
                  class="text-xs sm:text-sm font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wide flex items-center gap-1.5 sm:gap-2">
                  <div class="w-0.5 sm:w-1 h-3 sm:h-4 bg-purple-600 rounded"></div>
                  Account Settings
                </h3>

                <!-- Discount Percentage Field -->
                <div>
                  <label for="discount_percentage"
                    class="block text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 sm:mb-2">
                    {{ t('discount') || 'Discount ' }} (%)
                  </label>
                  <input id="discount_percentage" v-model="form.discount_percentage" type="number" step="0.01" min="0"
                    max="100" placeholder="0.00"
                    class="w-full px-3 sm:px-4 py-2 sm:py-2.5 text-xs sm:text-sm border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 transition-all" />
                </div>

                <!-- Role Selection -->
                <div>
                  <label class="block text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 sm:mb-2">
                    {{ t('role') }} <span class="text-red-500">*</span>
                  </label>
                  <select v-model="form.role" 
                    :disabled="isEmployee"
                    :class="['w-full px-3 sm:px-4 py-2 sm:py-2.5 text-xs sm:text-sm border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white', isEmployee ? 'opacity-60 cursor-not-allowed' : '']">
                    <option value="user">{{ t('user') }}</option>
                    <option value="employee" :disabled="isEmployee">{{ t('employee') || 'Employee' }}</option>
                    <option value="admin" :disabled="isEmployee || (!isEditMode && adminUsersCount >= MAX_ADMIN_USERS)">
                      {{ t('admin') }} 
                      <span v-if="!isEditMode && adminUsersCount >= MAX_ADMIN_USERS">(Limit Reached)</span>
                    </option>
                  </select>
                  <p class="mt-1 sm:mt-1.5 text-[10px] sm:text-xs text-gray-500 dark:text-gray-400">
                    <span v-if="isEmployee" class="text-gray-500 dark:text-gray-400">
                      Employees can only manage users with role="user"
                    </span>
                    <span v-else-if="isEmployee && form.role === 'admin'" class="text-red-500 font-semibold">
                      Employees cannot create admin users
                    </span>
                    <span v-else-if="form.role === 'admin' && adminUsersCount >= MAX_ADMIN_USERS" class="text-red-500 font-semibold">
                      Maximum {{ MAX_ADMIN_USERS }} admins reached
                    </span>
                    <span v-else-if="form.role === 'admin'" class="text-gray-400">
                      ({{ adminUsersCount }}/{{ MAX_ADMIN_USERS }} admins)
                    </span>
                  </p>
                </div>
              </div>

              <!-- Action Buttons -->
              <div class="flex flex-col sm:flex-row gap-2 sm:gap-3 pt-3 sm:pt-4 border-t border-gray-200 dark:border-gray-700">
                <button type="button" @click="closeDrawer"
                  class="flex-1 px-3 sm:px-4 py-2 sm:py-3 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-all font-medium shadow-sm text-xs sm:text-sm touch-target">
                  {{ t('cancel') }}
                </button>
                <button type="submit"
                  class="flex-1 px-3 sm:px-4 py-2 sm:py-3 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white rounded-lg transition-all font-medium shadow-lg shadow-blue-500/50 flex items-center justify-center gap-1.5 sm:gap-2 text-xs sm:text-sm touch-target">
                  <svg v-if="!isEditMode" xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 sm:h-5 sm:w-5" fill="none"
                    viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
                  </svg>
                  <svg v-else xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 sm:h-5 sm:w-5" fill="none" viewBox="0 0 24 24"
                    stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                  </svg>
                  {{ isEditMode ? t('update') : t('add') }}
                </button>
              </div>
            </form>
          </div>
        </div>
      </Transition>

      <!-- Confirmation Dialogs -->
      <ConfirmationDialog :show="showAddUpdateDialog" type="info"
        :title="isEditMode ? t('confirmUpdate') : t('confirmAdd')"
        :message="isEditMode ? `${t('confirmUpdateMessage')} ${t('user')}: ${form.username}` : `${t('confirmAddMessage')} ${t('user')}: ${form.username}`"
        :confirm-text="isEditMode ? t('update') : t('add')" :cancel-text="t('cancel')" @confirm="confirmSubmit"
        @cancel="showAddUpdateDialog = false" />

      <ConfirmationDialog :show="showDeleteDialog" type="delete" :title="t('confirmDelete')"
        :message="`${t('confirmDeleteMessage')} ${t('user')}: ${userToDelete?.username || ''}`"
        :confirm-text="t('delete')" :cancel-text="t('cancel')" @confirm="confirmDelete"
        @cancel="showDeleteDialog = false" />
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from '../composables/useI18n'
import { useToast } from '../composables/useToast'
import { addHistory } from '../utils/history'
import ConfirmationDialog from './ConfirmationDialog.vue'
import { useUIStore } from '../stores/ui'
import { useUsersStore } from '../stores/users'
import { useFinancialStore } from '../stores/financial'
import { useReportsStore } from '../stores/reports'
import { useAuth } from '../composables/useAuth'
import { api } from '../api/client'

const router = useRouter()
const uiStore = useUIStore()
const usersStore = useUsersStore()
const financialStore = useFinancialStore()
const reportsStore = useReportsStore()
const { success, error: showError } = useToast()
const { isAdmin, isEmployee, getCurrentUser } = useAuth()

const isSidebarCollapsed = computed(() => uiStore.isSidebarCollapsed)
const { t } = useI18n()

// Use users from store
const users = computed(() => usersStore.users)
const loading = computed(() => usersStore.loading)

// Initialize stores on mount
onMounted(async () => {
  await usersStore.init()
})

// Watch for store changes
watch(() => usersStore.users, () => {
  // Store updates automatically via computed
}, { immediate: true, deep: true })

// User state
const searchQuery = ref('')
const showDrawer = ref(false)
const isEditMode = ref(false)
const activeActionMenu = ref(null)
const showDeleteDialog = ref(false)
const userToDelete = ref(null)
const showAddUpdateDialog = ref(false)
const showPassword = ref({}) // Track which passwords are visible
const passwordCache = ref({}) // Cache passwords when creating/updating users
const showDrawerPassword = ref(false) // Track password visibility in drawer

// Form data - using API fields
const form = ref({
  id: null,
  username: '',
  phone: '',
  password: '',
  discount_percentage: '0.00',
  role: 'user' // 'user', 'employee', or 'admin'
})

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

const toggleActionMenu = (userId) => {
  activeActionMenu.value = activeActionMenu.value === userId ? null : userId
}

// Toggle password visibility
const togglePasswordVisibility = async (userId) => {
  // If showing password for the first time and not cached, try to fetch user details
  if (!showPassword.value[userId] && !passwordCache.value[userId]) {
    try {
      const userDetail = await api.getUser(userId)
      // If password is available in the response, cache it
      if (userDetail.password) {
        passwordCache.value[userId] = userDetail.password
      }
      // Also update the user in the store with the password
      const userIndex = users.value.findIndex(u => u.id === userId)
      if (userIndex !== -1 && userDetail.password) {
        users.value[userIndex].password = userDetail.password
      }
    } catch (error) {
      // Password not available from API - this is expected
    }
  }
  showPassword.value[userId] = !showPassword.value[userId]
}

const openAddDrawer = () => {
  isEditMode.value = false
  showDrawerPassword.value = false // Reset password visibility
  form.value = {
    id: null,
    username: '',
    phone: '',
    password: '',
    discount_percentage: '0.00',
    role: 'user'
  }
  showDrawer.value = true
  activeActionMenu.value = null
}

const handleEdit = (user) => {
  // Prevent employees from editing admin or employee users
  if (isEmployee.value && (user.role === 'admin' || user.role === 'employee')) {
    showError('Employees can only edit users with role="user".')
    activeActionMenu.value = null
    return
  }
  
  isEditMode.value = true
  
  form.value = {
    id: user.id,
    username: user.username || '',
    phone: user.phone || '',
    password: '', // Don't pre-fill password for security
    discount_percentage: user.discount_percentage || '0.00',
    role: user.role || 'user'
  }
  showDrawer.value = true
  activeActionMenu.value = null
}

const handleDelete = (user) => {
  // Prevent employees from deleting admin or employee users
  if (isEmployee.value && (user.role === 'admin' || user.role === 'employee')) {
    showError('Employees can only delete users with role="user".')
    activeActionMenu.value = null
    return
  }
  userToDelete.value = user
  showDeleteDialog.value = true
  activeActionMenu.value = null
}

// Navigate to Register page to view invoice
const handleViewInvoice = (user) => {
  activeActionMenu.value = null

  // Create invoice data with user information
  const invoiceData = {
    cart: [{
      id: `reg-${user.id}`,
      name: user.role === 'admin' ? t('adminRegistrationFee') : t('studentRegistrationFee'),
      price: 10.00, // Default price, can be adjusted
      quantity: 1
    }],
    customer: {
      name: user.username || '',
      phone: user.phone || '',
      address: '' // Address not available in API
    },
    discount: parseFloat(user.discount_percentage) || 0,
    tax: null,
    viewOnly: true // Flag to indicate read-only mode
  }

  // Navigate to register page with user data
  const encodedData = encodeURIComponent(JSON.stringify(invoiceData))
  router.push({
    name: 'Invoice',
    query: { cartData: encodedData, viewOnly: 'true' }
  })
}

const confirmDelete = async () => {
  if (userToDelete.value) {
    try {
      // Note: Backend automatically creates registration report in UserViewSet.destroy()
      // No need to create report here to avoid duplicates
      await usersStore.deleteUser(userToDelete.value.id)
      // Refresh user list to get updated data from API
      await usersStore.init()
      success(`${t('userDeleted')}: ${userToDelete.value.username} ${t('userDeletedSuccess')}`)
    } catch (error) {
      showError('Failed to delete user: ' + (error.response?.data?.detail || error.message))
    }
  }
  showDeleteDialog.value = false
  userToDelete.value = null
}

const handleSubmit = () => {
  // Show confirmation dialog
  showAddUpdateDialog.value = true
}

const confirmSubmit = async () => {
  showAddUpdateDialog.value = false

  try {
    if (isEditMode.value) {
      // Employees can only update users with role='user'
      if (isEmployee.value && form.value.role !== 'user') {
        showError('Employees can only update users with role="user".')
        return
      }
      
      // Check admin limit when updating to admin role (only for admins)
      if (form.value.role === 'admin' && isAdmin.value) {
        const currentUser = users.value.find(u => u.id === form.value.id)
        const isChangingToAdmin = currentUser?.role !== 'admin'
        
        // If changing from user/employee to admin, check if we're at the limit
        if (isChangingToAdmin) {
          // Count admins excluding the current user (since they're not admin yet)
          const otherAdminCount = users.value.filter(u => u.id !== form.value.id && u.role === 'admin').length
          if (otherAdminCount >= MAX_ADMIN_USERS) {
            showError(`Cannot create more than ${MAX_ADMIN_USERS} admin users. Maximum limit reached.`)
            return
          }
        }
      }
      
      // Update existing user - prepare API payload
      const userData = {
        username: form.value.username,
        phone: form.value.phone,
        discount_percentage: form.value.discount_percentage,
        role: form.value.role
      }

      // Only include password if it's provided
      if (form.value.password && form.value.password.trim() !== '') {
        userData.password = form.value.password
        // Cache the password for display
        passwordCache.value[form.value.id] = form.value.password
      }

      // Get old user data for change tracking
      const oldUser = users.value.find(u => u.id === form.value.id)
      const changes = {}
      if (oldUser) {
        if (oldUser.username !== form.value.username) {
          changes.username = { old: oldUser.username || '', new: form.value.username || '' }
        }
        if (oldUser.phone !== form.value.phone) {
          changes.phone = { old: oldUser.phone || '', new: form.value.phone || '' }
        }
        if (oldUser.role !== form.value.role) {
          changes.role = { old: oldUser.role || '', new: form.value.role || '' }
        }
        if (String(oldUser.discount_percentage || '0') !== String(form.value.discount_percentage || '0')) {
          changes.discount_percentage = { old: String(oldUser.discount_percentage || '0'), new: String(form.value.discount_percentage || '0') }
        }
      }

      // Update in store (async)
      const updatedUser = await usersStore.updateUser({ id: form.value.id, ...userData })
      
      // Refresh user list to get updated data from API
      await usersStore.init()

      // Note: Backend automatically creates registration report in UserViewSet.update()
      // No need to create report here to avoid duplicates

      // Log update history
      addHistory('update', {
        type: 'user',
        itemName: form.value.username,
        itemId: form.value.id,
        description: `User "${form.value.username}" updated`,
        user: 'Admin'
      })
      success(`${t('userUpdated')}: ${form.value.username} ${t('userUpdatedSuccess')}`)
    } else {
      // Employees can only create users with role='user'
      if (isEmployee.value && form.value.role !== 'user') {
        showError('Employees can only create users with role="user".')
        return
      }
      
      // Check admin limit when creating new admin user (only for admins)
      if (form.value.role === 'admin' && isAdmin.value && adminUsersCount.value >= MAX_ADMIN_USERS) {
        showError(`Cannot create more than ${MAX_ADMIN_USERS} admin users. Maximum limit reached.`)
        return
      }
      
      // Add new user - prepare API payload
      const userData = {
        username: form.value.username,
        phone: form.value.phone,
        password: form.value.password,
        discount_percentage: form.value.discount_percentage,
        role: form.value.role
      }

      // Add to store (async)
      const newUser = await usersStore.addUser(userData)
      
      // Refresh user list to get updated data from API
      await usersStore.init()

      // Cache the password for display
      if (form.value.password) {
        passwordCache.value[newUser.id] = form.value.password
      }

      // Note: Backend automatically creates registration report in UserViewSet.create()
      // No need to create report here to avoid duplicates

      // Log add history
      addHistory('add', {
        type: 'user',
        itemName: form.value.username,
        itemId: newUser.id,
        description: `User "${form.value.username}" (${form.value.role}) added`,
        user: 'Admin'
      })

      success(`${t('userAdded')}: ${form.value.username} ${t('userAddedSuccess')}`)
    }
    closeDrawer()
  } catch (error) {
    showError('Failed to save user: ' + (error.response?.data?.detail || error.message))
  }
}

const closeDrawer = () => {
  showDrawer.value = false
  isEditMode.value = false
  showDrawerPassword.value = false // Reset password visibility
  form.value = {
    id: null,
    username: '',
    phone: '',
    password: '',
    discount_percentage: '0.00',
    role: 'user'
  }
}

// Search with API integration
const searchTimeout = ref(null)
const filteredUsers = computed(() => {
  let userList = users.value || []
  
  // Employees can only see users with role='user'
  if (isEmployee.value) {
    userList = userList.filter(user => user.role === 'user')
  }
  
  // Apply search filter if any (additional client-side filtering)
  if (searchQuery.value && searchQuery.value.trim() !== '') {
    const query = searchQuery.value.toLowerCase().trim()
    userList = userList.filter(user => 
      (user.username || '').toLowerCase().includes(query) ||
      (user.phone || '').toLowerCase().includes(query)
    )
  }
  
  return userList
})

// Watch search query and fetch from API
watch(searchQuery, async (newQuery) => {
  if (searchTimeout.value) {
    clearTimeout(searchTimeout.value)
  }
  searchTimeout.value = setTimeout(async () => {
    try {
      const params = {}
      if (newQuery && newQuery.trim() !== '') {
        params.search = newQuery.trim()
      }
      await usersStore.init(params)
      // The store will update users.value automatically via computed
    } catch (error) {
      showError('Failed to search users: ' + (error.response?.data?.detail || error.message))
    }
  }, 300)
})

// Watch role changes
watch(() => form.value.role, (newRole) => {
  // Employees can only select 'user' role
  if (isEmployee.value && newRole !== 'user') {
    form.value.role = 'user'
    showError('Employees can only create or update users with role="user".')
    return
  }
})

// Total Users - count all users (filtered by role for employees)
const totalUsers = computed(() => {
  let userList = users.value || []
  // Employees can only see users with role='user'
  if (isEmployee.value) {
    userList = userList.filter(user => user.role === 'user')
  }
  return userList.length
})

// Count admin users
const adminUsersCount = computed(() => {
  return users.value.filter(user => user.role === 'admin').length
})

// Maximum allowed admin users
const MAX_ADMIN_USERS = 3

// Active Users - count users who logged in within last 24 hours
const activeUsers = computed(() => {
  const now = new Date()
  const yesterday = new Date(now.getTime() - 24 * 60 * 60 * 1000)
  
  let userList = users.value || []
  // Employees can only see users with role='user'
  if (isEmployee.value) {
    userList = userList.filter(user => user.role === 'user')
  }

  return userList.filter(user => {
    if (!user.last_login) return false
    const loginDate = new Date(user.last_login)
    return loginDate >= yesterday
  }).length
})

// Regular Users - count users with role='user'
const regularUsers = computed(() => {
  let userList = users.value || []
  // Employees can only see users with role='user'
  if (isEmployee.value) {
    userList = userList.filter(user => user.role === 'user')
  }
  
  return userList.filter(user => user.role === 'user').length
})

// Regular Users Percentage
const regularUsersPercentage = computed(() => {
  return totalUsers.value > 0 ? Math.round((regularUsers.value / totalUsers.value) * 100) : 0
})

// New Users This Month - count users registered in last 30 days
const newUsersThisMonth = computed(() => {
  const now = new Date()
  const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000)
  
  let userList = users.value || []
  // Employees can only see users with role='user'
  if (isEmployee.value) {
    userList = userList.filter(user => user.role === 'user')
  }

  return userList.filter(user => {
    if (!user.date_joined) return false
    const joinDate = new Date(user.date_joined)
    return joinDate >= thirtyDaysAgo
  }).length
})

const formatDate = (dateString) => {
  if (!dateString) return '-'
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  })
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

const getRelativeTime = (dateString) => {
  if (!dateString) return ''
  const date = new Date(dateString)
  const now = new Date()
  const diffMs = now.getTime() - date.getTime()
  const diffSeconds = Math.floor(diffMs / 1000)
  const diffMinutes = Math.floor(diffSeconds / 60)
  const diffHours = Math.floor(diffMinutes / 60)
  const diffDays = Math.floor(diffHours / 24)
  const diffWeeks = Math.floor(diffDays / 7)
  const diffMonths = Math.floor(diffDays / 30)
  const diffYears = Math.floor(diffDays / 365)

  if (diffSeconds < 60) {
    return diffSeconds <= 0 ? 'Just now' : `${diffSeconds} second${diffSeconds !== 1 ? 's' : ''} ago`
  } else if (diffMinutes < 60) {
    return `${diffMinutes} minute${diffMinutes !== 1 ? 's' : ''} ago`
  } else if (diffHours < 24) {
    return `${diffHours} hour${diffHours !== 1 ? 's' : ''} ago`
  } else if (diffDays < 7) {
    return `${diffDays} day${diffDays !== 1 ? 's' : ''} ago`
  } else if (diffWeeks < 4) {
    return `${diffWeeks} week${diffWeeks !== 1 ? 's' : ''} ago`
  } else if (diffMonths < 12) {
    return `${diffMonths} month${diffMonths !== 1 ? 's' : ''} ago`
  } else {
    return `${diffYears} year${diffYears !== 1 ? 's' : ''} ago`
  }
}

const calculateTotalTime = (loginTime, logoutTime) => {
  if (!loginTime || !logoutTime) {
    return '-'
  }

  try {
    // Parse the date strings (format: "2024-08-20 10:30:00 AM")
    const login = new Date(loginTime)
    const logout = new Date(logoutTime)

    if (isNaN(login.getTime()) || isNaN(logout.getTime())) {
      return '-'
    }

    // Calculate difference in milliseconds
    const diffMs = logout.getTime() - login.getTime()

    if (diffMs < 0) {
      return '-'
    }

    // Convert to hours, minutes, and seconds
    const hours = Math.floor(diffMs / (1000 * 60 * 60))
    const minutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60))
    const seconds = Math.floor((diffMs % (1000 * 60)) / 1000)

    // Format as "Xh Ym" or "Xh Ym Xs" if seconds > 0
    if (hours > 0) {
      if (minutes > 0) {
        return seconds > 0 ? `${hours}h ${minutes}m ${seconds}s` : `${hours}h ${minutes}m`
      }
      return seconds > 0 ? `${hours}h ${seconds}s` : `${hours}h`
    } else if (minutes > 0) {
      return seconds > 0 ? `${minutes}m ${seconds}s` : `${minutes}m`
    } else {
      return `${seconds}s`
    }
  } catch (error) {
    return '-'
  }
}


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

.toast-enter-active {
  transition: all 0.3s ease-out;
}

.toast-leave-active {
  transition: all 0.2s ease-in;
}

.toast-enter-from {
  opacity: 0;
  transform: translateX(100%);
}

.toast-leave-to {
  opacity: 0;
  transform: translateX(100%);
}
</style>
