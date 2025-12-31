<template>
  <div
    :class="['admin-font transition-all duration-300 -mt-[74px] -mx-1 sm:-mx-2', isSidebarCollapsed ? 'max-w-full' : 'max-w-7xl']">
    <div class="flex flex-col lg:flex-row gap-2 sm:gap-3 md:gap-4 h-auto lg:h-[calc(100vh-80px)]">
      <!-- Left Sidebar: Word Selection -->
      <div
        class="w-full lg:w-80 bg-white dark:bg-gray-800 rounded-sm shadow border border-gray-200 dark:border-gray-700 flex flex-col">
        <!-- Sidebar Header -->
        <div
          class="p-1.5 sm:p-2 border-b border-gray-200 dark:border-gray-700 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-gray-800 dark:to-gray-750">
          <div class="flex items-center justify-between mb-1.5 sm:mb-2">
            <h2 class="text-base sm:text-lg font-bold text-gray-900 dark:text-white flex items-center gap-1.5 sm:gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 sm:h-5 sm:w-5 text-blue-600 dark:text-blue-400" fill="none"
                viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              {{ t('selectWords') || 'Select Words' }}
            </h2>
          </div>
          <div class="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2">
            <div
              class="flex items-center gap-1.5 sm:gap-2 px-2 sm:px-3 py-1 sm:py-1.5 bg-white dark:bg-gray-700 rounded-md border border-gray-200 dark:border-gray-600">
              <span class="text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300">
                <span class="text-blue-600 dark:text-blue-400 font-bold">{{ selectedWordsCount }}</span>
                <span class="text-gray-400 dark:text-gray-500 mx-0.5 sm:mx-1">/</span>
                <span class="text-gray-600 dark:text-gray-400">{{ words.length }}</span>
              </span>
            </div>
            <div class="flex items-center gap-1 sm:gap-1.5">
              <button @click="selectAll"
                class="px-2 sm:px-2.5 py-1 text-[10px] sm:text-xs font-medium text-blue-600 dark:text-blue-400 bg-blue-100 dark:bg-blue-900/30 hover:bg-blue-200 dark:hover:bg-blue-900/50 rounded-md transition-colors border border-blue-200 dark:border-blue-800 touch-target">
                {{ t('selectAll') || 'Select All' }}
              </button>
              <button @click="deselectAll"
                class="px-2 sm:px-2.5 py-1 text-[10px] sm:text-xs font-medium text-gray-600 dark:text-gray-400 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-md transition-colors border border-gray-200 dark:border-gray-600 touch-target">
                {{ t('deselectAll') || 'Deselect All' }}
              </button>
            </div>
          </div>
        </div>

        <!-- Search in Sidebar -->
        <div class="p-1.5 sm:p-2 border-b border-gray-200 dark:border-gray-700">
          <div class="relative">
            <div class="absolute inset-y-0 left-0 pl-2 sm:pl-3 flex items-center pointer-events-none">
              <svg class="h-3 w-3 sm:h-4 sm:w-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input v-model="searchQuery" type="text" :placeholder="t('search') || 'Search words...'"
              class="w-full pl-8 sm:pl-10 pr-2 sm:pr-4 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-300 dark:border-gray-600 rounded-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white" />
          </div>
        </div>

        <!-- Scrollable Word List -->
        <div class="flex-1 overflow-y-auto">
          <div v-if="loading" class="p-8 text-center text-sm text-gray-500 dark:text-gray-400">
            {{ t('loading') || 'Loading...' }}
          </div>
          <div v-else-if="filteredWords.length === 0" class="p-8 text-center text-sm text-gray-500 dark:text-gray-400">
            {{ t('noWordsFound') || 'No words found' }}
          </div>
          <div v-else class="p-1.5 sm:p-2 space-y-1">
            <label v-for="word in filteredWords" :key="word.id"
              class="flex items-start gap-2 sm:gap-3 p-2 sm:p-3 rounded-sm hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer transition-colors border border-transparent hover:border-gray-200 dark:hover:border-gray-600"
              :class="{ 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800': selectedWords.includes(word.id) }">
              <input type="checkbox" :checked="selectedWords.includes(word.id)" @change="toggleWordSelection(word.id)"
                class="w-3 h-3 sm:w-4 sm:h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500 dark:bg-gray-600 dark:border-gray-500 touch-target" />
              <div class="flex-1 min-w-0">
                <!-- Word-by-word Pinyin and Chinese -->
                <div>
                  <div class="flex flex-wrap items-center gap-x-1 sm:gap-x-2">
                    <div v-for="(char, index) in (word.hanzi || '').split('')" :key="index"
                      class="flex flex-col items-center">
                      <!-- English Pinyin (Top) -->
                      <span class="text-[10px] sm:text-xs font-medium text-blue-600 dark:text-blue-400 leading-tight">
                        {{ getPinyinForChar(word.pinyin, index, (word.hanzi || '').length) }}
                      </span>
                      <!-- Chinese Character (Middle) -->
                      <span class="text-base sm:text-lg md:text-xl font-bold text-gray-900 dark:text-white font-chinese leading-tight">
                        {{ char }}
                      </span>
                      <!-- Khmer Pinyin (Bottom) -->
                      <span class="text-[10px] sm:text-xs font-medium text-gray-500 dark:text-gray-400 leading-tight khmer-text">
                        {{ getPinyinForChar(word.khmer_pinyin, index, (word.hanzi || '').length) }}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </label>
          </div>
        </div>
      </div>

      <!-- Main Content Area -->
      <div
        class="flex-1 flex flex-col bg-white dark:bg-gray-800 rounded-sm shadow border border-gray-200 dark:border-gray-700">
        <!-- Action Buttons -->
        <div class="p-2 sm:p-3 md:p-4 border-b border-gray-200 dark:border-gray-700 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2">
          <h2 class="text-base sm:text-lg font-semibold text-gray-900 dark:text-white">
            {{ t('preview') || 'Preview' }} ({{ selectedWordsCount }} {{ t('words') || 'words' }})
          </h2>
          <div class="flex gap-2">
            <button @click="downloadSelected" :disabled="selectedWords.length === 0"
              class="flex-1 sm:flex-none px-3 sm:px-4 py-1.5 sm:py-2 bg-green-600 hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white rounded-sm transition-colors flex items-center justify-center gap-1.5 sm:gap-2 text-xs sm:text-sm touch-target print-hide">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 sm:h-5 sm:w-5" fill="none" viewBox="0 0 24 24"
                stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              {{ t('download') || 'Download' }}
            </button>
            <button @click="printSelected" :disabled="selectedWords.length === 0"
              class="flex-1 sm:flex-none px-3 sm:px-4 py-1.5 sm:py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white rounded-sm transition-colors flex items-center justify-center gap-1.5 sm:gap-2 text-xs sm:text-sm touch-target print-hide">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 sm:h-5 sm:w-5" fill="none" viewBox="0 0 24 24"
                stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
              </svg>
              {{ t('print') || 'Print' }}
            </button>
          </div>
        </div>

        <!-- Scrollable Preview Area -->
        <div class="flex-1 overflow-y-auto p-4 bg-gray-50 dark:bg-gray-900">
          <div v-if="selectedWords.length === 0" class="flex items-center justify-center h-full">
            <div class="text-center">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-16 w-16 text-gray-400 mx-auto mb-4" fill="none"
                viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <p class="text-gray-500 dark:text-gray-400">{{ t('selectWordsToPreview') || 'Select words to preview' }}
              </p>
            </div>
          </div>
          <div v-else>
            <!-- Render pages with 1 word per page -->
            <div v-for="(pageWords, pageIndex) in paginatedSelectedWords" :key="pageIndex" class="practice-page">
              <!-- Header Logo at Top -->
              <div class="header-logo">
                <img :src="logoImage" alt="Logo" class="header-logo-image" />
              </div>

              <!-- Watermark Logo -->
              <img :src="logoImage" alt="Watermark" class="watermark-logo" />

              <!-- Word Section -->
              <div v-if="pageWords[0]" class="word-section relative z-10">
                <PracticeSection :word="pageWords[0]" :word-index="0" />
              </div>

              <!-- Footer: Prepared by and Page Number -->
              <div class="page-footer relative z-10">
                <div class="prepared-by">{{ t('preparedBy') || 'Prepared by' }}: Moeng Kimheang</div>
                <div class="page-number">第{{ pageIndex + 1 }}页</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { api } from '../api/client'
