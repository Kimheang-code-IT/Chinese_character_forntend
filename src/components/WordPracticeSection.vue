<template>
  <div class="word-practice-section">
    <!-- Stroke Order Title -->
    <div class="stroke-order-title">
      <span class="title-text">笔顺:</span>
      <span class="stroke-sequence">{{ strokeSequenceText }}</span>
    </div>

    <!-- Pinyin Row -->
    <div class="pinyin-row">
      <span v-for="squareIndex in 10" :key="squareIndex" class="pinyin-text">
        {{ getPinyinForSquare(squareIndex - 1) }}
      </span>
    </div>

    <!-- Example Row with Progressively Faded Characters -->
    <div class="example-row">
      <div v-for="squareIndex in 10" :key="squareIndex" class="character-square">
        <div v-if="loading" class="loading-placeholder">Loading...</div>
        <svg v-else-if="hasStrokeData" :viewBox="`0 0 ${svgSize} ${svgSize}`" class="character-svg"
          :style="{ opacity: getCharacterOpacity(squareIndex - 1) }">
          <g :transform="transform">
            <path v-for="(stroke, strokeIndex) in getVisibleStrokes(squareIndex - 1)" :key="strokeIndex" :d="stroke"
              :fill="squareIndex === 1 ? '#000' : '#666'" 
              :stroke="squareIndex === 1 ? '#000' : '#666'" 
              :stroke-width="squareIndex === 1 ? '2' : '1'" />
          </g>
        </svg>
        <div v-else class="no-data">No data</div>
      </div>
    </div>

    <!-- Practice Grid -->
    <div class="practice-grid">
      <div v-for="row in 5" :key="row" class="practice-row">
        <div v-for="col in 10" :key="col" class="practice-square">
          <div class="grid-lines"></div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import HanziWriter from 'hanzi-writer'

const props = defineProps({
  word: {
    type: Object,
    required: true
  },
  wordIndex: {
    type: Number,
    default: 0
  }
})

const svgSize = 60
const transform = ref('')
const strokeData = ref([]) // Array of arrays: [char1Strokes, char2Strokes, ...]
const strokeDataLoaded = ref([]) // Track which characters have loaded data
const loading = ref(true)
const totalStrokes = ref(0) // Total strokes across all characters

// Split word into individual characters
const characterArray = computed(() => {
  if (!props.word) return []
  // Support both 'word' and 'hanzi' properties
  const wordText = props.word.word || props.word.hanzi || ''
  return Array.from(wordText)
})

// Get pinyin for each character (split by space)
const pinyinArray = computed(() => {
  if (!props.word) return []
  // Support both 'englishPinyin' and 'pinyin' properties
  const pinyinText = props.word.englishPinyin || props.word.pinyin || ''
  return pinyinText.split(' ').filter(p => p)
})

// Get pinyin for a specific square (repeat pinyin across squares)
const getPinyinForSquare = (squareIndex) => {
  if (!pinyinArray.value.length) return ''
  // For single character words, repeat the pinyin
  // For multi-character words, cycle through pinyin
  const charIndex = squareIndex % characterArray.value.length
  return pinyinArray.value[charIndex] || pinyinArray.value[0] || ''
}

// Generate stroke sequence text (numbers 1, 2, 3...)
const strokeSequenceText = computed(() => {
  if (totalStrokes.value === 0) return ''
  return Array.from({ length: totalStrokes.value }, (_, i) => i + 1).join(' ')
})

// Check if we have stroke data
const hasStrokeData = computed(() => {
  return strokeData.value.length > 0 && strokeData.value.some(strokes => strokes && strokes.length > 0)
})

// Load stroke data for all characters in the word
const loadStrokeData = async () => {
  if (!characterArray.value.length) return

  loading.value = true
  strokeData.value = []
  strokeDataLoaded.value = []
  totalStrokes.value = 0

  try {
    // Load data for each character
    for (let i = 0; i < characterArray.value.length; i++) {
      const char = characterArray.value[i]
      try {
        const charData = await HanziWriter.loadCharacterData(char)
        if (charData && charData.strokes && charData.strokes.length > 0) {
          strokeData.value[i] = charData.strokes
          strokeDataLoaded.value[i] = true
          totalStrokes.value += charData.strokes.length
        } else {
          strokeData.value[i] = []
          strokeDataLoaded.value[i] = false
        }
      } catch (err) {
        strokeData.value[i] = []
        strokeDataLoaded.value[i] = false
      }
    }

    // Get transform for scaling
    const transformData = HanziWriter.getScalingTransform(svgSize, svgSize)
    transform.value = transformData.transform
  } catch (err) {
    // Error loading stroke data
  } finally {
    loading.value = false
  }
}

