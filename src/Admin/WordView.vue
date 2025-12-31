<template>
  <div :class="['admin-font transition-all duration-300 -mt-[74px] -mx-1 sm:-mx-2', isSidebarCollapsed ? 'max-w-full' : 'max-w-7xl']">
    <!-- Summary Cards -->
    <div class="grid grid-cols-4 gap-1 sm:gap-1.5 md:gap-2 mb-1.5 sm:mb-2">
      <!-- Total Words Card -->
      <div class="bg-white dark:bg-gray-800 rounded-sm shadow p-1.5 sm:p-2 md:p-3 transition-colors duration-300 h-full flex flex-col">
        <div class="flex items-center justify-between flex-1">
          <div class="min-w-0 flex-1">
            <p class="text-xs sm:text-sm md:text-base lg:text-lg font-bold text-gray-800 dark:text-white truncate">{{ totalWords }}</p>
            <p class="text-[9px] sm:text-[10px] md:text-xs text-gray-600 dark:text-gray-300 mt-0.5 sm:mt-1 truncate">{{ t('totalWords') }}</p>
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

      <!-- Words with Examples Card -->
      <div class="bg-white dark:bg-gray-800 rounded-sm shadow p-1.5 sm:p-2 md:p-3 transition-colors duration-300 h-full flex flex-col">
        <div class="flex items-center justify-between flex-1">
          <div class="min-w-0 flex-1">
            <p class="text-xs sm:text-sm md:text-base lg:text-lg font-bold text-gray-800 dark:text-white truncate">{{ wordsWithExamples }}</p>
            <p class="text-[9px] sm:text-[10px] md:text-xs text-gray-600 dark:text-gray-300 mt-0.5 sm:mt-1 truncate">{{ t('wordsWithExamples') }}</p>
          </div>
          <div class="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 lg:w-8 lg:h-8 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center flex-shrink-0 ml-1">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-2.5 w-2.5 sm:h-3 sm:w-3 md:h-3.5 md:w-3.5 lg:h-4 lg:w-4 text-green-600 dark:text-green-400" fill="none"
              viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
        </div>
      </div>

      <!-- Average Word Length Card -->
      <div class="bg-white dark:bg-gray-800 rounded-sm shadow p-1.5 sm:p-2 md:p-3 transition-colors duration-300 h-full flex flex-col">
        <div class="flex items-center justify-between flex-1">
          <div class="min-w-0 flex-1">
            <p class="text-xs sm:text-sm md:text-base lg:text-lg font-bold text-gray-800 dark:text-white truncate">{{ averageWordLength }}</p>
            <p class="text-[9px] sm:text-[10px] md:text-xs text-gray-600 dark:text-gray-300 mt-0.5 sm:mt-1 truncate">{{ t('averageWordLength') }}</p>
          </div>
          <div class="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 lg:w-8 lg:h-8 bg-orange-100 dark:bg-orange-900/30 rounded-full flex items-center justify-center flex-shrink-0 ml-1">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-2.5 w-2.5 sm:h-3 sm:w-3 md:h-3.5 md:w-3.5 lg:h-4 lg:w-4 text-orange-600 dark:text-orange-400" fill="none"
              viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M7 20l4-16m2 16l4-16M6 9h14M4 15h14" />
            </svg>
          </div>
        </div>
      </div>

      <!-- Recent Words Card -->
      <div class="bg-white dark:bg-gray-800 rounded-sm shadow p-1.5 sm:p-2 md:p-3 transition-colors duration-300 h-full flex flex-col">
        <div class="flex items-center justify-between flex-1">
          <div class="min-w-0 flex-1">
            <p class="text-xs sm:text-sm md:text-base lg:text-lg font-bold text-gray-800 dark:text-white truncate">{{ recentWordsCount }}</p>
            <p class="text-[9px] sm:text-[10px] md:text-xs text-gray-600 dark:text-gray-300 mt-0.5 sm:mt-1 truncate">{{ t('recentWords') }}</p>
          </div>
          <div class="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 lg:w-8 lg:h-8 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center flex-shrink-0 ml-1">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-2.5 w-2.5 sm:h-3 sm:w-3 md:h-3.5 md:w-3.5 lg:h-4 lg:w-4 text-purple-600 dark:text-purple-400" fill="none"
              viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
        </div>
      </div>
    </div>

    <!-- Word Table -->
    <div class="bg-white dark:bg-gray-800 rounded-sm shadow transition-colors duration-300">
      <!-- Search and Add Bar -->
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
          <button @click="openAddDrawer"
            class="px-2 sm:px-3 md:px-4 lg:px-6 py-1.5 sm:py-2 bg-blue-600 text-white text-xs sm:text-[13px] rounded-sm hover:bg-blue-700 transition-colors font-medium flex items-center justify-center gap-1 sm:gap-1.5 md:gap-2 touch-target whitespace-nowrap flex-shrink-0">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 sm:h-5 sm:w-5" fill="none" viewBox="0 0 24 24"
              stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
            </svg>
            {{ t('addWord') }}
          </button>
        </div>
      </div>

      <!-- Scrollable table container with sticky header -->
      <div class="overflow-x-auto -mx-1 sm:-mx-2">
        <div class="inline-block min-w-full align-middle sm:px-1 md:px-2">
          <div
            :class="['overflow-y-auto border border-gray-200 dark:border-gray-700 rounded-sm transition-all duration-300', uiStore.isFullscreen ? 'max-h-[593px]' : 'max-h-[465px]']">
            <table class="min-w-full divide-y divide-gray-200 dark:divide-gray-700 table-header-english">
          <!-- Sticky Header -->
          <thead class="bg-gray-50 dark:bg-gray-700 sticky top-0 z-10">
            <tr>
              <th
                class="px-1 sm:px-2 md:px-3 py-1 sm:py-1.5 md:py-2 text-left text-[9px] sm:text-[10px] font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider border-b dark:border-gray-600">
                No.
              </th>
              <th
                class="px-1 sm:px-2 md:px-3 py-1 sm:py-1.5 md:py-2 text-left text-[9px] sm:text-[10px] font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider border-b dark:border-gray-600">
                Word
              </th>
              <th
                class="px-1 sm:px-2 md:px-3 py-1 sm:py-1.5 md:py-2 text-left text-[9px] sm:text-[10px] font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider border-b dark:border-gray-600">
                English Pinyin
              </th>
              <th
                class="px-1 sm:px-2 md:px-3 py-1 sm:py-1.5 md:py-2 text-left text-[9px] sm:text-[10px] font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider border-b dark:border-gray-600">
                Khmer Pinyin
              </th>
              <th
                class="px-1 sm:px-2 md:px-3 py-1 sm:py-1.5 md:py-2 text-left text-[9px] sm:text-[10px] font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider border-b dark:border-gray-600">
                Khmer Meaning
              </th>
              <th
                class="px-1 sm:px-2 md:px-3 py-1 sm:py-1.5 md:py-2 text-left text-[9px] sm:text-[10px] font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider border-b dark:border-gray-600">
                English Meaning
              </th>
              <th
                class="px-1 sm:px-2 md:px-3 py-1 sm:py-1.5 md:py-2 text-left text-[9px] sm:text-[10px] font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider border-b dark:border-gray-600">
                Example Sentence
              </th>
              <th
                class="px-1 sm:px-2 md:px-3 py-1 sm:py-1.5 md:py-2 text-left text-[9px] sm:text-[10px] font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider border-b dark:border-gray-600">
                Example Sentence Pinyin
              </th>
              <th
                class="px-1 sm:px-2 md:px-3 py-1 sm:py-1.5 md:py-2 text-left text-[9px] sm:text-[10px] font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider border-b dark:border-gray-600">
                Example Sentence Meaning (Khmer)
              </th>
              <th
                class="px-1 sm:px-2 md:px-3 py-1 sm:py-1.5 md:py-2 text-left text-[9px] sm:text-[10px] font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider border-b dark:border-gray-600">
                Created At
              </th>
              <th
                class="px-1 sm:px-2 md:px-3 py-1 sm:py-1.5 md:py-2 text-left text-[9px] sm:text-[10px] font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider border-b dark:border-gray-600">
                Updated At
              </th>
              <th
                class="px-1 sm:px-2 md:px-3 py-1 sm:py-1.5 md:py-2 text-left text-[9px] sm:text-[10px] font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider border-b dark:border-gray-600">
                Actions
              </th>
            </tr>
          </thead>
          <tbody class="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
            <tr v-if="loading" class="hover:bg-gray-50 dark:hover:bg-gray-700">
              <td colspan="11" class="px-1 sm:px-2 md:px-3 py-2 sm:py-3 md:py-4 text-center text-[10px] sm:text-xs text-gray-500 dark:text-gray-400">
                {{ t('loading') || 'Loading...' }}
              </td>
            </tr>
            <tr v-else-if="filteredWords.length === 0 && !loading">
              <td colspan="11" class="px-1 sm:px-2 md:px-3 py-2 sm:py-3 md:py-4 text-center text-[10px] sm:text-xs text-gray-500 dark:text-gray-400">
                {{ t('noRecordsFound') }}
              </td>
            </tr>
            <tr v-else v-for="(word, index) in filteredWords" :key="word.id"
              class="hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
              <td class="px-1 sm:px-2 md:px-3 py-1 sm:py-1.5 md:py-2 whitespace-nowrap text-[10px] sm:text-xs text-gray-700 dark:text-gray-300">{{ index + 1 }}</td>
              <td class="px-1 sm:px-2 md:px-3 py-1 sm:py-1.5 md:py-2 text-[10px] sm:text-xs font-medium text-gray-900 dark:text-white font-chinese">{{ word.hanzi || '-' }}</td>
              <td class="px-2 sm:px-3 md:px-4 py-2 sm:py-2.5 md:py-3 text-xs sm:text-sm text-gray-700 dark:text-gray-300">{{ word.pinyin || '-' }}</td>
              <td class="px-2 sm:px-3 md:px-4 py-2 sm:py-2.5 md:py-3 text-xs sm:text-sm text-gray-700 dark:text-gray-300 khmer-text">{{ word.khmer_pinyin || '-' }}</td>
              <td class="px-1 sm:px-2 md:px-3 py-1 sm:py-1.5 md:py-2 text-[10px] sm:text-xs text-gray-700 dark:text-gray-300 whitespace-normal break-words khmer-text">{{
                word.meaning_khmer || '-' }}</td>
              <td class="px-1 sm:px-2 md:px-3 py-1 sm:py-1.5 md:py-2 text-[10px] sm:text-xs text-gray-700 dark:text-gray-300 whitespace-normal break-words">{{
                word.meaning_english || '-' }}</td>
              <td class="px-2 sm:px-3 md:px-4 py-2 sm:py-2.5 md:py-3 text-xs sm:text-sm text-gray-700 dark:text-gray-300 whitespace-normal break-words font-chinese">{{
                word.example_sentence || '-' }}</td>
              <td class="px-1 sm:px-2 md:px-3 py-1 sm:py-1.5 md:py-2 text-[10px] sm:text-xs text-gray-700 dark:text-gray-300 whitespace-normal break-words">{{
                word.example_sentence_pinyin || '-' }}</td>
              <td class="px-1 sm:px-2 md:px-3 py-1 sm:py-1.5 md:py-2 text-[10px] sm:text-xs text-gray-700 dark:text-gray-300 whitespace-normal break-words khmer-text">{{
                word.example_sentence_meaning_khmer || '-' }}</td>
              <td class="px-1 sm:px-2 md:px-3 py-1 sm:py-1.5 md:py-2 whitespace-nowrap text-[10px] sm:text-xs text-gray-700 dark:text-gray-300">{{
                formatDate(word.created_at) || '-' }}</td>
              <td class="px-1 sm:px-2 md:px-3 py-1 sm:py-1.5 md:py-2 whitespace-nowrap text-[10px] sm:text-xs text-gray-700 dark:text-gray-300">{{
                formatDate(word.updated_at) || '-' }}</td>
              <td class="px-1 sm:px-2 md:px-3 py-1 sm:py-1.5 md:py-2 whitespace-nowrap text-[10px] sm:text-xs font-medium">
                <div class="relative">
                  <button @click="toggleActionMenu(word.id)"
                    class="text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 transition-colors touch-target"
                    title="Actions">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-3.5 w-3.5 sm:h-4 sm:w-4" fill="currentColor" viewBox="0 0 24 24">
                      <path
                        d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z" />
                    </svg>
                  </button>

                  <!-- Dropdown Menu -->
                  <div v-if="activeActionMenu === word.id"
                    class="absolute right-0 mt-2 w-32 sm:w-36 md:w-40 bg-white dark:bg-gray-800 rounded-sm shadow-lg border border-gray-200 dark:border-gray-700 py-1 z-50">
                    <button @click="handleView(word)"
                      class="w-full text-left px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors flex items-center gap-1.5 sm:gap-2 touch-target">
                      <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24"
                        stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                          d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                          d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                      {{ t('view') }}
                    </button>
                    <button @click="handleEdit(word)"
                      class="w-full text-left px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors flex items-center gap-1.5 sm:gap-2 touch-target">
                      <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3 sm:h-4 sm:w-4" fill="none" viewBox="0 0 24 24"
                        stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                          d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                      </svg>
                      {{ t('edit') }}
                    </button>
                    <button @click="handleDelete(word)"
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

    <!-- Right Side Drawer for Add/Edit Word -->
    <Transition name="drawer">
      <div v-if="showDrawer" class="fixed inset-0 bg-black bg-opacity-50 z-50" @click.self="closeDrawer">
        <div
          class="absolute right-0 top-0 h-full w-full md:w-full md:max-w-lg bg-white dark:bg-gray-800 shadow-2xl overflow-y-auto transition-colors duration-300">
          <!-- Header -->
          <div
            class="sticky top-0 bg-gradient-to-r from-blue-600 to-blue-700 dark:from-blue-800 dark:to-blue-900 text-white px-6 py-4 flex items-center justify-between z-10 shadow-lg">
            <div class="flex items-center gap-3">
              <div class="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24"
                  stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <div>
                <h2 class="text-xl font-bold text-white">
                  {{ editingWord ? t('editWord') : t('addWord') }}
                </h2>
                <p class="text-xs text-blue-100 mt-0.5">
                  {{ editingWord ? t('updateWordInformation') : t('addNewWordToDictionary') }}
                </p>
              </div>
            </div>
            <button @click="closeDrawer" class="text-white hover:bg-white/20 rounded-lg p-2 transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24"
                stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <!-- Form Content -->
          <form @submit.prevent="handleSubmit" class="p-6 space-y-6">
            <!-- Basic Information Section -->
            <div class="space-y-4">
              <h3
                class="text-sm font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wide flex items-center gap-2">
                <div class="w-1 h-4 bg-blue-600 rounded"></div>
                Basic Information
              </h3>

              <!-- Hanzi (Chinese Character) -->
              <div>
                <label for="hanzi" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  {{ t('word') }} ({{ t('hanzi') }}) <span class="text-red-500">*</span>
                </label>
                <input id="hanzi" v-model="form.hanzi" type="text" required
                  class="w-full px-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 transition-all font-chinese"
                  :placeholder="t('word')" />
                <p v-if="errors.hanzi" class="mt-1.5 text-sm text-red-600 dark:text-red-400">{{ errors.hanzi }}</p>
              </div>

              <!-- Pinyin -->
              <div>
                <label for="pinyin" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  {{ t('englishPinyin') }} <span class="text-red-500">*</span>
                </label>
                <input id="pinyin" v-model="form.pinyin" type="text" required
                  class="w-full px-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 transition-all"
                  :placeholder="t('englishPinyin')" />
                <p v-if="errors.pinyin" class="mt-1.5 text-sm text-red-600 dark:text-red-400">{{ errors.pinyin }}</p>
              </div>

              <!-- Khmer Pinyin -->
              <div>
                <label for="khmer_pinyin" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  {{ t('khmerPinyin') }} <span class="text-red-500">*</span>
                </label>
                <input id="khmer_pinyin" v-model="form.khmer_pinyin" type="text" required
                  class="w-full px-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 transition-all khmer-text"
                  :placeholder="t('khmerPinyin')" />
                <p v-if="errors.khmer_pinyin" class="mt-1.5 text-sm text-red-600 dark:text-red-400">{{
                  errors.khmer_pinyin }}</p>
              </div>
            </div>

            <!-- Meanings Section -->
            <div class="space-y-4">
              <h3
                class="text-sm font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wide flex items-center gap-2">
                <div class="w-1 h-4 bg-green-600 rounded"></div>
                Meanings
              </h3>

              <!-- Khmer Meaning -->
              <div>
                <label for="meaning_khmer" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  {{ t('khmerMeaning') }} <span class="text-red-500">*</span>
                </label>
                <textarea id="meaning_khmer" v-model="form.meaning_khmer" rows="3" required
                  class="w-full px-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 transition-all resize-none khmer-text"
                  :placeholder="t('khmerMeaning')"></textarea>
                <p v-if="errors.meaning_khmer" class="mt-1.5 text-sm text-red-600 dark:text-red-400">{{
                  errors.meaning_khmer }}</p>
              </div>

              <!-- English Meaning -->
              <div>
                <label for="meaning_english" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  {{ t('englishMeaning') }} <span class="text-red-500">*</span>
                </label>
                <textarea id="meaning_english" v-model="form.meaning_english" rows="3" required
                  class="w-full px-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 transition-all resize-none"
                  :placeholder="t('englishMeaning')"></textarea>
                <p v-if="errors.meaning_english" class="mt-1.5 text-sm text-red-600 dark:text-red-400">{{
                  errors.meaning_english }}</p>
              </div>
            </div>

            <!-- Example Sentence Section -->
            <div class="space-y-4">
              <h3
                class="text-sm font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wide flex items-center gap-2">
                <div class="w-1 h-4 bg-purple-600 rounded"></div>
                Example Sentence (Optional)
              </h3>

              <!-- Example Sentence -->
              <div>
                <label for="example_sentence" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  {{ t('exampleSentence') }}
                </label>
                <textarea id="example_sentence" v-model="form.example_sentence" rows="3"
                  class="w-full px-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 transition-all resize-none"
                  :placeholder="t('exampleSentence')"></textarea>
                <p v-if="errors.example_sentence" class="mt-1.5 text-sm text-red-600 dark:text-red-400">{{
                  errors.example_sentence }}</p>
              </div>

              <!-- Example Sentence Pinyin -->
              <div>
                <label for="example_sentence_pinyin"
                  class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Example Sentence Pinyin
                </label>
                <textarea id="example_sentence_pinyin" v-model="form.example_sentence_pinyin" rows="3"
                  class="w-full px-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 transition-all resize-none"
                  placeholder="Example Sentence Pinyin"></textarea>
              </div>

              <!-- Example Sentence Meaning (Khmer) -->
              <div>
                <label for="example_sentence_meaning_khmer"
                  class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Example Sentence Meaning (Khmer)
                </label>
                <textarea id="example_sentence_meaning_khmer" v-model="form.example_sentence_meaning_khmer" rows="3"
                  class="w-full px-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 transition-all resize-none khmer-text"
                  placeholder="Example Sentence Meaning (Khmer)"></textarea>
              </div>
            </div>

            <!-- Action Buttons -->
            <div class="flex gap-3 pt-4 border-t border-gray-200 dark:border-gray-700">
              <button type="button" @click="closeDrawer"
                class="flex-1 px-4 py-3 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-all font-medium shadow-sm">
                {{ t('cancel') }}
              </button>
              <button type="submit"
                class="flex-1 px-4 py-3 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white rounded-lg transition-all font-medium shadow-lg shadow-blue-500/50 flex items-center justify-center gap-2">
                <svg v-if="!editingWord" xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none"
                  viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
                </svg>
                <svg v-else xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24"
                  stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                </svg>
                {{ editingWord ? t('update') : t('addWord') }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </Transition>

    <!-- Confirmation Dialogs -->
    <ConfirmationDialog :show="showAddConfirmDialog" type="info" :title="t('confirmAdd')"
      :message="`${t('confirmAddMessage')} ${t('word')}: ${form.hanzi}`" :confirm-text="t('add')"
      :cancel-text="t('cancel')" @confirm="confirmAdd" @cancel="showAddConfirmDialog = false" />

    <ConfirmationDialog :show="showEditConfirmDialog" type="info" :title="t('confirmUpdate')"
      :message="`${t('confirmUpdateMessage')} ${t('word')}: ${form.hanzi}`" :confirm-text="t('update')"
      :cancel-text="t('cancel')" @confirm="confirmEdit" @cancel="showEditConfirmDialog = false" />

    <ConfirmationDialog :show="showDeleteDialog" type="delete" :title="t('confirmDelete')"
      :message="`${t('confirmDeleteMessage')} ${t('word')}: ${wordToDelete?.hanzi || wordToDelete?.word || ''}`"
      :confirm-text="t('yes') + ', ' + t('delete')" :cancel-text="t('no')" @confirm="confirmDelete"
      @cancel="showDeleteDialog = false" />

    <!-- View Word Dialog -->
    <Transition name="drawer">
      <div v-if="showViewDialog" class="fixed inset-0 bg-black bg-opacity-50 z-50" @click.self="closeViewDialog">
        <div
          class="absolute right-0 top-0 h-full w-full md:w-full md:max-w-lg bg-white dark:bg-gray-800 shadow-2xl overflow-y-auto transition-colors duration-300">
          <!-- Header -->
          <div
            class="sticky top-0 bg-gradient-to-r from-indigo-600 to-indigo-700 dark:from-indigo-800 dark:to-indigo-900 text-white px-6 py-4 flex items-center justify-between z-10 shadow-lg">
            <div class="flex items-center gap-3">
              <div class="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24"
                  stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </div>
              <div>
                <h2 class="text-xl font-bold text-white">{{ t('view') }} {{ t('word') }}</h2>
                <p class="text-xs text-indigo-100 mt-0.5">View complete word details</p>
              </div>
            </div>
            <button @click="closeViewDialog" class="text-white hover:bg-white/20 rounded-lg p-2 transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24"
                stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <!-- Content -->
          <div class="p-6 space-y-6">
            <!-- Basic Information Section -->
            <div class="space-y-4">
              <h3
                class="text-sm font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wide flex items-center gap-2">
                <div class="w-1 h-4 bg-indigo-600 rounded"></div>
                Basic Information
              </h3>

              <div class="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 space-y-4">
                <div>
                  <label
                    class="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1.5 uppercase tracking-wide">{{
                      t('word') }}</label>
                  <p class="text-lg font-semibold text-gray-900 dark:text-white font-chinese">{{ viewingWord?.hanzi || '-' }}</p>
                </div>
                <div>
                  <label
                    class="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1.5 uppercase tracking-wide">{{
                      t('englishPinyin') }}</label>
                  <p class="text-base text-gray-900 dark:text-white font-medium">{{ viewingWord?.pinyin || '-' }}</p>
                </div>
                <div>
                  <label
                    class="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1.5 uppercase tracking-wide">{{
                      t('khmerPinyin') }}</label>
                  <p class="text-base text-gray-900 dark:text-white font-medium khmer-text">{{ viewingWord?.khmer_pinyin || '-' }}
                  </p>
                </div>
              </div>
            </div>

            <!-- Meanings Section -->
            <div class="space-y-4">
              <h3
                class="text-sm font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wide flex items-center gap-2">
                <div class="w-1 h-4 bg-green-600 rounded"></div>
                Meanings
              </h3>

              <div class="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 space-y-4">
                <div>
                  <label
                    class="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1.5 uppercase tracking-wide">{{
                      t('khmerMeaning') }}</label>
                  <p class="text-base text-gray-900 dark:text-white whitespace-pre-wrap break-words khmer-text">{{
                    viewingWord?.meaning_khmer || '-' }}</p>
                </div>
                <div>
                  <label
                    class="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1.5 uppercase tracking-wide">{{
                      t('englishMeaning') }}</label>
                  <p class="text-base text-gray-900 dark:text-white whitespace-pre-wrap break-words">{{
                    viewingWord?.meaning_english || '-' }}</p>
                </div>
              </div>
            </div>

            <!-- Example Sentence Section -->
            <div class="space-y-4">
              <h3
                class="text-sm font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wide flex items-center gap-2">
                <div class="w-1 h-4 bg-purple-600 rounded"></div>
                Example Sentence
              </h3>

              <div class="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 space-y-4">
                <div>
                  <label
                    class="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1.5 uppercase tracking-wide">{{
                      t('exampleSentence') }}</label>
                  <div v-if="viewingWord?.example_sentence && viewingWord?.example_sentence_pinyin" 
                    class="space-y-2">
                    <!-- Word-by-word Pinyin and Chinese -->
                    <div class="flex flex-wrap items-center gap-x-3 gap-y-1">
                      <template v-for="(char, index) in (viewingWord.example_sentence || '').split('')" :key="index">
                        <div v-if="char.trim() || /[\u4e00-\u9fff]/.test(char)" class="flex flex-col items-center">
                          <span class="text-xs font-medium text-blue-600 dark:text-blue-400 leading-tight">
                            {{ getPinyinForChar(viewingWord.example_sentence_pinyin || '', index) }}
                          </span>
                          <span class="text-base font-semibold text-gray-900 dark:text-white font-chinese leading-tight">
                            {{ char }}
                          </span>
                        </div>
                        <span v-else-if="!char.trim() && !/[\u4e00-\u9fff]/.test(char)" class="text-base text-gray-900 dark:text-white">{{ char }}</span>
                      </template>
                    </div>
                  </div>
                  <p v-else class="text-base text-gray-900 dark:text-white whitespace-pre-wrap break-words font-chinese">{{
                    viewingWord?.example_sentence || '-' }}</p>
                </div>
                <div>
                  <label
                    class="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1.5 uppercase tracking-wide">Example
                    Sentence Meaning (Khmer)</label>
                  <p class="text-base text-gray-900 dark:text-white whitespace-pre-wrap break-words khmer-text">{{
                    viewingWord?.example_sentence_meaning_khmer || '-' }}</p>
                </div>
              </div>
            </div>

            <!-- Metadata Section -->
            <div class="space-y-4">
              <h3
                class="text-sm font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wide flex items-center gap-2">
                <div class="w-1 h-4 bg-gray-600 rounded"></div>
                Metadata
              </h3>

              <div class="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 space-y-3">
                <div
                  class="flex items-center justify-between py-2 border-b border-gray-200 dark:border-gray-600 last:border-0">
                  <label class="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">Created
                    At</label>
                  <p class="text-sm text-gray-900 dark:text-white font-medium">{{ formatDate(viewingWord?.created_at) ||
                    '-' }}</p>
                </div>
                <div class="flex items-center justify-between py-2">
                  <label class="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">Updated
                    At</label>
                  <p class="text-sm text-gray-900 dark:text-white font-medium">{{ formatDate(viewingWord?.updated_at) ||
                    '-' }}</p>
                </div>
              </div>
            </div>

            <!-- Action Button -->
            <div class="pt-4 border-t border-gray-200 dark:border-gray-700">
              <button type="button" @click="closeViewDialog"
                class="w-full px-4 py-3 bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800 text-white rounded-lg transition-all font-medium shadow-lg shadow-indigo-500/50 flex items-center justify-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24"
                  stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
                {{ t('close') }}
              </button>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted, onUnmounted, watch } from 'vue'
