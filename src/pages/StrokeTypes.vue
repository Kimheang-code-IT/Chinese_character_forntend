<template>
  <div class="max-w-6xl mx-auto py-3 sm:py-4 lg:py-6 px-3 sm:px-4 safe-top safe-bottom">
    <!-- Header -->
      <div class="mb-4 sm:mb-5 lg:mb-6">
        <h1 class="text-xl sm:text-2xl lg:text-3xl font-bold mb-1 sm:mb-2 text-slate-900 dark:text-white">
          Chinese Stroke Types
        </h1>
        <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          32 basic stroke types (汉字笔画名称表) with shapes, names, and pinyin
        </p>
      </div>
      <!-- Stroke Types Grid -->
      <div v-if="filteredStrokeTypes.length > 0"
        class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2 sm:gap-3">
        <div v-for="stroke in filteredStrokeTypes" :key="stroke.id"
          class="bg-white dark:bg-slate-800 rounded-lg shadow-sm p-2 sm:p-3 border transition-all duration-200 hover:shadow-md hover:scale-105"
          :class="[
            isDark
              ? 'border-gray-700 hover:border-blue-500'
              : 'border-gray-200 hover:border-blue-500'
          ]">
          <!-- Stroke Number -->
          <div class="text-[8px] sm:text-[10px] font-semibold mb-1 text-slate-500 dark:text-slate-400">
            #{{ stroke.id }}
          </div>

          <!-- Stroke Shape (Smaller) -->
          <div class="text-2xl sm:text-3xl lg:text-4xl font-chinese text-center mb-1 sm:mb-2 text-slate-900 dark:text-white"
            style="min-height: 40px; sm:min-height: 50px; display: flex; align-items: center; justify-content: center;">
            {{ stroke.shape }}
          </div>

          <!-- Chinese Name -->
          <div class="text-sm sm:text-base font-semibold text-center mb-1 font-chinese text-slate-900 dark:text-white">
            {{ stroke.name_cn }}
          </div>

          <!-- Pinyin -->
          <div class="text-center mb-1">
            <button @click="playPronunciation(stroke.name_cn)" :disabled="isPlayingSound"
              class="text-xs sm:text-sm text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 active:text-blue-800 dark:active:text-blue-200 transition-colors duration-200 flex items-center justify-center gap-1 mx-auto disabled:opacity-50 disabled:cursor-not-allowed touch-target tap-highlight min-h-[44px] sm:min-h-0 px-2 py-2">
              <span>{{ stroke.pinyin }}</span>
              <svg v-if="isPlayingSound" class="w-3 h-3 animate-pulse" fill="none" stroke="currentColor"
                viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5l-4 4H5v6h2l4 4V5z" />
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M15.54 8.46a5 5 0 010 7.07M18.07 5.93a9 9 0 010 12.73" />
              </svg>
              <svg v-else class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
              </svg>
            </button>
          </div>

          <!-- Khmer Translation -->
          <div v-if="stroke.name_khmer" class="text-[10px] sm:text-xs text-center mb-1 khmer-text text-slate-600 dark:text-slate-400">
            {{ stroke.name_khmer }}
          </div>

          <!-- English Name -->
          <div class="text-[10px] sm:text-xs text-center text-slate-600 dark:text-slate-400 italic">
            {{ stroke.name_en }}
          </div>
        </div>
      </div>

      <!-- Empty State -->
      <div v-else class="text-center py-8 sm:py-12 text-sm sm:text-base text-slate-500 dark:text-slate-400">
        No stroke types found matching "{{ searchQuery }}"
      </div>
    </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useTheme } from '../composables/useTheme.js'

const { isDark } = useTheme()
const searchQuery = ref('')
const isPlayingSound = ref(false)
let currentUtterance = null

