<template>
  <div class="w-full sm:max-w-6xl sm:mx-auto px-0 sm:px-4 lg:px-6 safe-top safe-bottom bg-white dark:bg-slate-900 min-h-screen">


      <!-- Loading State -->
      <LoadingState v-if="loading" message="Loading word details..." />

      <!-- Error State -->
      <ErrorState v-else-if="error" :error="error" title="Failed to load word" :show-back="true" @retry="fetchWord"
        @back="goBack" />

      <!-- Word Details -->
      <div v-else-if="word" class="space-y-2">

        <!-- Word Information Card -->
        <div class="rounded-none sm:rounded-sm shadow-none sm:shadow py-3 sm:py-4 lg:py-6 px-3 sm:px-4 lg:px-8 bg-white dark:bg-slate-800 transition-colors duration-200">

          <div>
            <!-- Action Buttons Row -->
            <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
              <!-- Back Button - Left Side -->
              <button @click="goBack" class="flex items-center gap-2 px-4 py-3 sm:px-4 sm:py-2 rounded-lg 
                       text-slate-600 dark:text-slate-300 
                       hover:text-slate-900 dark:hover:text-white active:bg-slate-200 dark:active:bg-slate-600
                       hover:bg-slate-100 dark:hover:bg-slate-700 
                       transition-colors duration-200 touch-target tap-highlight min-h-[44px] sm:min-h-0">
                <svg class="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                <span class="text-sm sm:text-base font-medium">Back</span>
              </button>

              <!-- Action Buttons - Right Side -->
              <div class="flex flex-wrap items-center gap-2 sm:gap-4 w-full sm:w-auto">
                <!-- Play/Stop Animation Button -->
                <button @click="toggleAnimation" :class="[
                  'px-4 py-3 sm:px-4 sm:py-2 lg:px-6 lg:py-3 rounded-lg text-sm sm:text-base font-medium transition-all duration-200 flex items-center justify-center gap-1 sm:gap-2 touch-target tap-highlight min-h-[44px] sm:min-h-0',
                  isAnimating
                    ? 'bg-red-500 hover:bg-red-600 dark:bg-red-600 dark:hover:bg-red-700 text-white'
                    : 'bg-blue-500 hover:bg-blue-600 dark:bg-blue-600 dark:hover:bg-blue-700 text-white',
                  (isQuizActive && !isAnimating) ? 'opacity-50 cursor-not-allowed' : ''
                ]" :title="isAnimating ? 'Stop animation' : 'Play stroke animation for all characters'"
                  :disabled="isQuizActive && !isAnimating">
                  <svg v-if="isAnimating" class="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M9 10h6m-6 4h6m-7-8h10a2 2 0 012 2v8a2 2 0 01-2 2H8a2 2 0 01-2-2V8a2 2 0 012-2z" />
                  </svg>
                  <svg v-else class="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span class="hidden sm:inline">{{ isAnimating ? 'Stop Animation' : 'Play Animation' }}</span>
                </button>
                <!-- Quiz Button -->
                <button @click="toggleQuiz" :class="[
                  'px-4 py-3 sm:px-4 sm:py-2 lg:px-6 lg:py-3 rounded-lg text-sm sm:text-base font-medium transition-all duration-200 flex items-center justify-center gap-1 sm:gap-2 touch-target tap-highlight min-h-[44px] sm:min-h-0',
                  isQuizActive
                    ? 'bg-red-500 hover:bg-red-600 dark:bg-red-600 dark:hover:bg-red-700 text-white'
                    : 'bg-purple-500 hover:bg-purple-600 dark:bg-purple-600 dark:hover:bg-purple-700 text-white',
                  (isAnimating && !isQuizActive) ? 'opacity-50 cursor-not-allowed' : ''
                ]" :title="isQuizActive ? 'Stop quiz' : 'Practice writing characters'"
                  :disabled="isAnimating && !isQuizActive">
                  <svg v-if="isQuizActive" class="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                  <svg v-else class="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                  </svg>
                  <span class="hidden sm:inline">{{ isQuizActive ? 'Stop Quiz' : 'Quiz' }}</span>
                </button>
                <!-- Sound Button - Whole Word -->
                <button v-if="isSpeechSupported && word && word.hanzi" @click="playSound" :disabled="isPlayingSound"
                  :class="[
                    'px-4 py-3 sm:px-4 sm:py-2 lg:px-6 lg:py-3 rounded-lg text-sm sm:text-base font-medium transition-all duration-200 flex items-center justify-center gap-1 sm:gap-2 touch-target tap-highlight min-h-[44px] sm:min-h-0',
                    isPlayingSound
                      ? 'opacity-50 cursor-not-allowed'
                      : '',
                    isDark
                      ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                      : 'bg-emerald-500 hover:bg-emerald-600 text-white'
                  ]" :title="isPlayingSound ? 'Playing pronunciation...' : 'Play word pronunciation'">
                  <svg v-if="isPlayingSound" class="w-4 h-4 sm:w-5 sm:h-5 animate-pulse" fill="none" stroke="currentColor"
                    viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5l-4 4H5v6h2l4 4V5z" />
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M15.54 8.46a5 5 0 010 7.07M18.07 5.93a9 9 0 010 12.73" />
                  </svg>
                  <svg v-else class="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5l-4 4H5v6h2l4 4V5z" />
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M15.54 8.46a5 5 0 010 7.07M18.07 5.93a9 9 0 010 12.73" />
                  </svg>
                  <span class="hidden sm:inline">{{ isPlayingSound ? 'Playing...' : 'Play Pronunciation' }}</span>
                </button>
                <span v-else-if="!isSpeechSupported" class="text-xs text-gray-500 px-3">
                  Speech not supported in this browser
                </span>
              </div>
            </div>

            <!-- Characters and Meanings in a row -->
            <div class="flex flex-wrap justify-center items-start gap-4 sm:gap-6 lg:gap-8 pt-3 sm:pt-4">
              <!-- Character by Character -->
              <div v-for="(char, index) in word.hanzi" :key="index" :class="[
                'flex flex-col items-center gap-2 transition-opacity duration-300',
                isQuizActive && currentQuizIndex !== index ? 'opacity-30 pointer-events-none' : ''
              ]">
                <!-- Pinyin on top -->
                <div class="text-sm sm:text-base font-medium" :class="isDark ? 'text-gray-400' : 'text-gray-500'">
                  {{ getPinyinForChar(word.pinyin, index) }}
                </div>
                <!-- Chinese Character with tone colors and sound button -->
                <div class="flex items-center gap-2">
                  <!-- SVG container with grid background for HanziWriter -->
                  <div class="relative overflow-hidden rounded-lg w-[150px] h-[150px] sm:w-[180px] sm:h-[180px] lg:w-[200px] lg:h-[200px]" :class="getToneColorClassForChar(word.pinyin, index)">
                    <!-- Success Gradient Overlay -->
                    <transition name="success-fade">
                      <div v-if="showSuccessAnimation === index" class="absolute inset-0 z-10 pointer-events-none"
                        :class="[
                          'bg-gradient-to-br from-emerald-400/90 via-green-400/90 to-teal-400/90',
                          'dark:from-emerald-500/90 dark:via-green-500/90 dark:to-teal-500/90'
                        ]">
                        <!-- Success Checkmark Icon -->
                        <div class="absolute inset-0 flex items-center justify-center">
                          <svg class="w-20 h-20 text-white animate-scale-in" fill="none" stroke="currentColor"
                            viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                        <!-- Success Text -->
                        <div class="absolute bottom-3 left-0 right-0 text-center">
                          <span class="text-white font-bold text-sm sm:text-base drop-shadow-lg">Perfect!</span>
                        </div>
                      </div>
                    </transition>
                    <svg :id="`character-target-${index}`" :ref="el => { if (el) charAnimationRefs[index] = el }"
                      xmlns="http://www.w3.org/2000/svg" class="w-full h-full" viewBox="0 0 100 100"
                      preserveAspectRatio="xMidYMid meet">
                      <!-- Grid background pattern -->
                      <defs>
                        <pattern :id="`grid-${index}`" width="10" height="10" patternUnits="userSpaceOnUse">
                          <path d="M 10 0 L 0 0 0 10" fill="none" :stroke="isDark ? '#4b5563' : '#e5e7eb'"
                            stroke-width="0.5" />
                        </pattern>
                      </defs>
                      <rect width="100" height="100" :fill="`url(#grid-${index})`" />
                      <!-- Center lines -->
                      <line x1="0" y1="50" x2="100" y2="50" :stroke="isDark ? '#6b7280' : '#d1d5db'"
                        stroke-width="0.5" />
                      <line x1="50" y1="0" x2="50" y2="100" :stroke="isDark ? '#6b7280' : '#d1d5db'"
                        stroke-width="0.5" />
                      <!-- Diagonal lines for reference -->
                      <line x1="0" y1="0" x2="100" y2="100" :stroke="isDark ? '#4b5563' : '#e5e7eb'" stroke-width="0.3"
                        opacity="0.5" />
                      <line x1="100" y1="0" x2="0" y2="100" :stroke="isDark ? '#4b5563' : '#e5e7eb'" stroke-width="0.3"
                        opacity="0.5" />
                      <!-- Fallback text (only show when no writers exist for this character) -->
                      <!-- Hide text when any writer exists (animation or quiz) -->
                      <text v-if="!hasVisibleCharacter(index)" x="50" y="50" text-anchor="middle"
                        dominant-baseline="central" :fill="getToneColorHexForChar(word.pinyin, index)" font-size="60"
                        font-family="serif">
                        {{ char }}
                      </text>
                    </svg>
                  </div>
                  <!-- Per-character sound button -->
                  <button v-if="isSpeechSupported" @click.stop="playCharPronunciation(index)" :disabled="isPlayingSound"
                    :class="[
                      'p-2 rounded-lg transition-all duration-200',
                      isPlayingSound
                        ? 'opacity-50 cursor-not-allowed'
                        : '',
                      isDark
                        ? 'text-gray-400 hover:text-emerald-400 hover:bg-gray-700'
                        : 'text-gray-500 hover:text-emerald-600 hover:bg-gray-100'
                    ]" :title="`Play sound for ${char}`">
                    <svg class="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                        d="M11 5l-4 4H5v6h2l4 4V5z" />
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                        d="M15.54 8.46a5 5 0 010 7.07M18.07 5.93a9 9 0 010 12.73" />
                    </svg>
                  </button>
                </div>
                <!-- Khmer Pinyin on bottom -->
                <div class="khmer-text text-xs sm:text-sm" :class="isDark ? 'text-gray-400' : 'text-gray-500'">
                  {{ getKhmerPinyinForChar(word.khmer_pinyin, index) }}
                </div>
              </div>

              <!-- Meanings displayed in a row next to characters -->
              <div class="flex flex-col justify-center pt-4 sm:pt-6 lg:pt-8 gap-4 sm:gap-6 lg:gap-8 min-w-[150px] sm:min-w-[180px] lg:min-w-[200px]">
                <div class="flex flex-col gap-1">
                  <strong :class="[
                    'text-xs sm:text-sm font-semibold',
                    isDark ? 'text-gray-300' : 'text-gray-700'
                  ]">Khmer Meaning:</strong>
                  <span class="khmer-text text-base sm:text-lg italic pt-3" :class="isDark ? 'text-blue-400' : 'text-blue-600'">
                    {{ word.meaning_khmer }}
                  </span>
                </div>
                <div class="flex flex-col gap-1">
                  <strong :class="[
                    'text-xs sm:text-sm font-semibold',
                    isDark ? 'text-gray-300' : 'text-gray-700'
                  ]">English Meaning:</strong>
                  <span class="text-base sm:text-lg italic pt-3" :class="isDark ? 'text-blue-400' : 'text-blue-600'">
                    {{ word.meaning_english }}
                  </span>
                </div>
              </div>
            </div>

            <!-- Stroke Fanning Visualization - Step by Step Guide (below all characters) -->
            <div class="mt-4 space-y-4">
              <div v-for="(char, index) in word.hanzi" :key="`fanning-${index}`"
                class="w-full scale-75 origin-top-left">
                <StrokeFanning :char="char" />
              </div>
            </div>
          </div>


          <div class="space-y-2 ">
            <!-- Example Sentence - Display Only (from API) -->
            <div v-if="word.example_sentence"
              class="flex flex-col border-t border-slate-200 dark:border-slate-700 pt-4 mt-4 transition-colors duration-200">
              <strong class="min-w-[150px] mb-2 block text-slate-700 dark:text-slate-300">
                Example Sentence:
              </strong>

              <div class="space-y-3">
                <!-- Pinyin above characters - aligned word by word -->
                <div class="flex flex-wrap gap-2 items-start justify-center">
                  <!-- Speak Chinese Button - Before Chinese characters -->
                  <div v-if="isSpeechSupported && word.example_sentence"
                    class="flex items-center justify-center self-center">
                    <button @click="playExampleSentenceChinese"
                      :disabled="isPlayingChineseSentence || isPlayingKhmerSentence" :class="[
                        'p-2 rounded-lg transition-all duration-200',
                        isPlayingChineseSentence || isPlayingKhmerSentence
                          ? 'opacity-50 cursor-not-allowed'
                          : '',
                        isDark
                          ? 'text-gray-400 hover:text-blue-400 hover:bg-gray-700'
                          : 'text-gray-500 hover:text-blue-600 hover:bg-gray-100'
                      ]" :title="isPlayingChineseSentence ? 'Playing Chinese...' : 'Read Chinese characters'">
                      <svg v-if="isPlayingChineseSentence" class="w-5 h-5 animate-pulse" fill="none"
                        stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                          d="M11 5l-4 4H5v6h2l4 4V5z" />
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                          d="M15.54 8.46a5 5 0 010 7.07M18.07 5.93a9 9 0 010 12.73" />
                      </svg>
                      <svg v-else class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                          d="M11 5l-4 4H5v6h2l4 4V5z" />
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                          d="M15.54 8.46a5 5 0 010 7.07M18.07 5.93a9 9 0 010 12.73" />
                      </svg>
                    </button>
                  </div>
                  <div v-for="(char, index) in Array.from(word.example_sentence)" :key="`char-${index}`"
                    class="flex flex-col items-center gap-1">
                    <!-- Pinyin above each character -->
                    <div v-if="word.example_sentence_pinyin" :class="[
                      'text-base sm:text-lg lg:text-xl leading-tight',
                      isDark ? 'text-gray-400' : 'text-gray-500'
                    ]">
                      {{ getSentencePinyinArray(word.example_sentence_pinyin)[index] || '' }}
                    </div>
                    <!-- Chinese character -->
                    <div class="text-2xl sm:text-3xl chinese-char leading-none"
                      :class="getToneColorClassForChar(word.example_sentence_pinyin, index)">
                      {{ char }}
                    </div>
                  </div>
                </div>
                <!-- Khmer translation below -->
                <div v-if="word.example_sentence_meaning_khmer" :class="[
                  'text-center text-base sm:text-lg lg:text-xl khmer-text italic pt-2',
                  isDark ? 'text-gray-300' : 'text-gray-700'
                ]">
                  {{ word.example_sentence_meaning_khmer }}
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Hidden animation container for playCharacterAnimation -->
        <div ref="strokeTarget" class="hidden"></div>
      </div>
    </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, watch, computed, nextTick } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import StrokeFanning from '../components/StrokeFanning.vue'