import { addHistory } from '../utils/history'
import { useI18n } from '../composables/useI18n'
import { useToast } from '../composables/useToast'
import ConfirmationDialog from './ConfirmationDialog.vue'
import { useUIStore } from '../stores/ui'
import { api } from '../api/client'

const uiStore = useUIStore()
const { success, error } = useToast()

const isSidebarCollapsed = computed(() => uiStore.isSidebarCollapsed)
const { t } = useI18n()

// Use words from API
const words = ref([])
const loading = ref(false)
const searchQuery = ref('')

// Action menu state
const activeActionMenu = ref(null)

// Drawer state
const showDrawer = ref(false)
const editingWord = ref(null)

// View dialog state
const showViewDialog = ref(false)
const viewingWord = ref(null)

// Form state
const form = reactive({
  hanzi: '',
  pinyin: '',
  khmer_pinyin: '',
  meaning_khmer: '',
  meaning_english: '',
  example_sentence: '',
  example_sentence_pinyin: '',
  example_sentence_meaning_khmer: '',
  stroke_data: {}
})

// Form validation errors
const errors = reactive({
  hanzi: '',
  pinyin: '',
  khmer_pinyin: '',
  meaning_khmer: '',
  meaning_english: '',
  example_sentence: ''
})

// Confirmation dialogs state
const showAddConfirmDialog = ref(false)
const showEditConfirmDialog = ref(false)
const showDeleteDialog = ref(false)
const wordToDelete = ref(null)