// 32 basic stroke types data
const strokeTypes = [
  { id: 1, shape: "丶", name_cn: "点", pinyin: "diǎn", name_en: "dot", name_khmer: "ចំណុច" },
  { id: 2, shape: "一", name_cn: "横", pinyin: "héng", name_en: "horizontal", name_khmer: "ផ្ដេក" },
  { id: 3, shape: "丨", name_cn: "竖", pinyin: "shù", name_en: "vertical", name_khmer: "បញ្ឈរ" },
  { id: 4, shape: "丿", name_cn: "撇", pinyin: "piě", name_en: "left-falling", name_khmer: "ទាញឆ្វេង" },
  { id: 5, shape: "㇏", name_cn: "捺", pinyin: "nà", name_en: "right-falling", name_khmer: "ទាញស្ដាំ" },
  { id: 6, shape: "㇀", name_cn: "提", pinyin: "tí", name_en: "rising", name_khmer: "លើក" },
  { id: 7, shape: "𠃌", name_cn: "撇点", pinyin: "piě diǎn", name_en: "left-fall + dot", name_khmer: "ទាញឆ្វេង + ចំណុច" },
  { id: 8, shape: "𠃋", name_cn: "竖提", pinyin: "shù tí", name_en: "vertical + rise", name_khmer: "បញ្ឈរ + លើក" },
  { id: 9, shape: "𠃍", name_cn: "横折提", pinyin: "héng zhé tí", name_en: "horizontal bend + rise", name_khmer: "ផ្ដេកបត់ + លើក" },
  { id: 10, shape: "㇂", name_cn: "弯钩", pinyin: "wān gōu", name_en: "curved hook", name_khmer: "កោង" },
  { id: 11, shape: "亅", name_cn: "竖钩", pinyin: "shù gōu", name_en: "vertical hook", name_khmer: "បញ្ឈរកោង" },
  { id: 12, shape: "㇃", name_cn: "竖弯钩", pinyin: "shù wān gōu", name_en: "vertical bend hook", name_khmer: "បញ្ឈរបត់កោង" },
  { id: 13, shape: "㇁", name_cn: "斜钩", pinyin: "xié gōu", name_en: "slanting hook", name_khmer: "ទ្រេតកោង" },
  { id: 14, shape: "㇄", name_cn: "卧钩", pinyin: "wò gōu", name_en: "lying hook", name_khmer: "ដេកកោង" },
  { id: 15, shape: "㇅", name_cn: "横钩", pinyin: "héng gōu", name_en: "horizontal hook", name_khmer: "ផ្ដេកកោង" },
  { id: 16, shape: "㇈", name_cn: "横折钩", pinyin: "héng zhé gōu", name_en: "horizontal bend hook", name_khmer: "ផ្ដេកបត់កោង" },
  { id: 17, shape: "𠃊", name_cn: "横折弯钩", pinyin: "héng zhé wān gōu", name_en: "horizontal bend-curve hook", name_khmer: "ផ្ដេកបត់កោង" },
  { id: 18, shape: "𠃑", name_cn: "横撇弯钩", pinyin: "héng piě wān gōu", name_en: "horizontal-left-curve hook", name_khmer: "ផ្ដេកទាញឆ្វេងកោង" },
  { id: 19, shape: "𠃎", name_cn: "横折折钩", pinyin: "héng zhé zhé gōu", name_en: "horizontal double-bend hook", name_khmer: "ផ្ដេកបត់ពីរកោង" },
  { id: 20, shape: "𠃊", name_cn: "竖折折钩", pinyin: "shù zhé zhé gōu", name_en: "vertical double-bend hook", name_khmer: "បញ្ឈរបត់ពីរកោង" },
  { id: 21, shape: "𠃋", name_cn: "竖弯", pinyin: "shù wān", name_en: "vertical bend", name_khmer: "បញ្ឈរបត់" },
  { id: 22, shape: "𠃍", name_cn: "横折弯", pinyin: "héng zhé wān", name_en: "horizontal bend-curve", name_khmer: "ផ្ដេកបត់" },
  { id: 23, shape: "𠃌", name_cn: "横折", pinyin: "héng zhé", name_en: "horizontal bend", name_khmer: "ផ្ដេកបត់" },
  { id: 24, shape: "𠃊", name_cn: "竖折", pinyin: "shù zhé", name_en: "vertical bend", name_khmer: "បញ្ឈរបត់" },
  { id: 25, shape: "𠃎", name_cn: "撇折", pinyin: "piě zhé", name_en: "left-fall bend", name_khmer: "ទាញឆ្វេងបត់" },
  { id: 26, shape: "𠃌", name_cn: "横撇", pinyin: "héng piě", name_en: "horizontal + left-fall", name_khmer: "ផ្ដេក + ទាញឆ្វេង" },
  { id: 27, shape: "𠃓", name_cn: "横折折撇", pinyin: "héng zhé zhé piě", name_en: "horizontal double-bend + left-fall", name_khmer: "ផ្ដេកបត់ពីរ + ទាញឆ្វេង" },
  { id: 28, shape: "𠃛", name_cn: "竖折撇", pinyin: "shù zhé piě", name_en: "vertical bend + left-fall", name_khmer: "បញ្ឈរបត់ + ទាញឆ្វេង" },
  { id: 29, shape: "𠃎", name_cn: "横斜钩", pinyin: "héng xié gōu", name_en: "horizontal slant hook", name_khmer: "ផ្ដេកទ្រេតកោង" },
  { id: 30, shape: "𠃊", name_cn: "竖折折", pinyin: "shù zhé zhé", name_en: "vertical double bend", name_khmer: "បញ្ឈរបត់ពីរ" },
  { id: 31, shape: "𠃌", name_cn: "横折折", pinyin: "héng zhé zhé", name_en: "horizontal double bend", name_khmer: "ផ្ដេកបត់ពីរ" },
  { id: 32, shape: "𠃑", name_cn: "横折折折", pinyin: "héng zhé zhé zhé", name_en: "horizontal triple bend", name_khmer: "ផ្ដេកបត់បី" }
]

const filteredStrokeTypes = computed(() => {
  if (!searchQuery.value.trim()) {
    return strokeTypes
  }

  const query = searchQuery.value.toLowerCase().trim()
  return strokeTypes.filter(stroke =>
    stroke.name_cn.toLowerCase().includes(query) ||
    stroke.pinyin.toLowerCase().includes(query) ||
    stroke.name_en.toLowerCase().includes(query) ||
    (stroke.name_khmer && stroke.name_khmer.toLowerCase().includes(query)) ||
    stroke.id.toString().includes(query)
  )
})

// Get Khmer translation for stroke name
const getKhmerTranslation = (name_cn) => {
  const stroke = strokeTypes.find(s => s.name_cn === name_cn)
  return stroke?.name_khmer || ''
}

// Helper function to speak Chinese text using browser's Web Speech API (same as WordDetail.vue)
const speakChinese = (text) => {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    // Speech Synthesis not supported
    return
  }
  if (!text) return

  // Cancel any existing speech
  window.speechSynthesis.cancel()

  const utterance = new SpeechSynthesisUtterance(text)
  utterance.lang = 'zh-CN'  // Mandarin Chinese
  utterance.rate = 0.5     // Same speed as WordDetail.vue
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
  }

  currentUtterance = utterance
  window.speechSynthesis.speak(utterance)
}

// Play pronunciation (same as WordDetail.vue)
const playPronunciation = (pinyin) => {
  if (isPlayingSound.value) {
    return
  }
  speakChinese(pinyin)
}
</script>

<style scoped>
/* Additional styles if needed */
</style>