import LoadingState from '../components/LoadingState.vue'
import ErrorState from '../components/ErrorState.vue'
import { useTheme } from '../composables/useTheme.js'
import { api } from '../api/client.js'
import HanziWriter from 'hanzi-writer'

const router = useRouter()
const route = useRoute()
const { isDark } = useTheme()

const goBack = () => {
  router.push('/')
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
  return meanings[charIndex] || meanings[0] || englishMeaning
}

// Function to get tone color class for individual Chinese character
const getToneColorClassForChar = (pinyin, charIndex) => {
  if (!pinyin) {
    return isDark.value ? 'text-gray-400' : 'text-gray-500'
  }

  // Split pinyin by spaces to get individual syllables
  const syllables = pinyin.trim().split(/\s+/)

  // Get the syllable corresponding to this character index
  const syllable = syllables[charIndex] || syllables[0]

  if (!syllable) {
    return isDark.value ? 'text-gray-400' : 'text-gray-500'
  }

  // Check for tone marks in the syllable
  // Tone 1: ā ē ī ō ū (flat/high) - Red
  if (/[āēīōūĀĒĪŌŪ]/.test(syllable)) {
    return isDark.value ? 'text-red-400' : 'text-red-600'
  }
  // Tone 2: á é í ó ú (rising) - Yellow
  if (/[áéíóúÁÉÍÓÚ]/.test(syllable)) {
    return isDark.value ? 'text-yellow-400' : 'text-yellow-600'
  }
  // Tone 3: ǎ ě ǐ ǒ ǔ (falling-rising) - Green
  if (/[ǎěǐǒǔǍĚǏǑǓ]/.test(syllable)) {
    return isDark.value ? 'text-green-400' : 'text-green-600'
  }
  // Tone 4: à è ì ò ù (falling) - Blue
  if (/[àèìòùÀÈÌÒÙ]/.test(syllable)) {
    return isDark.value ? 'text-blue-400' : 'text-blue-600'
  }
  // Neutral tone (no mark) - Gray
  return isDark.value ? 'text-gray-400' : 'text-gray-500'
}