// Fetch words from API - loads all words
const fetchWords = async () => {
  loading.value = true
  try {
    const params = {
      page_size: 10000 // Large page size to get all words at once
    }
    if (searchQuery.value) {
      params.search = searchQuery.value
    }
    const response = await api.getWords(params)
    // Handle paginated response
    if (Array.isArray(response)) {
      words.value = response
    } else if (response.results) {
      words.value = response.results
      // If there are more pages, fetch them all automatically
      if (response.next) {
        await fetchAllPages(response)
      }
    } else {
      words.value = []
    }
    // Data loaded
  } catch (err) {
    error('Failed to fetch words: ' + (err.response?.data?.detail || err.message))
    words.value = []
  } finally {
    loading.value = false
  }
}

// Fetch all pages if pagination exists
const fetchAllPages = async (firstPageResponse) => {
  try {
    let allWords = [...firstPageResponse.results]
    let currentPage = 2 // Start from page 2 since we already have page 1
    let hasMore = true
    
    // Keep fetching until no more pages
    while (hasMore) {
      const params = {
        page: currentPage,
        page_size: 10000
      }
      if (searchQuery.value) {
        params.search = searchQuery.value
      }
      
      const response = await api.getWords(params)
      
      if (Array.isArray(response)) {
        allWords = [...allWords, ...response]
        hasMore = response.length > 0
      } else if (response.results && response.results.length > 0) {
        allWords = [...allWords, ...response.results]
        hasMore = !!response.next // Check if there's a next page
        currentPage++
      } else {
        hasMore = false
      }
    }
    
    words.value = allWords
  } catch (err) {
    // Continue with what we have from first page
  }
}