import PracticeSection from '../components/PracticeSection.vue'
import StrokeFanning from '../components/StrokeFanning.vue'
import { useToast } from '../composables/useToast'
import { useUIStore } from '../stores/ui'
import { useI18n } from '../composables/useI18n'
import logoImage from '../assets/images/Donakseuksa.png'
import HanziWriter from 'hanzi-writer'

const { error, success } = useToast()
const uiStore = useUIStore()
const { t } = useI18n()
const isSidebarCollapsed = computed(() => uiStore.isSidebarCollapsed)


// Words data
const words = ref([])
const loading = ref(false)
const searchQuery = ref('')
const selectedWords = ref([]) // Array of word IDs
const wordsPerPage = 1 // 1 word per page

// Fetch words from API - loads all words
const fetchWords = async () => {
  loading.value = true
  try {
    const params = {
      page_size: 10000 // Large page size to get all words at once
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

// Initialize on mount
onMounted(() => {
  fetchWords()
})

// Filter words based on search
const filteredWords = computed(() => {
  if (!searchQuery.value.trim()) {
    return words.value
  }
  const query = searchQuery.value.toLowerCase()
  return words.value.filter(word => {
    return (word.hanzi && word.hanzi.toLowerCase().includes(query)) ||
      (word.pinyin && word.pinyin.toLowerCase().includes(query)) ||
      (word.khmer_pinyin && word.khmer_pinyin.toLowerCase().includes(query)) ||
      (word.meaning_english && word.meaning_english.toLowerCase().includes(query))
  })
})

// Selected words count
const selectedWordsCount = computed(() => selectedWords.value.length)

// Get selected word objects
const selectedWordObjects = computed(() => {
  return words.value.filter(word => selectedWords.value.includes(word.id))
})

// Paginate selected words (2 words per page)
const paginatedSelectedWords = computed(() => {
  const pages = []
  for (let i = 0; i < selectedWordObjects.value.length; i += wordsPerPage) {
    pages.push(selectedWordObjects.value.slice(i, i + wordsPerPage))
  }
  return pages
})

// Get pinyin for a specific character index
const getPinyinForChar = (pinyin, charIndex, totalChars) => {
  if (!pinyin) return ''
  const trimmedPinyin = pinyin.trim()
  const pinyinWords = trimmedPinyin.split(/\s+/)

  // If pinyin has spaces, map each space-separated word to a character
  if (pinyinWords.length > 1) {
    return pinyinWords[charIndex] || ''
  }

  // If no spaces and single character, show the full pinyin
  if (totalChars === 1) {
    return trimmedPinyin
  }

  // If no spaces but multiple characters, show full pinyin only for first character
  // (This handles edge cases where pinyin isn't properly space-separated)
  if (charIndex === 0) {
    return trimmedPinyin
  }

  // For other characters when pinyin has no spaces, return empty
  // (Data should ideally have spaces for multi-character words)
  return ''
}

// Toggle word selection
const toggleWordSelection = (wordId) => {
  const index = selectedWords.value.indexOf(wordId)
  if (index > -1) {
    selectedWords.value.splice(index, 1)
  } else {
    selectedWords.value.push(wordId)
  }
}

// Select all words
const selectAll = () => {
  selectedWords.value = filteredWords.value.map(word => word.id)
}

// Deselect all words
const deselectAll = () => {
  selectedWords.value = []
}

// Helper function to convert image to data URL
const imageToDataURL = (imagePath) => {
  return new Promise((resolve) => {
    const img = new Image()
    // Try with crossOrigin first, fallback without if it fails
    img.onload = () => {
      try {
        const canvas = document.createElement('canvas')
        canvas.width = img.width
        canvas.height = img.height
        const ctx = canvas.getContext('2d')
        ctx.drawImage(img, 0, 0)
        resolve(canvas.toDataURL('image/png'))
      } catch (err) {
        resolve('') // Return empty string if conversion fails
      }
    }
    img.onerror = () => {
      // Try without crossOrigin as fallback
      const img2 = new Image()
      img2.onload = () => {
        try {
          const canvas = document.createElement('canvas')
          canvas.width = img2.width
          canvas.height = img2.height
          const ctx = canvas.getContext('2d')
          ctx.drawImage(img2, 0, 0)
          resolve(canvas.toDataURL('image/png'))
        } catch (err) {
          resolve('')
        }
      }
      img2.onerror = () => resolve('')
      img2.src = imagePath
    }
    img.crossOrigin = 'anonymous'
    img.src = imagePath
  })
}

// Helper function to get first character from word
const getFirstCharacter = (word) => {
  const char = word.word || word.hanzi || ''
  return Array.from(char)[0] || ''
}

// Helper function to load stroke data for a character
const loadStrokeDataForChar = async (char) => {
  if (!char) return { strokes: [], transform: '' }

  try {
    const charData = await HanziWriter.loadCharacterData(char)
    if (charData && charData.strokes && charData.strokes.length > 0) {
      // Use larger size for practice grid cells (150) to make characters bigger
      const svgSize = 100
      const transformData = HanziWriter.getScalingTransform(svgSize, svgSize)
      return {
        strokes: charData.strokes,
        transform: transformData.transform
      }
    }
  } catch (err) {
    // Failed to load stroke data
  }
  return { strokes: [], transform: '' }
}

// Helper function to generate stroke order HTML
const generateStrokeOrderHTML = (strokeData, pageIndex) => {
  if (!strokeData.strokes || strokeData.strokes.length === 0) {
    return '<div class="stroke-order-placeholder">Stroke order not available</div>'
  }

  const svgSize = 30
  let strokeHTML = ''

  // Generate each stroke step
  for (let stepIndex = 0; stepIndex < strokeData.strokes.length; stepIndex++) {
    const stepNum = stepIndex + 1
    strokeHTML += `
      <div class="stroke-step">
        <svg viewBox="0 0 ${svgSize} ${svgSize}" class="stroke-svg" preserveAspectRatio="xMidYMid meet">
          <defs>
            <pattern id="grid-stroke-${pageIndex}-${stepIndex}" width="7.5" height="7.5" patternUnits="userSpaceOnUse">
              <path d="M 7.5 0 L 0 0 0 7.5" fill="none" stroke="#e5e7eb" stroke-width="0.5" />
            </pattern>
          </defs>
          <rect width="${svgSize}" height="${svgSize}" fill="url(#grid-stroke-${pageIndex}-${stepIndex})" />
          <line x1="0" y1="${svgSize / 2}" x2="${svgSize}" y2="${svgSize / 2}" stroke="#d1d5db" stroke-width="0.5" />
          <line x1="${svgSize / 2}" y1="0" x2="${svgSize / 2}" y2="${svgSize}" stroke="#d1d5db" stroke-width="0.5" />
          <g transform="${strokeData.transform}">
            ${strokeData.strokes.slice(0, stepIndex).map((stroke, i) =>
      `<path d="${stroke}" fill="#000" stroke="#000" stroke-width="0.5" />`
    ).join('')}
            ${stepIndex < strokeData.strokes.length ?
        `<path d="${strokeData.strokes[stepIndex]}" fill="#ef4444" stroke="#ef4444" stroke-width="2" />` : ''
      }
          </g>
        </svg>
        <div class="step-number">${stepNum}</div>
      </div>
    `
  }

  return `<div class="stroke-sequence">${strokeHTML}</div>`
}

// Helper function to generate HTML for a single practice page
const generatePracticePageHTML = async (word, pageIndex, logoDataURL) => {
  const character = word.word || word.hanzi || ''
  const pinyin = word.englishPinyin || word.pinyin || ''
  const khmerPinyin = word.khmer_pinyin || ''
  const meaningEnglish = word.meaning_english || ''
  const meaningKhmer = word.meaning_khmer || ''
  const firstChar = getFirstCharacter(word)

  // Load stroke data for the first character (for stroke order display)
  let strokeDataForOrder = { strokes: [], transform: '' }
  if (firstChar) {
    try {
      const charData = await HanziWriter.loadCharacterData(firstChar)
      if (charData && charData.strokes && charData.strokes.length > 0) {
        const svgSize = 30 // Size for stroke order display (matches CompactStrokeOrder)
        const transformData = HanziWriter.getScalingTransform(svgSize, svgSize)
        strokeDataForOrder = {
          strokes: charData.strokes,
          transform: transformData.transform
        }
      }
    } catch (err) {
      // Failed to load stroke data for stroke order
    }
  }
  const strokeOrderHTML = generateStrokeOrderHTML(strokeDataForOrder, pageIndex)

  // Load stroke data with larger size for practice grid cells
  let strokeData = { strokes: [], transform: '' }
  if (firstChar) {
    try {
      const charData = await HanziWriter.loadCharacterData(firstChar)
      if (charData && charData.strokes && charData.strokes.length > 0) {
        const svgSize = 100 // Larger size for practice grid cells
        const transformData = HanziWriter.getScalingTransform(svgSize, svgSize)
        strokeData = {
          strokes: charData.strokes,
          transform: transformData.transform
        }
      }
    } catch (err) {
      // Failed to load stroke data for practice grid
    }
  }

  // Calculate number of columns based on stroke count
  // When stroke count <= 7: show 8 columns (minimum)
  // When stroke count > 7: show strokeCount + 1 columns
  // Column 1 = full character, Columns 2+ = progressive strokes
  let columnCount = 8 // Default minimum
  if (strokeData.strokes && strokeData.strokes.length > 0) {
    const strokeCount = strokeData.strokes.length
    // Minimum 8 columns, otherwise strokeCount + 1
    columnCount = Math.max(8, strokeCount + 1)
  }

  // Calculate number of rows based on column count
  // When columnCount is 10, show 9 pinyin rows + 9 character rows = 18 rows total
  // Otherwise, show 8 pinyin rows + 8 character rows = 16 rows total
  const totalRows = columnCount === 10 ? 18 : 16

  // Generate practice grid with alternating pinyin and character rows
  let gridHTML = ''

  // Generate rows alternating: pinyin, character, pinyin, character, etc.
  for (let row = 0; row < totalRows; row++) {
    const isPinyinRow = row % 2 === 0 // Even rows are pinyin rows
    const isPinyinWithText = isPinyinRow && row <= 6 // Only first 4 pinyin rows (0, 2, 4, 6) show pinyin text, rest are empty

    if (isPinyinRow) {
      // Pinyin row (with text for first 4 rows, empty for last 4 rows)
      gridHTML += '<div class="pinyin-row">'
      for (let col = 0; col < columnCount; col++) {
        const isFirst = col === 0
        gridHTML += `
          <div class="pinyin-cell">
            <svg class="pinyin-grid-pattern" viewBox="0 0 100 100" preserveAspectRatio="none">
              <defs>
                <pattern id="pinyin-grid-${pageIndex}-${row}-${col}" x="0" y="0" width="10" height="10" patternUnits="userSpaceOnUse">
                  <path d="M 10 0 L 0 0 0 10" fill="none" stroke="#60a5fa" stroke-width="0.3" stroke-dasharray="1,1" />
                </pattern>
              </defs>
              <rect width="100" height="100" fill="url(#pinyin-grid-${pageIndex}-${row}-${col})" />
              <line x1="50" y1="0" x2="50" y2="100" stroke="#60a5fa" stroke-width="0.5" stroke-dasharray="2,2" />
              <line x1="0" y1="50" x2="100" y2="50" stroke="#60a5fa" stroke-width="0.5" stroke-dasharray="2,2" />
            </svg>
            ${isPinyinWithText ? `<div class="pinyin-text-cell ${isFirst ? 'pinyin-bold' : 'pinyin-light'}">${pinyin}</div>` : ''}
          </div>
        `
      }
      gridHTML += '</div>'
    } else {
      // Character row
      const charRowIndex = Math.floor(row / 2) // Character row index
      const hasCharacter = charRowIndex < 4 // First 4 character rows have tracing characters
      gridHTML += '<div class="grid-row">'
      for (let col = 0; col < columnCount; col++) {
        const colIndex = col + 1 // Column number (1 to columnCount)
        // Get stroke count for this column (progressive strokes)
        let strokeSVG = ''
        if (hasCharacter && strokeData.strokes && strokeData.strokes.length > 0) {
          const totalStrokes = strokeData.strokes.length
          let strokeCount = 0

          // All character rows: Column 1 = full character, Column 2 = stroke 1, Column 3 = strokes 1+2, etc.
          if (colIndex === 1) {
            strokeCount = totalStrokes // Full character in first column
          } else {
            // Progressive strokes: Column 2 = 1 stroke, Column 3 = 2 strokes (1+2), Column 4 = 3 strokes (1+2+3), etc.
            // Continue progression through all columns, including when it reaches full character
            strokeCount = Math.min(colIndex - 1, totalStrokes)
          }

          if (strokeCount > 0) {
            // Generate SVG with progressive strokes in full color
            const strokesToShow = strokeData.strokes.slice(0, strokeCount)
            // First column of first character row only should be full color (dark)
            const isFullColor = charRowIndex === 0 && colIndex === 1
            const fillColor = isFullColor ? '#000' : '#e5e7eb'
            const strokeColor = isFullColor ? '#000' : '#e5e7eb'
            const strokeWidth = isFullColor ? '2' : '1'
            const opacity = isFullColor ? '1' : '0.6'
            strokeSVG = `
              <svg class="stroke-character" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet">
                <g transform="${strokeData.transform}">
                  ${strokesToShow.map((stroke, i) =>
              `<path d="${stroke}" fill="${fillColor}" stroke="${strokeColor}" stroke-width="${strokeWidth}" opacity="${opacity}" />`
            ).join('')}
                </g>
              </svg>
            `
          }
        }

        // Show full character text only if no stroke data and first column of first character row
        const showFullChar = hasCharacter && (!strokeData.strokes || strokeData.strokes.length === 0) && colIndex === 1 && charRowIndex === 0

        gridHTML += `
          <div class="grid-cell">
            ${showFullChar ? `<div class="tracing-character">${firstChar}</div>` : ''}
            ${strokeSVG}
            <svg class="grid-pattern" viewBox="0 0 100 100" preserveAspectRatio="none">
              <defs>
                <pattern id="grid-${pageIndex}-${charRowIndex}-${col}" x="0" y="0" width="10" height="10" patternUnits="userSpaceOnUse">
                  <path d="M 10 0 L 0 0 0 10" fill="none" stroke="#60a5fa" stroke-width="0.3" stroke-dasharray="1,1" />
                </pattern>
              </defs>
              <rect width="100" height="100" fill="url(#grid-${pageIndex}-${charRowIndex}-${col})" />
              <line x1="50" y1="0" x2="50" y2="100" stroke="#60a5fa" stroke-width="0.5" stroke-dasharray="2,2" />
              <line x1="0" y1="50" x2="100" y2="50" stroke="#60a5fa" stroke-width="0.5" stroke-dasharray="2,2" />
            </svg>
          </div>
        `
      }
      gridHTML += '</div>'
    }
  }

  return `
    <div class="practice-page">
      <!-- Header Logo -->
      <div class="header-logo">
        <img src="${logoDataURL}" alt="Logo" class="header-logo-image" />
      </div>

      <!-- Word Section -->
      <div class="word-section">
        <div class="practice-section">
          <!-- Top Section: Word Info + Stroke Order -->
          <div class="top-section">
            <!-- Left: Word Information -->
            <div class="word-info">
              <div class="main-row">
                <!-- Character Column -->
                <div class="character-column">
                  <div class="pinyin-text">${pinyin}</div>
                  <div class="chinese-character">${character}</div>
                  ${khmerPinyin ? `<div class="khmer-pinyin-text">${khmerPinyin}</div>` : ''}
                </div>
                <!-- Meanings Column -->
                <div class="meanings-column">
                  ${meaningEnglish ? `<div class="english-meaning"><span class="value">${meaningEnglish}</span></div>` : ''}
                  ${meaningKhmer ? `<div class="khmer-translation"><span class="value">${meaningKhmer}</span></div>` : ''}
                </div>
              </div>
            </div>
            <!-- Right: Stroke Order -->
            <div class="stroke-order-section">
              <div class="stroke-order-title">笔顺</div>
              <div class="stroke-order-grid">
                ${strokeOrderHTML}
              </div>
            </div>
          </div>

          <!-- Practice Grid -->
          <div class="practice-grid">
            ${gridHTML}
          </div>
        </div>
      </div>

      <!-- Footer -->
      <div class="page-footer">
        <div class="prepared-by">${t('preparedBy') || 'Prepared by'}: Moeng Kimheang</div>
        <div class="page-number">第${pageIndex + 1}页</div>
      </div>
    </div>
  `
}

// Helper function to generate complete HTML document with all practice pages
const generateCompleteHTML = async (words, logoDataURL) => {
  let pagesHTML = ''
  for (let i = 0; i < words.length; i++) {
    pagesHTML += await generatePracticePageHTML(words[i], i, logoDataURL)
  }

  return `
      <!DOCTYPE html>
      <html>
      <head>
        <title>Chinese Character Practice Book</title>
      <meta charset="UTF-8">
        <style>
        @import url('https://fonts.googleapis.com/css2?family=Noto+Sans+Khmer:wght@100;200;300;400;500;600;700;800;900&display=swap');
        
          @page {
            size: A4;
            margin: 0;
          }
        
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        
          body {
            margin: 0;
            padding: 0;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif;
          background: white;
          }
        
          .practice-page {
            width: 210mm;
            min-height: 297mm;
            background: white;
          padding: 10mm;
          page-break-after: always;
          position: relative;
        }
        
        .header-logo {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 20;
          pointer-events: none;
        }
        
        .header-logo-image {
          max-width: 700px;
          max-height: 550px;
          width: auto;
          height: auto;
          object-fit: contain;
          opacity: 0.05;
          margin: auto;
        }
        
          .word-section {
          position: relative;
          z-index: 10;
          }
        
        .practice-section {
          width: 100%;
            margin-bottom: 0;
          position: relative;
          z-index: 1;
        }
        
        .top-section {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 20px;
          gap: 20px;
        }
        
        .word-info {
          flex: 1;
          display: flex;
          flex-direction: column;
        }
        
        .main-row {
          display: flex;
          align-items: flex-start;
          gap: 20px;
        }
        
        .character-column {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 4px;
        }
        
        .pinyin-text {
          font-size: 16px;
          color: #2563eb;
          font-weight: 500;
          line-height: 1.2;
        }
        
        .chinese-character {
          font-size: 48px;
          font-weight: bold;
          color: #000;
          line-height: 1;
          font-family: 'FZKai-Z03', 'SimKai', 'KaiTi', 'STKaiti', serif;
        }
        
        .khmer-pinyin-text {
          font-size: 20px;
          color: #666;
          font-weight: 500;
          line-height: 1.2;
          font-family: 'Noto Sans Khmer', 'Khmer OS', 'Khmer', sans-serif;
        }
        
        .meanings-column {
          display: flex;
          flex-direction: column;
          gap: 8px;
          justify-content: center;
        }
        
        .english-meaning {
          font-size: 16px;
        }
        
        .english-meaning .value {
          color: #555;
        }
        
        .khmer-translation {
          font-size: 16px;
          font-family: 'Noto Sans Khmer', 'Khmer OS', 'Khmer', sans-serif;
        }
        
        .khmer-translation .value {
          color: #555;
          font-family: 'Noto Sans Khmer', 'Khmer OS', 'Khmer', sans-serif;
        }
        
        .stroke-order-section {
          flex: 0 0 auto;
          min-width: 200px;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        
        .stroke-order-title {
          font-size: 18px;
          font-weight: bold;
          color: #333;
          text-align: center;
          padding: 4px 0;
          border-bottom: 2px solid #333;
          margin-bottom: 4px;
        }
        
        .stroke-order-grid {
          max-height: 200px;
          overflow-x: hidden;
          overflow-y: auto;
        }
        
        .stroke-sequence {
          display: flex;
          flex-wrap: nowrap;
          gap: 5px;
          justify-content: flex-start;
          overflow-x: hidden;
        }
        
        .stroke-step {
          position: relative;
          width: 37px;
          height: 40px;
          flex-shrink: 0;
          border: 1px solid #d1d5db;
          background: white;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        
        .stroke-svg {
          width: 100%;
          height: 100%;
        }
        
        .step-number {
          position: absolute;
          top: -4px;
          left: -3px;
          font-size: 8px;
          font-weight: bold;
          color: #666;
          padding: 2px 4px;
          border-radius: 2px;
        }
        
        .stroke-order-placeholder {
          font-size: 12px;
          color: #999;
          text-align: center;
          padding: 20px;
        }
        
        .practice-grid {
          border: 2px solid #9ca3af;
          background: #f0fdf4;
          width: 100%;
        }
        
        .pinyin-row {
          display: flex;
          border-bottom: 1px solid #9ca3af;
          background: #f0fdf4;
        }
        
        .pinyin-cell {
          flex: 1;
          border-right: 1px solid #9ca3af;
          min-width: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 4px;
          min-height: 30px;
          width: 100%;
          position: relative;
        }
        
        .pinyin-cell:last-child {
          border-right: none;
        }
        
        .pinyin-grid-pattern {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
          z-index: 0;
        }
        
        .pinyin-text-cell {
          font-size: 14px;
          text-align: center;
          position: relative;
          z-index: 1;
        }
        
        .pinyin-bold {
          color: #000;
          font-weight: 500;
        }
        
        .pinyin-light {
          color: #d1d5db;
          font-weight: 400;
        }
        
        .grid-row {
          display: flex;
          border-bottom: 1px solid #9ca3af;
          background: white;
        }
        
        .grid-row:last-child {
          border-bottom: 1px solid #9ca3af;
        }
        
        .grid-cell {
          flex: 1;
          border-right: 1px solid #9ca3af;
          min-width: 0;
          position: relative;
          aspect-ratio: 1.15 / 1;
        }
        
        .grid-cell:last-child {
          border-right: none;
        }
        
        .grid-pattern {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
          z-index: 1;
        }
        
        .stroke-character {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
          z-index: 5;
        }
        
        .tracing-character {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 3em;
          color: #F4F4F6;
          font-family: 'FZKai-Z03', 'SimKai', 'KaiTi', 'STKaiti', serif;
          z-index: 5;
          opacity: 0.3;
          pointer-events: none;
        }
        
        .stroke-character {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
          z-index: 5;
        }
        
        .page-footer {
            position: absolute;
            bottom: 10mm;
            left: 15mm;
          right: 15mm;
          display: flex;
          justify-content: space-between;
          align-items: center;
            font-size: 12px;
            color: #666;
          z-index: 10;
          padding: 8px 0;
          gap: 20px;
        }
        
        .prepared-by {
          font-size: 12px;
          color: #666;
          margin-right: auto;
        }
        
        .page-number {
          font-size: 12px;
          color: #666;
          margin-left: auto;
        }
        
        @media print {
          .practice-page {
            width: 210mm;
            min-height: 297mm;
            margin: 0;
            padding: 10mm;
            box-shadow: none;
            page-break-after: always;
          }
          
          .header-logo {
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            width: 100%;
            height: 100%;
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 20;
            pointer-events: none;
          }
          
          .header-logo-image {
            max-width: 700px;
            max-height: 550px;
            width: auto;
            height: auto;
            object-fit: contain;
            opacity: 0.05;
            margin: auto;
          }
          
          /* Ensure grid lines print with correct color and dash pattern */
          .grid-pattern line,
          .grid-pattern path {
            stroke: #60a5fa !important;
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
            color-adjust: exact;
          }
          
          .pinyin-grid-pattern line,
          .pinyin-grid-pattern path {
            stroke: #60a5fa !important;
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
            color-adjust: exact;
          }
          
          /* Ensure grid pattern is visible in all rows */
          .grid-pattern {
            z-index: 1 !important;
          }
          
          .stroke-character {
            z-index: 5 !important;
          }
          
          /* Make Chinese character bigger in print */
          .chinese-character {
            font-size: 64px;
          }
          
          /* Ensure all borders print correctly */
          .practice-grid {
            border: 2px solid #9ca3af !important;
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
            color-adjust: exact;
          }
          
          .pinyin-row {
            border-bottom: 1px solid #9ca3af !important;
            background: #f0fdf4 !important;
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
            color-adjust: exact;
          }
          
          .pinyin-cell {
            border-right: 1px solid #9ca3af !important;
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
            color-adjust: exact;
          }
          
          .pinyin-cell:last-child {
            border-right: none !important;
          }
          
          .grid-row {
            border-bottom: 1px solid #9ca3af !important;
            background: white !important;
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
            color-adjust: exact;
          }
          
          .grid-row:last-child {
            border-bottom: 1px solid #9ca3af !important;
          }
          
          .grid-cell {
            border-right: 1px solid #9ca3af !important;
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
            color-adjust: exact;
          }
          
          .grid-cell:last-child {
            border-right: none !important;
          }
        }
        </style>
      </head>
      <body>
      ${pagesHTML}
    </body>
    </html>
  `
}

// Print selected words
const printSelected = async () => {
  if (selectedWords.value.length === 0) {
    error(t('pleaseSelectWords') || 'Please select at least one word')
    return
  }

  try {
    // Convert logo to data URL
    const logoDataURL = await imageToDataURL(logoImage)

    // Get selected word objects
    const wordsToPrint = selectedWordObjects.value

    // Generate HTML
    const htmlContent = await generateCompleteHTML(wordsToPrint, logoDataURL)

    // Create a new window for printing
    const printWindow = window.open('', '_blank')

    if (!printWindow) {
      error(t('popupBlocked') || 'Please allow popups to print')
      return
    }

    printWindow.document.write(htmlContent)
    printWindow.document.close()

    // Wait for content to load, then trigger print
    setTimeout(() => {
      printWindow.print()
    }, 500)
  } catch (err) {
    error(t('failedToPrint') + ': ' + (err.message || t('unknownError')))
  }
}

// Download selected words as PDF
const downloadSelected = async () => {
  if (selectedWords.value.length === 0) {
    error(t('pleaseSelectWords') || 'Please select at least one word')
    return
  }

  try {
    // Convert logo to data URL
    const logoDataURL = await imageToDataURL(logoImage)

    // Get selected word objects (1 word per page)
    const wordsToDownload = selectedWordObjects.value

    // Generate HTML using the same function as print
    const htmlContent = await generateCompleteHTML(wordsToDownload, logoDataURL)

    // Create a new window for printing/downloading
    const printWindow = window.open('', '_blank')

    if (!printWindow) {
      error(t('popupBlocked') || 'Please allow popups to download')
      return
    }

    printWindow.document.write(htmlContent)
    printWindow.document.close()

    // Wait for content to load, then trigger print
    setTimeout(() => {
      printWindow.print()
      success(t('downloadStarted') || 'Download started')
    }, 500)
  } catch (err) {
    error(t('failedToDownload') + ': ' + (err.message || t('unknownError')))
  }
}
</script>

<style scoped>
.book-view-container {
  padding: 20px;
  background-color: #f5f5f5;
  min-height: 100vh;
}

.practice-page {
  width: 210mm;
  min-height: 297mm;
  background: white;
  padding: 10mm;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  page-break-after: always;
  position: relative;
}

.header-logo {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  z-index: 20;
  pointer-events: none;
}

.header-logo-image {
  max-width: 900px;
  height: auto;
  max-height: 700px;
  width: auto;
  object-fit: contain;
  opacity: 0.05;
}

.watermark-logo {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 300px;
  height: auto;
  max-width: 300px;
  max-height: 300px;
  opacity: 0.2;
  pointer-events: none;
  z-index: 0;
  object-fit: contain;
  user-select: none;
}

.word-section:last-of-type {
  margin-bottom: 0;
}


.page-footer {
  position: absolute;
  bottom: 10mm;
  left: 15mm;
  right: 15mm;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 12px;
  color: #666;
  padding: 8px 0;
  gap: 20px;
}

.prepared-by {
  font-size: 12px;
  color: #666;
  margin-right: auto;
}

.page-number {
  font-size: 12px;
  color: #666;
  margin-left: auto;
}

/* Print Styles */
@media print {
  .book-view-container {
    padding: 0;
    background: white;
  }

  .print-hide {
    display: none !important;
  }

  .practice-page {
    width: 210mm;
    min-height: 297mm;
    margin: 0;
    padding: 10mm;
    box-shadow: none;
    page-break-after: always;
  }

  .header-logo {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 20;
  }

  .header-logo-image {
    max-width: 700px;
    max-height: 550px;
    opacity: 0.05;
  }

  .watermark-logo {
    opacity: 0.15;
    width: 250px;
    max-width: 250px;
    max-height: 250px;
  }

  .word-section {
    margin-bottom: 0;
  }

  @page {
    size: A4;
    margin: 0;
  }
}

/* Screen viewing adjustments */
@media screen {
  .practice-page {
    transform: scale(0.85);
    transform-origin: top center;
  }
}
</style>