// Function to get tone color as hex value for HanziWriter
const getToneColorHexForChar = (pinyin, charIndex) => {
  if (!pinyin) {
    return isDark.value ? '#9ca3af' : '#6b7280' // gray-400 / gray-500
  }

  // Split pinyin by spaces to get individual syllables
  const syllables = pinyin.trim().split(/\s+/)

  // Get the syllable corresponding to this character index
  const syllable = syllables[charIndex] || syllables[0]

  if (!syllable) {
    return isDark.value ? '#9ca3af' : '#6b7280' // gray-400 / gray-500
  }

  // Check for tone marks in the syllable
  // Tone 1: ā ē ī ō ū (flat/high) - Red
  if (/[āēīōūĀĒĪŌŪ]/.test(syllable)) {
    return isDark.value ? '#f87171' : '#dc2626' // red-400 / red-600
  }
  // Tone 2: á é í ó ú (rising) - Yellow
  if (/[áéíóúÁÉÍÓÚ]/.test(syllable)) {
    return isDark.value ? '#facc15' : '#ca8a04' // yellow-400 / yellow-600
  }
  // Tone 3: ǎ ě ǐ ǒ ǔ (falling-rising) - Green
  if (/[ǎěǐǒǔǍĚǏǑǓ]/.test(syllable)) {
    return isDark.value ? '#4ade80' : '#16a34a' // green-400 / green-600
  }
  // Tone 4: à è ì ò ù (falling) - Blue
  if (/[àèìòùÀÈÌÒÙ]/.test(syllable)) {
    return isDark.value ? '#60a5fa' : '#2563eb' // blue-400 / blue-600
  }
  // Neutral tone (no mark) - Gray
  return isDark.value ? '#9ca3af' : '#6b7280' // gray-400 / gray-500
}