// Computed properties for cards
const totalWords = computed(() => words.value?.length || 0)

const wordsWithExamples = computed(() => {
  if (!words.value || words.value.length === 0) return 0
  return words.value.filter(w => w && w.example_sentence && w.example_sentence.trim() !== '').length
})

const averageWordLength = computed(() => {
  if (!words.value || words.value.length === 0) return '0'
  const totalLength = words.value.reduce((sum, w) => sum + (w?.hanzi?.length || 0), 0)
  const avg = (totalLength / words.value.length).toFixed(1)
  return avg
})

const recentWordsCount = computed(() => {
  // Return words added in last 7 days
  const sevenDaysAgo = new Date()
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7)
  return words.value.filter(w => {
    if (!w.created_at) return false
    return new Date(w.created_at) >= sevenDaysAgo
  }).length
})

// Use words directly from API (search is handled server-side)
const filteredWords = computed(() => words.value || [])

// Debounce function for search
let searchTimeout = null
watch(searchQuery, () => {
  if (searchTimeout) {
    clearTimeout(searchTimeout)
  }
  searchTimeout = setTimeout(() => {
    fetchWords()
  }, 300)
})

// Drawer functions
const openAddDrawer = () => {
  editingWord.value = null
  resetForm()
  showDrawer.value = true
}