// Get visible strokes for a square position (0-9) in the example row
const getVisibleStrokes = (squareIndex) => {
  if (squareIndex === 0) {
    // First square: show complete first character (full bold)
    if (strokeData.value[0] && strokeData.value[0].length > 0) {
      return strokeData.value[0]
    }
    return []
  }

  // For squares 1-9, progressively show more strokes across all characters
  // Calculate total progress (0 to 1)
  const progress = squareIndex / 9 // 0.11 to 1.0
  
  // Collect all strokes from all characters in order
  const allStrokes = []
  for (let i = 0; i < strokeData.value.length; i++) {
    if (strokeData.value[i] && strokeData.value[i].length > 0) {
      allStrokes.push(...strokeData.value[i])
    }
  }

  if (allStrokes.length === 0) return []

  // Calculate how many strokes to show based on progress
  const strokeCount = Math.max(1, Math.ceil(allStrokes.length * progress))
  
  return allStrokes.slice(0, strokeCount)
}

// Get opacity for character (fade effect)
const getCharacterOpacity = (squareIndex) => {
  if (squareIndex === 0) return 1.0 // First square: full opacity (bold)
  if (squareIndex === 9) return 0.3 // Last square: light for tracing
  // Progressive fade: 1.0 -> 0.3
  return 1.0 - (squareIndex / 9) * 0.7
}

onMounted(() => {
  loadStrokeData()
})

watch(() => props.word, () => {
  loadStrokeData()
}, { deep: true })
</script>

<style scoped>
.word-practice-section {
  margin-bottom: 25px;
}

.stroke-order-title {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 8px;
  font-size: 14px;
  font-weight: 600;
}

.title-text {
  color: #000;
}

.stroke-sequence {
  color: #666;
  font-size: 12px;
}

.pinyin-row {
  display: flex;
  gap: 0;
  margin-bottom: 8px;
  height: 20px;
}

.pinyin-text {
  flex: 1;
  text-align: center;
  font-size: 12px;
  color: #000;
  font-weight: 500;
}

.example-row {
  display: flex;
  gap: 0;
  margin-bottom: 15px;
  height: 60px;
}

.character-square {
  flex: 1;
  position: relative;
  border: 1px solid #d1d5db;
  background: #f9fafb;
  display: flex;
  align-items: center;
  justify-content: center;
}

.character-svg {
  width: 100%;
  height: 100%;
}

.loading-placeholder {
  font-size: 10px;
  color: #9ca3af;
  text-align: center;
}

.no-data {
  font-size: 10px;
  color: #9ca3af;
  text-align: center;
}

.practice-grid {
  border: 1px solid #9ca3af;
  background: #e8f5e9;
}

.practice-row {
  display: flex;
  border-bottom: 1px solid #9ca3af;
}

.practice-row:last-child {
  border-bottom: none;
}

.practice-square {
  flex: 1;
  aspect-ratio: 1;
  position: relative;
  border-right: 1px solid #9ca3af;
  background: #e8f5e9;
}

.practice-square:last-child {
  border-right: none;
}

.grid-lines {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-image:
    linear-gradient(to right, #9ca3af 0, #9ca3af 0.5px, transparent 0.5px),
    linear-gradient(to bottom, #9ca3af 0, #9ca3af 0.5px, transparent 0.5px);
  background-size: 50% 50%;
  background-position: center;
  opacity: 0.5;
}

.grid-lines::before,
.grid-lines::after {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background: #9ca3af;
  opacity: 0.3;
}

.grid-lines::before {
  width: 100%;
  height: 0.5px;
}

.grid-lines::after {
  width: 0.5px;
  height: 100%;
}
</style>

