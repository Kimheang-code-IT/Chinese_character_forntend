<template>
  <div class="flex flex-col max-w-5xl mx-auto w-full py-2 sm:py-3 lg:py-4 px-3 sm:px-4 safe-top safe-bottom"
    style="height: calc(100vh - 50px);">


    <!-- Loading State -->
    <LoadingState v-if="loading" message="Loading words..." />

    <!-- Error State -->
    <ErrorState v-else-if="error" :error="error" title="Failed to load words" :show-retry="true" @retry="fetchWords" />

    <!-- Word List - Simple Vertical List -->
    <div v-else class="flex-1 overflow-y-auto min-h-0 scrollbar-hide touch-scroll">
      <!-- Empty State -->
      <div v-if="words.length === 0" class="text-center py-12 text-slate-500 dark:text-slate-400">
        No words found.
      </div>

      <!-- Word List Items -->
      <div v-else class="space-y-0">
        <!-- Header Section with Title -->
        <div class="mb-4 sm:mb-5 lg:mb-6 flex-shrink-0">
          <!-- Title and Description -->
          <div>
            <h1 class="text-xl sm:text-2xl font-bold mb-1 text-slate-900 dark:text-white">
              Chinese Words ( <span class="font-chinese">汉字笔画</span> )
            </h1>
            <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              Browse through Chinese characters with English and Khmer meanings
            </p>
          </div>
        </div>
        <div v-for="word in words" :key="word.id" @click="goToDetail(word.id)" class="cursor-pointer transition-colors duration-200 py-4 sm:py-4 px-2 sm:px-1 
                   border-b border-slate-200 dark:border-slate-700 
                   active:bg-slate-100 dark:active:bg-slate-800/70
                   hover:bg-slate-50 dark:hover:bg-slate-800/50 tap-highlight min-h-[60px] sm:min-h-0">

          <!-- Mobile Layout (matches image) -->
          <div class="flex sm:hidden items-start gap-4">
            <!-- Left: Pinyin, Red Line, Chinese Character, Khmer Pinyin -->
            <div class="flex-shrink-0 min-w-[80px]">
              <div class="flex items-center gap-3">
                <div v-for="(char, charIndex) in word.hanzi" :key="charIndex" class="flex flex-col items-center">
                  <!-- Top: Pinyin (blue) -->
                  <div class="text-base font-normal text-blue-600 dark:text-blue-400 mb-1">
                    {{ getPinyinForChar(word.pinyin, charIndex) }}
                  </div>

                  <!-- Chinese Character -->
                  <div class="chinese-char text-3xl font-semibold"
                    :class="getToneColorClassForChar(word.pinyin, charIndex)">
                    {{ char }}
                  </div>
                  <!-- Bottom: Khmer Pinyin -->
                  <div v-if="word.khmer_pinyin" class="khmer-text text-sm text-slate-600 dark:text-slate-400 mt-1">
                    {{ getKhmerPinyinForChar(word.khmer_pinyin, charIndex) }}
                  </div>
                </div>
              </div>
            </div>

            <!-- Right: English and Khmer Meanings -->
            <div class="flex-1 min-w-0">
              <div class="space-y-1.5">
                <!-- English Meaning -->
                <div class="text-base leading-relaxed text-slate-900 dark:text-slate-300">
                  {{ word.meaning_english }}
                </div>
                <!-- Khmer Meaning -->
                <div v-if="word.meaning_khmer" class="khmer-text text-sm text-slate-600 dark:text-slate-400">
                  {{ word.meaning_khmer }}
                </div>
              </div>
            </div>
          </div>

          <!-- Desktop Layout (original) -->
          <div class="hidden sm:flex flex-row items-start gap-4 sm:gap-8 md:gap-16 lg:gap-24">
            <!-- Left: Character-by-character with word-by-word alignment -->
            <div class="flex-shrink-0 min-w-[120px] lg:min-w-[140px]">
              <div class="flex items-center gap-2 sm:gap-3 lg:gap-4">
                <div v-for="(char, charIndex) in word.hanzi" :key="charIndex" class="flex flex-col items-center">
                  <!-- Top: Pinyin -->
                  <div class="text-sm sm:text-base lg:text-[16px] font-normal text-blue-600 dark:text-blue-400">
                    {{ getPinyinForChar(word.pinyin, charIndex) }}
                  </div>
                  <!-- Middle: Chinese Character (bigger) -->
                  <div class="chinese-char text-2xl sm:text-3xl lg:text-4xl font-semibold"
                    :class="getToneColorClassForChar(word.pinyin, charIndex)">
                    {{ char }}
                  </div>
                  <!-- Bottom: Khmer Pinyin -->
                  <div class="flex flex-col items-center gap-1 mt-1">
                    <div v-if="word.khmer_pinyin" class="khmer-text text-sm sm:text-base lg:text-[16px] text-slate-500">
                      {{ getKhmerPinyinForChar(word.khmer_pinyin, charIndex) }}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Right: Full Meanings -->
            <div class="flex-1 min-w-0 pl-2">
              <div class="space-y-2 sm:space-y-3 lg:space-y-4">
                <!-- English Meaning (Full) -->
                <div class="text-base sm:text-lg lg:text-[20px] leading-relaxed text-slate-900 dark:text-slate-300">
                  {{ word.meaning_english }}
                </div>
                <!-- Khmer Meaning (Full) -->
                <div v-if="word.meaning_khmer"
                  class="khmer-text text-sm sm:text-base lg:text-[16px] italic text-slate-600 dark:text-slate-400">
                  {{ word.meaning_khmer }}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import LoadingState from '../components/LoadingState.vue'