const closeDrawer = () => {
  showDrawer.value = false
  editingWord.value = null
  resetForm()
}

const resetForm = () => {
  form.hanzi = ''
  form.pinyin = ''
  form.khmer_pinyin = ''
  form.meaning_khmer = ''
  form.meaning_english = ''
  form.example_sentence = ''
  form.example_sentence_pinyin = ''
  form.example_sentence_meaning_khmer = ''
  form.stroke_data = {}
  Object.keys(errors).forEach(key => errors[key] = '')
}

// Action menu functions
const toggleActionMenu = (wordId) => {
  activeActionMenu.value = activeActionMenu.value === wordId ? null : wordId
}

const handleEdit = (word) => {
  editingWord.value = word
  form.hanzi = word.hanzi || ''
  form.pinyin = word.pinyin || ''
  form.khmer_pinyin = word.khmer_pinyin || ''
  form.meaning_khmer = word.meaning_khmer || ''
  form.meaning_english = word.meaning_english || ''
  form.example_sentence = word.example_sentence || ''
  form.example_sentence_pinyin = word.example_sentence_pinyin || ''
  form.example_sentence_meaning_khmer = word.example_sentence_meaning_khmer || ''
  form.stroke_data = word.stroke_data || {}
  activeActionMenu.value = null
  showDrawer.value = true
}