// Helper function to check if character has visible writer content
const hasVisibleCharacter = (index) => {
  // Check if animation writer exists
  if (charWriters.value[index]) {
    const container = charAnimationRefs.value[index]
    if (container) {
      // Check if container has character paths (from HanziWriter)
      // HanziWriter creates paths with stroke attributes
      const paths = container.querySelectorAll('path[stroke], path[fill]')
      // Also check for groups that might contain character paths
      const groups = container.querySelectorAll('g')
      // If we have paths or groups (excluding grid pattern), character is visible
      // Grid pattern is in a defs/pattern, so groups.length > 1 means we have character groups
      if (paths.length > 0 || (groups.length > 0 && groups.length > 1)) {
        return true
      }
    }
  }

  // Check if quiz writer exists
  if (charQuizWriters.value[index]) {
    const container = charAnimationRefs.value[index]
    if (container) {
      const paths = container.querySelectorAll('path[stroke], path[fill]')
      if (paths.length > 0) {
        return true
      }
    }
  }

  return false
}

const word = ref(null)
const loading = ref(false)
const error = ref(null)
const strokeTarget = ref(null)
const charAnimationRefs = ref([])
const charWriters = ref([]) // Array to store writers for each character
const charQuizWriters = ref([]) // Array to store quiz writers for each character
const isAnimating = ref(false)
const isQuizActive = ref(false)
const currentQuizIndex = ref(-1) // Current character index being quizzed
const completedQuizChars = ref([]) // Track which characters have been successfully completed
const showSuccessAnimation = ref(-1) // Index of character showing success animation (-1 = none)
const delayBetweenAnimations = 1000 // milliseconds between character animations
const animationCancelled = ref(false) // Flag to cancel ongoing animations
const currentAnimationPromises = ref([]) // Store current animation promises for cancellation
const isPlayingSound = ref(false)
const isPlayingChineseSentence = ref(false)
const isPlayingKhmerSentence = ref(false)
let currentUtterance = null
let currentChineseSentenceUtterance = null
let currentKhmerSentenceUtterance = null


// Fetch word data from Django API
// Similar to CharacterStrokePlayer pattern
const fetchWord = async () => {
  const id = Number(route.params.id)
  if (!id) {
    error.value = 'Invalid word ID'
    return
  }

  loading.value = true
  error.value = null

  try {
    // Fetch word data from API (like CharacterStrokePlayer)
    word.value = await api.getWord(id)

    // Initialize stroke step visualization after word is loaded
    // Note: Character writers are created lazily when play button is clicked
    await initStrokeAnimation()
  } catch (err) {
    // Use friendly error message from API client
    error.value = err.friendlyMessage || err.response?.data?.detail || err.message || 'Failed to load word. Please try again.'
    // Error fetching word
  } finally {
    loading.value = false
  }
}

// Initialize stroke animation components
// Note: Character writers are created lazily when play button is clicked (like CharacterStrokePlayer)
// This avoids timing issues with DOM refs not being ready
const initStrokeAnimation = async () => {
  if (!word.value) return

  // Clean up existing writers
  charWriters.value.forEach(writer => {
    if (writer) {
      try {
        writer.hideCharacter()
      } catch (e) {
        // Ignore cleanup errors
      }
    }
  })
  charWriters.value = []

  // Clean up existing quiz writers
  charQuizWriters.value.forEach(writer => {
    if (writer) {
      try {
        writer.hideCharacter()
      } catch (e) {
        // Ignore cleanup errors
      }
    }
  })
  charQuizWriters.value = []
  isQuizActive.value = false

  // Wait for DOM to be ready (like CharacterStrokePlayer pattern)
  await nextTick()
  await new Promise(resolve => setTimeout(resolve, 200))

  // Character writers will be created lazily when play button is clicked
}