import ErrorState from '../components/ErrorState.vue'
import { useTheme } from '../composables/useTheme.js'
import { api } from '../api/client.js'

const router = useRouter()
const { isDark } = useTheme()

const words = ref([])
const loading = ref(false)
const error = ref(null)

// Fetch words from API - loads all words
const fetchWords = async () => {
  loading.value = true
  error.value = null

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
    // Use friendly error message from API client
    error.value = err.friendlyMessage || err.response?.data?.detail || 'Failed to load words. Please try again.'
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

const goToDetail = (id) => {
  router.push(`/words/${id}`)
}

// Function to get pinyin for individual character
const getPinyinForChar = (pinyin, charIndex) => {
  if (!pinyin) return ''
  const syllables = pinyin.trim().split(/\s+/)
  return syllables[charIndex] || syllables[0] || ''
}

// Function to get Khmer pinyin for individual character
const getKhmerPinyinForChar = (khmerPinyin, charIndex) => {
  if (!khmerPinyin) return ''
  const syllables = khmerPinyin.trim().split(/\s+/)
  return syllables[charIndex] || syllables[0] || ''
}

// Function to get English meaning for individual character
const getEnglishMeaningForChar = (englishMeaning, charIndex) => {
  if (!englishMeaning) return ''
  // Split by common separators (space, comma, semicolon, slash)
  const meanings = englishMeaning.split(/[,\/;]/).map(m => m.trim()).filter(m => m)
  // If no separators, try splitting by spaces
  if (meanings.length === 1) {
    const words = englishMeaning.trim().split(/\s+/)
    return words[charIndex] || words[0] || englishMeaning
  }
  return meanings[charIndex] || meanings[0] || englishMeaning
}

// Function to check if character has tone 1 (for red line indicator)
const hasToneOne = (pinyin, charIndex) => {
  if (!pinyin) return false

  const syllables = pinyin.trim().split(/\s+/)
  const syllable = syllables[charIndex] || syllables[0]

  if (!syllable) return false

  // Tone 1: ā ē ī ō ū (flat/high)
  return /[āēīōūĀĒĪŌŪ]/.test(syllable)
}

// Function to get tone color class for individual Chinese character
const getToneColorClassForChar = (pinyin, charIndex) => {
  if (!pinyin) {
    return 'text-slate-500 dark:text-slate-400'
  }

  // Split pinyin by spaces to get individual syllables
  const syllables = pinyin.trim().split(/\s+/)

  // Get the syllable corresponding to this character index
  const syllable = syllables[charIndex] || syllables[0]

  if (!syllable) {
    return 'text-slate-500 dark:text-slate-400'
  }

  // Check for tone marks in the syllable
  // Tone 1: ā ē ī ō ū (flat/high) - Red
  if (/[āēīōūĀĒĪŌŪ]/.test(syllable)) {
    return 'text-red-600 dark:text-red-400'
  }
  // Tone 2: á é í ó ú (rising) - Yellow
  if (/[áéíóúÁÉÍÓÚ]/.test(syllable)) {
    return 'text-yellow-600 dark:text-yellow-400'
  }
  // Tone 3: ǎ ě ǐ ǒ ǔ (falling-rising) - Green
  if (/[ǎěǐǒǔǍĚǏǑǓ]/.test(syllable)) {
    return 'text-green-600 dark:text-green-400'
  }
  // Tone 4: à è ì ò ù (falling) - Blue
  if (/[àèìòùÀÈÌÒÙ]/.test(syllable)) {
    return 'text-blue-600 dark:text-blue-400'
  }
  // Neutral tone (no mark) - Gray
  return 'text-slate-500 dark:text-slate-400'
}

onMounted(() => {
  fetchWords()
})
</script>

<style scoped>
/* Hide scrollbar for Chrome, Safari and Opera */
.scrollbar-hide::-webkit-scrollbar {
  display: none;
}

/* Hide scrollbar for IE, Edge and Firefox */
.scrollbar-hide {
  -ms-overflow-style: none;
  /* IE and Edge */
  scrollbar-width: none;
  /* Firefox */
}

/* If you want to show scrollbar with dark mode support instead of hiding, use this: */
.scrollbar-custom::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

.scrollbar-custom::-webkit-scrollbar-track {
  background: rgb(241 245 249);
  border-radius: 10px;
}

.scrollbar-custom::-webkit-scrollbar-thumb {
  background: rgb(203 213 225);
  border-radius: 10px;
  border: 1px solid transparent;
  background-clip: padding-box;
}

.scrollbar-custom::-webkit-scrollbar-thumb:hover {
  background: rgb(148 163 184);
}

.dark .scrollbar-custom::-webkit-scrollbar-track {
  background: rgb(30 41 59);
}

.dark .scrollbar-custom::-webkit-scrollbar-thumb {
  background: rgb(71 85 105);
}

.dark .scrollbar-custom::-webkit-scrollbar-thumb:hover {
  background: rgb(100 116 139);
}
</style>