const handleDelete = (word) => {
  wordToDelete.value = word
  showDeleteDialog.value = true
  activeActionMenu.value = null
}

const handleView = async (word) => {
  try {
    // Fetch full word details if needed
    const fullWord = await api.getWord(word.id)
    viewingWord.value = fullWord
    activeActionMenu.value = null
    showViewDialog.value = true
  } catch (err) {
    error('Failed to fetch word details: ' + (err.response?.data?.detail || err.message))
    viewingWord.value = word
    activeActionMenu.value = null
    showViewDialog.value = true
  }
}

const closeViewDialog = () => {
  showViewDialog.value = false
  viewingWord.value = null
}

// Get pinyin for a specific character index
const getPinyinForChar = (pinyin, charIndex) => {
  if (!pinyin) return ''
  const pinyinWords = pinyin.trim().split(/\s+/)
  // If pinyin has spaces, map each space-separated word to a character
  if (pinyinWords.length > 1) {
    return pinyinWords[charIndex] || ''
  }
  // If no spaces, return empty (can't align word-by-word)
  return ''
}

// Format date for display
const formatDate = (dateString) => {
  if (!dateString) return '-'
  try {
    const date = new Date(dateString)
    return date.toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  } catch (error) {
    return dateString
  }
}

// Form validation
const validateForm = () => {
  Object.keys(errors).forEach(key => errors[key] = '')
  let hasErrors = false

  if (!form.hanzi.trim()) {
    errors.hanzi = 'Chinese character (hanzi) is required'
    hasErrors = true
  }

  if (!form.pinyin.trim()) {
    errors.pinyin = t('pinyinRequired')
    hasErrors = true
  }

  if (!form.khmer_pinyin.trim()) {
    errors.khmer_pinyin = t('khmerPinyinRequired')
    hasErrors = true
  }

  if (!form.meaning_khmer.trim()) {
    errors.meaning_khmer = t('khmerMeaningRequired')
    hasErrors = true
  }

  if (!form.meaning_english.trim()) {
    errors.meaning_english = t('englishMeaningRequired')
    hasErrors = true
  }

  return !hasErrors
}