// Play animation for a single character
// Creates HanziWriter instance if needed, then animates
const playCharacterAnimation = async (char, charIndex) => {
  // Check if animation was cancelled
  if (animationCancelled.value) {
    return Promise.resolve()
  }

  // Get or create the writer for this character
  let writer = charWriters.value[charIndex]

  if (!writer) {
    // Wait for DOM to be ready
    await nextTick()

    const charContainer = charAnimationRefs.value[charIndex]
    if (!charContainer) {
      // Character container not available
      return Promise.resolve()
    }

    // Container is 50px, SVG viewBox is 100x100
    // Use size 100 to match the viewBox (HanziWriter will scale to fit)
    const size = 100

    // Get tone color for this character
    const toneColor = getToneColorHexForChar(word.value.pinyin, charIndex)

    try {
      // Create writer for this character with tone color
      // The SVG element is used directly, so HanziWriter will render into it
      // Size 100 matches the SVG viewBox, padding 5 gives good spacing for 50px display
      writer = HanziWriter.create(charContainer, char, {
        width: size,
        height: size,
        padding: 5,
        showOutline: true,
        showCharacter: true, // Ensure character is visible
        strokeColor: toneColor,
        radicalColor: toneColor
      })
      charWriters.value[charIndex] = writer
    } catch (err) {
      // Error creating writer
      return Promise.resolve()
    }
  }

  // Return a promise that resolves when animation completes
  return new Promise((resolve, reject) => {
    try {
      writer.animateCharacter({
        onComplete: () => {
          // Ensure character is visible after animation completes
          try {
            writer.showCharacter()
          } catch (e) {
            // Ignore errors if showCharacter is not available
          }
          resolve()
        },
        onCancel: () => {
          // Ensure character is visible even if cancelled
          try {
            writer.showCharacter()
          } catch (e) {
            // Ignore errors if showCharacter is not available
          }
          resolve() // Resolve even if cancelled
        }
      })
    } catch (err) {
      reject(err)
    }
  })
}

// Stop all animations
const stopAllAnimations = () => {
  animationCancelled.value = true

  // Cancel all active animations
  charWriters.value.forEach(writer => {
    if (writer) {
      try {
        writer.cancelAnimation()
        // Ensure character remains visible after stopping
        try {
          writer.showCharacter()
        } catch (e) {
          // Ignore errors if showCharacter is not available
        }
      } catch (e) {
        // Ignore errors
      }
    }
  })

  // Clear animation promises
  currentAnimationPromises.value = []
  isAnimating.value = false
}

// Stop all actions (animation, quiz, pronunciation)
const stopAllActions = () => {
  // Stop animation
  if (isAnimating.value) {
    stopAllAnimations()
  }

  // Stop quiz
  if (isQuizActive.value) {
    cleanupQuiz()
  }

  // Stop pronunciation
  if (isPlayingSound.value) {
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.cancel()
    }
    isPlayingSound.value = false
    currentUtterance = null
  }
}

// Toggle animation (play or stop)
const toggleAnimation = () => {
  if (isAnimating.value) {
    // Stop animation
    stopAllAnimations()
  } else {
    // Stop other actions before starting animation
    if (isQuizActive.value) {
      cleanupQuiz()
    }
    if (isPlayingSound.value) {
      if (typeof window !== 'undefined' && window.speechSynthesis) {
        window.speechSynthesis.cancel()
      }
      isPlayingSound.value = false
      currentUtterance = null
    }
    // Start animation
    playAllAnimations()
  }
}

// Play all character animations sequentially
const playAllAnimations = async () => {
  if (!word.value || !word.value.hanzi || isAnimating.value) {
    return
  }

  // Clean up any active quiz and pronunciation
  if (isQuizActive.value) {
    cleanupQuiz()
  }
  if (isPlayingSound.value) {
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.cancel()
    }
    isPlayingSound.value = false
    currentUtterance = null
  }

  // Reset cancellation flag
  animationCancelled.value = false
  isAnimating.value = true
  currentAnimationPromises.value = []

  try {
    // Convert hanzi to array if it's a string
    const hanziArray = Array.isArray(word.value.hanzi) ? word.value.hanzi : word.value.hanzi.split('')

    // Play each character animation sequentially
    for (let i = 0; i < hanziArray.length; i++) {
      // Check if animation was cancelled
      if (animationCancelled.value) {
        break
      }

      const char = hanziArray[i]
      const animationPromise = playCharacterAnimation(char, i)
      currentAnimationPromises.value.push(animationPromise)

      await animationPromise

      // Check again before waiting for next character
      if (animationCancelled.value) {
        break
      }

      // Wait before playing next character (except for the last one)
      if (i < hanziArray.length - 1) {
        // Create a cancellable delay
        await new Promise(resolve => {
          const timeoutId = setTimeout(resolve, delayBetweenAnimations)
          // Store timeout ID for potential cancellation
          if (animationCancelled.value) {
            clearTimeout(timeoutId)
            resolve()
          }
        })
      }
    }
  } catch (err) {
    // Error playing animations
  } finally {
    isAnimating.value = false
    animationCancelled.value = false
    currentAnimationPromises.value = []
  }
}

// Toggle quiz (start or stop)
const toggleQuiz = async () => {
  if (isQuizActive.value) {
    // Stop quiz
    cleanupQuiz()
  } else {
    // Stop other actions before starting quiz
    if (isAnimating.value) {
      stopAllAnimations()
    }
    if (isPlayingSound.value) {
      if (typeof window !== 'undefined' && window.speechSynthesis) {
        window.speechSynthesis.cancel()
      }
      isPlayingSound.value = false
      currentUtterance = null
    }
    // Start quiz
    await startQuiz()
  }
}