// Handle form submit
const handleSubmit = () => {
  if (!validateForm()) {
    error('Validation Error: Please fill in all required fields with valid values.')
    return
  }

  // Show confirmation dialog
  if (editingWord.value) {
    showEditConfirmDialog.value = true
  } else {
    showAddConfirmDialog.value = true
  }
}

// Confirm Add
const confirmAdd = async () => {
  try {
    const wordData = {
      hanzi: form.hanzi,
      pinyin: form.pinyin,
      khmer_pinyin: form.khmer_pinyin,
      meaning_khmer: form.meaning_khmer,
      meaning_english: form.meaning_english,
      example_sentence: form.example_sentence || null,
      example_sentence_pinyin: form.example_sentence_pinyin || null,
      example_sentence_meaning_khmer: form.example_sentence_meaning_khmer || null,
      stroke_data: form.stroke_data || {}
    }

    const newWord = await api.createWord(wordData)

    // Refresh words list
    await fetchWords()

    // Log add history
    addHistory('add', {
      type: 'word',
      itemName: form.hanzi,
      itemId: newWord.id,
      description: `Word "${form.hanzi}" added`,
      user: 'Admin'
    })
    showAddConfirmDialog.value = false
    closeDrawer()
    success(`${t('wordAdded')}: "${form.hanzi}" ${t('wordAddedSuccess')}`)
  } catch (err) {
    showAddConfirmDialog.value = false
    error('Error: Failed to add word. ' + (err.response?.data?.detail || err.message))
  }
}