// Start quiz for characters one at a time
const startQuiz = async () => {
  if (!word.value || !word.value.hanzi) {
    return
  }

  // Clean up any existing animation writers
  if (isAnimating.value) {
    stopAllAnimations()
  }
  charWriters.value.forEach(writer => {
    if (writer) {
      try {
        writer.hideCharacter()
      } catch (e) {
        // Ignore cleanup errors
      }
    }
  })
  charWriters.value = []

  // Clean up any existing quiz writers
  cleanupQuiz()

  // Stop pronunciation if playing
  if (isPlayingSound.value) {
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.cancel()
    }
    isPlayingSound.value = false
    currentUtterance = null
  }

  // Reset success states
  completedQuizChars.value = []
  showSuccessAnimation.value = -1

  isQuizActive.value = true
  currentQuizIndex.value = 0

  try {
    // Wait for DOM to be ready
    await nextTick()
    await new Promise(resolve => setTimeout(resolve, 200))

    // Start quiz with first character
    await startCharacterQuiz(0)
  } catch (err) {
    // Error starting quiz
    cleanupQuiz()
  }
}

// Start quiz for a specific character
const startCharacterQuiz = async (charIndex) => {
  if (!word.value || !word.value.hanzi || !isQuizActive.value) {
    return
  }

  const hanziArray = Array.isArray(word.value.hanzi) ? word.value.hanzi : word.value.hanzi.split('')

  // Check bounds before proceeding
  if (charIndex < 0 || charIndex >= hanziArray.length) {
    // All characters completed or invalid index
    if (charIndex >= hanziArray.length) {
      // Quiz completed for all characters
    }
    cleanupQuiz()
    return
  }

  const char = hanziArray[charIndex]
  const charContainer = charAnimationRefs.value[charIndex]

  if (!charContainer) {
    // Character container not available
    // Try next character
    currentQuizIndex.value = charIndex + 1
    await startCharacterQuiz(charIndex + 1)
    return
  }

  // Get tone color for this character
  const toneColor = getToneColorHexForChar(word.value.pinyin, charIndex)

  try {
    // Check if this character already has a completed quiz (showing character)
    // If so, don't recreate the quiz, just move to next
    const existingQuizWriter = charQuizWriters.value[charIndex]
    if (existingQuizWriter) {
      // Check if character is already shown (quiz was completed)
      // If quiz is still active for this character, clean it up first
      try {
        existingQuizWriter.hideCharacter()
      } catch (e) {
        // Ignore cleanup errors
      }
    }

    // Clean up any existing animation writer for this character
    if (charWriters.value[charIndex]) {
      try {
        charWriters.value[charIndex].hideCharacter()
      } catch (e) {
        // Ignore cleanup errors
      }
      charWriters.value[charIndex] = null
    }

    // Clear the SVG container (keep only the grid and reference lines)
    // Remove any existing character paths from previous quiz or animation
    if (charContainer) {
      // Clear any existing paths from previous quiz or animation
      const existingPaths = charContainer.querySelectorAll('path')
      existingPaths.forEach(path => {
        // Remove paths that are not part of the grid pattern
        if (!path.closest('defs') && !path.closest('pattern')) {
          path.remove()
        }
      })
      // Clear any groups created by previous writers (but keep grid groups)
      const existingGroups = charContainer.querySelectorAll('g')
      existingGroups.forEach(group => {
        // Remove groups that are not part of the grid or defs
        if (!group.closest('defs') && !group.id?.includes('grid')) {
          group.remove()
        }
      })
    }

    // Create quiz writer with showCharacter: false
    const quizWriter = HanziWriter.create(charContainer, char, {
      width: 100,
      height: 100,
      padding: 5,
      showCharacter: false, // Hide character for quiz
      showOutline: true,
      strokeColor: toneColor,
      radicalColor: toneColor
    })

    charQuizWriters.value[charIndex] = quizWriter
    currentQuizIndex.value = charIndex

    // Start quiz for this character
    quizWriter.quiz({
      onComplete: () => {
        // Quiz completed for character

        // Mark character as completed
        if (!completedQuizChars.value.includes(charIndex)) {
          completedQuizChars.value.push(charIndex)
        }

        // Show success animation
        showSuccessAnimation.value = charIndex

        // Hide the quiz writer after completion and clear SVG to prevent double characters
        try {
          quizWriter.hideCharacter()
          // Clear all HanziWriter-created paths from the SVG container
          const container = charAnimationRefs.value[charIndex]
          if (container) {
            // Clear quiz paths
            const paths = container.querySelectorAll('path')
            paths.forEach(path => {
              // Remove paths that are not part of the grid pattern
              if (!path.closest('defs') && !path.closest('pattern')) {
                path.remove()
              }
            })
            // Remove groups created by quiz writer (but keep grid groups)
            const groups = container.querySelectorAll('g')
            groups.forEach(group => {
              // Keep groups that are in defs or have specific IDs for grid
              if (!group.closest('defs') && !group.id?.includes('grid')) {
                group.remove()
              }
            })
          }
          // Clear the quiz writer reference to prevent double characters
          charQuizWriters.value[charIndex] = null
        } catch (e) {
          // Error hiding character after quiz
        }

        // Hide success animation after 1.5 seconds
        setTimeout(() => {
          showSuccessAnimation.value = -1
        }, 1500)

        // Move to next character after a short delay
        setTimeout(async () => {
          if (isQuizActive.value) {
            // Get fresh hanzi array to check length
            const currentHanziArray = Array.isArray(word.value.hanzi) ? word.value.hanzi : word.value.hanzi.split('')
            const nextIndex = charIndex + 1
            if (nextIndex < currentHanziArray.length) {
              currentQuizIndex.value = nextIndex
              await startCharacterQuiz(nextIndex)
            } else {
              // All characters completed
              // Quiz completed for all characters
              cleanupQuiz()
            }
          }
        }, 2000) // Delay to show success animation before moving to next
      }
    })
  } catch (err) {
    // Error creating quiz writer
    // Try next character
    currentQuizIndex.value = charIndex + 1
    await startCharacterQuiz(charIndex + 1)
  }
}

// Clean up quiz writers
const cleanupQuiz = () => {
  charQuizWriters.value.forEach((writer, index) => {
    if (writer) {
      try {
        writer.hideCharacter()
        // Clear quiz paths from SVG container
        const container = charAnimationRefs.value[index]
        if (container) {
          // Remove all paths and groups created by quiz writer
          // Keep only grid pattern, defs, reference lines, and text (fallback)
          const paths = container.querySelectorAll('path')
          paths.forEach(path => {
            // Remove paths that are not part of the grid pattern
            if (!path.closest('defs') && !path.closest('pattern')) {
              path.remove()
            }
          })
          // Remove groups created by quiz writer (but keep grid groups)
          const groups = container.querySelectorAll('g')
          groups.forEach(group => {
            // Remove groups that are not part of the grid or defs
            // Keep groups that are in defs or have specific IDs for grid
            if (!group.closest('defs') && !group.id?.includes('grid')) {
              group.remove()
            }
          })
        }
      } catch (e) {
        // Ignore cleanup errors
      }
    }
  })
  charQuizWriters.value = []
  isQuizActive.value = false
  currentQuizIndex.value = -1
  completedQuizChars.value = []
  showSuccessAnimation.value = -1
}

// Check if Web Speech API is supported
const isSpeechSupported = computed(() => {
  return typeof window !== 'undefined' && 'speechSynthesis' in window
})

// Helper function to speak Chinese text using browser's Web Speech API
const speakChinese = (text) => {
  if (!isSpeechSupported.value) {
    // Speech Synthesis not supported
    return
  }
  if (!text) return

  // Cancel any existing speech
  window.speechSynthesis.cancel()

  const utterance = new SpeechSynthesisUtterance(text)
  utterance.lang = 'zh-CN'  // Mandarin Chinese
  utterance.rate = 0.5     // Faster speed
  utterance.pitch = 1       // Normal pitch
  utterance.volume = 1      // Full volume

  // Handle events
  utterance.onstart = () => {
    isPlayingSound.value = true
  }

  utterance.onend = () => {
    isPlayingSound.value = false
    currentUtterance = null
  }

  utterance.onerror = (event) => {
    // Speech synthesis error
    isPlayingSound.value = false
    currentUtterance = null
    error.value = 'Failed to play pronunciation'
  }

  currentUtterance = utterance
  window.speechSynthesis.speak(utterance)
}

// Play whole word pronunciation
const playSound = () => {
  if (!word.value || !word.value.hanzi || isPlayingSound.value) {
    return
  }

  // Stop other actions before starting pronunciation
  if (isAnimating.value) {
    stopAllAnimations()
  }
  if (isQuizActive.value) {
    cleanupQuiz()
  }

  speakChinese(word.value.hanzi)
}

// Play single character pronunciation
const playCharPronunciation = (index) => {
  if (!word.value || !word.value.hanzi || isPlayingSound.value) {
    return
  }

  // Stop other actions before starting pronunciation
  if (isAnimating.value) {
    stopAllAnimations()
  }
  if (isQuizActive.value) {
    cleanupQuiz()
  }

  const chars = Array.from(word.value.hanzi)
  const char = chars[index]
  if (!char) return
  speakChinese(char)
}

// Helper function to split pinyin string into array
const getSentencePinyinArray = (pinyin) => {
  if (!pinyin) return []
  return pinyin.trim().split(/\s+/).filter(p => p)
}