// Confirm Edit
const confirmEdit = async () => {
  try {
    const wordData = {
      hanzi: form.hanzi,
      pinyin: form.pinyin,
      khmer_pinyin: form.khmer_pinyin,
      meaning_khmer: form.meaning_khmer,
      meaning_english: form.meaning_english,
      example_sentence: form.example_sentence || null,
      example_sentence_pinyin: form.example_sentence_pinyin || null,
      example_sentence_meaning_khmer: form.example_sentence_meaning_khmer || null,
      stroke_data: form.stroke_data || {}
    }

    await api.updateWord(editingWord.value.id, wordData)

    // Refresh words list
    await fetchWords()

    // Log update history
    addHistory('update', {
      type: 'word',
      itemName: form.hanzi,
      itemId: editingWord.value.id,
      description: `Word "${form.hanzi}" updated`,
      user: 'Admin'
    })
    showEditConfirmDialog.value = false
    closeDrawer()
    success(`${t('wordUpdated')}: "${form.hanzi}" ${t('wordUpdatedSuccess')}`)
  } catch (err) {
    showEditConfirmDialog.value = false
    error('Error: Failed to update word. ' + (err.response?.data?.detail || err.message))
  }
}

// Confirm Delete
const confirmDelete = async () => {
  try {
    if (wordToDelete.value) {
      const wordName = wordToDelete.value.hanzi || wordToDelete.value.word
      await api.deleteWord(wordToDelete.value.id)

      // Refresh words list
      await fetchWords()

      // Log delete history
      addHistory('delete', {
        type: 'word',
        itemName: wordName,
        itemId: wordToDelete.value.id,
        description: `Word "${wordName}" deleted`,
        user: 'Admin'
      })
      showDeleteDialog.value = false
      wordToDelete.value = null
      success(`${t('wordDeleted')}: "${wordName}" ${t('wordDeletedSuccess')}`)
    }
  } catch (err) {
    showDeleteDialog.value = false
    error('Error: Failed to delete word. ' + (err.response?.data?.detail || err.message))
  }
}

// Close action menu when clicking outside
const handleClickOutside = (event) => {
  if (!event.target.closest('.relative')) {
    activeActionMenu.value = null
  }
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
  fetchWords()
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
</style>