// Helper function to speak Khmer text using browser's Web Speech API
const speakKhmer = (text) => {
  if (!isSpeechSupported.value) {
    // Speech Synthesis not supported
    return
  }
  if (!text) {
    // No text provided for Khmer speech
    return
  }

  // Cancel any existing speech
  window.speechSynthesis.cancel()
  isPlayingKhmerSentence.value = false
  currentKhmerSentenceUtterance = null

  let hasSpoken = false // Flag to prevent double speech

  // Function to actually speak with available voices
  const doSpeak = () => {
    if (hasSpoken) {
      // Already spoken, skipping duplicate
      return
    }
    hasSpoken = true

    const utterance = new SpeechSynthesisUtterance(text)

    // Get available voices
    const voices = window.speechSynthesis.getVoices()
    // Available voices loaded

    // Try to find a Khmer voice with multiple search strategies
    let khmerVoice = voices.find(voice => {
      const lang = voice.lang.toLowerCase()
      const name = voice.name.toLowerCase()
      return lang === 'km' || lang === 'km-kh' || lang.startsWith('km') ||
        lang.includes('khmer') || name.includes('khmer') || name.includes('cambodia')
    })

    // If still not found, try to find any Southeast Asian voice that might handle Khmer better
    if (!khmerVoice) {
      khmerVoice = voices.find(voice => {
        const lang = voice.lang.toLowerCase()
        return lang.includes('th') || lang.includes('vi') || lang.includes('lo') // Thai, Vietnamese, Lao
      })
      if (khmerVoice) {
        // Using Southeast Asian voice as fallback
      }
    }

    if (khmerVoice) {
      utterance.voice = khmerVoice
      utterance.lang = khmerVoice.lang
      // Using voice
    } else {
      // Try multiple Khmer language code variations
      const langCodes = ['km-KH', 'km', 'kmr', 'khm']
      let langSet = false
      for (const code of langCodes) {
        // Check if any voice supports this code
        const testVoice = voices.find(v => v.lang.toLowerCase().includes(code.toLowerCase()))
        if (testVoice) {
          utterance.lang = code
          langSet = true
          // Using lang code
          break
        }
      }
      if (!langSet) {
        utterance.lang = 'km-KH' // Default to Khmer (Cambodia)
        // No Khmer voice found, using lang code
      }
    }

    utterance.rate = 0.85    // Slower for better clarity
    utterance.pitch = 1      // Normal pitch
    utterance.volume = 1     // Full volume

    // Handle events
    utterance.onstart = () => {
      isPlayingKhmerSentence.value = true
      // Khmer speech started
    }

    utterance.onend = () => {
      isPlayingKhmerSentence.value = false
      currentKhmerSentenceUtterance = null
      // Khmer speech ended
    }

    utterance.onerror = (event) => {
      // Speech synthesis error
      isPlayingKhmerSentence.value = false
      currentKhmerSentenceUtterance = null

      // If language not supported, try with no specific language (browser default)
      if (event.error === 'language-not-supported' || event.error === 'not-allowed') {
        // Khmer language not supported, trying with browser default voice
        const fallbackUtterance = new SpeechSynthesisUtterance(text)
        // Don't set lang, let browser use default
        fallbackUtterance.rate = 0.85
        fallbackUtterance.pitch = 1
        fallbackUtterance.volume = 1
        fallbackUtterance.onstart = () => {
          isPlayingKhmerSentence.value = true
        }
        fallbackUtterance.onend = () => {
          isPlayingKhmerSentence.value = false
          currentKhmerSentenceUtterance = null
        }
        fallbackUtterance.onerror = (err) => {
          isPlayingKhmerSentence.value = false
          currentKhmerSentenceUtterance = null
          // Fallback speech also failed
        }
        currentKhmerSentenceUtterance = fallbackUtterance
        window.speechSynthesis.speak(fallbackUtterance)
      }
    }

    currentKhmerSentenceUtterance = utterance
    window.speechSynthesis.speak(utterance)
  }

  // Check if voices are loaded
  const voices = window.speechSynthesis.getVoices()
  if (voices.length > 0) {
    // Voices already loaded, speak immediately
    doSpeak()
  } else {
    // Wait for voices to load
    // Waiting for voices to load
    let timeoutId = null
    const onVoicesChanged = () => {
      if (hasSpoken) return // Already spoken
      window.speechSynthesis.removeEventListener('voiceschanged', onVoicesChanged)
      if (timeoutId) clearTimeout(timeoutId)
      // Voices loaded, speaking now
      doSpeak()
    }
    window.speechSynthesis.addEventListener('voiceschanged', onVoicesChanged)

    // Fallback: if voices don't load within 1 second, try anyway
    timeoutId = setTimeout(() => {
      if (hasSpoken) return // Already spoken
      window.speechSynthesis.removeEventListener('voiceschanged', onVoicesChanged)
      // Voices timeout, speaking with default
      doSpeak()
    }, 1000)
  }
}

// Play Chinese example sentence pronunciation
const playExampleSentenceChinese = () => {
  if (!word.value || !word.value.example_sentence || isPlayingChineseSentence.value || isPlayingKhmerSentence.value) {
    return
  }

  // Cancel any existing speech
  if (currentChineseSentenceUtterance) {
    window.speechSynthesis.cancel()
  }

  const utterance = new SpeechSynthesisUtterance(word.value.example_sentence)
  utterance.lang = 'zh-CN'  // Mandarin Chinese
  utterance.rate = 0.5      // Faster speed for sentences
  utterance.pitch = 1       // Normal pitch
  utterance.volume = 1      // Full volume

  // Handle events
  utterance.onstart = () => {
    isPlayingChineseSentence.value = true
  }

  utterance.onend = () => {
    isPlayingChineseSentence.value = false
    currentChineseSentenceUtterance = null
  }

  utterance.onerror = (event) => {
    // Speech synthesis error
    isPlayingChineseSentence.value = false
    currentChineseSentenceUtterance = null
  }

  currentChineseSentenceUtterance = utterance
  window.speechSynthesis.speak(utterance)
}

// Play Khmer example sentence translation pronunciation
const playExampleSentenceKhmer = () => {
  if (!word.value || !word.value.example_sentence_meaning_khmer) {
    // No Khmer text to speak
    return
  }
  if (isPlayingChineseSentence.value || isPlayingKhmerSentence.value) {
    // Already playing speech
    return
  }
  // Playing Khmer speech
  speakKhmer(word.value.example_sentence_meaning_khmer)
}



onMounted(() => {
  fetchWord()
})

onUnmounted(() => {
  // Clean up all character writers
  charWriters.value.forEach(writer => {
    if (writer) {
      try {
        writer.hideCharacter()
      } catch (e) {
        // Ignore cleanup errors
      }
    }
  })
  charWriters.value = []

  // Clean up all quiz writers
  cleanupQuiz()

  // Clean up character animation refs (containers are now SVG elements)
  charAnimationRefs.value.forEach(container => {
    if (container) {
      // Container is now an SVG element, so we don't need to query for it
      // HanziWriter cleanup is handled above
    }
  })
  charAnimationRefs.value = []

  // Cancel any ongoing speech
  if (window.speechSynthesis && window.speechSynthesis.speaking) {
    window.speechSynthesis.cancel()
  }
  currentUtterance = null
  currentChineseSentenceUtterance = null
  currentKhmerSentenceUtterance = null
  isPlayingSound.value = false
  isPlayingChineseSentence.value = false
  isPlayingKhmerSentence.value = false
})

// Watch for route changes
watch(() => route.params.id, () => {
  fetchWord()
})
</script>
