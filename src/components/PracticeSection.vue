<template>
  <div class="practice-section">
    <!-- Top Section: Word Info (Left) + Stroke Order (Right) -->
    <div class="top-section">
      <!-- Left: Word Information -->
      <div class="word-info">
        <!-- Character Column (Left) and Meanings Column (Right) -->
        <div class="main-row">
          <!-- Character Column: Pinyin, Character, Khmer Pinyin -->
          <div class="character-column">
            <!-- English Pinyin (Top) -->
            <div class="pinyin-text">
              {{ displayPinyin }}
            </div>
            <!-- Chinese Character (Middle) -->
            <div class="chinese-character font-chinese">
              {{ displayCharacter }}
            </div>
            <!-- Khmer Pinyin (Bottom) -->
            <div v-if="word.khmer_pinyin" class="khmer-pinyin-text">
              {{ word.khmer_pinyin }}
            </div>
          </div>

          <!-- Meanings Column: English and Khmer stacked -->
          <div class="meanings-column mt-8">
            <div class="english-meaning">
              <span class="value">{{ word.meaning_english || '' }}</span>
            </div>
            <div class="khmer-translation">
              <span class="value">{{ word.meaning_khmer || '' }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Right: Stroke Order Visualization -->
      <div class="stroke-order-section" :style="{ width: strokeOrderWidth + 'px' }">
        <div class="stroke-order-title">笔顺</div>
        <div class="stroke-order-grid">
          <CompactStrokeOrder :char="firstCharacter" @stroke-count="handleStrokeCount" />
        </div>
      </div>
    </div>

    <!-- Practice Grid: Dynamic pinyin rows + character rows (alternating) -->
    <div class="practice-grid">
      <!-- Alternating rows: pinyin, character, pinyin, character, etc. -->
      <template v-for="row in totalRows">
        <!-- Pinyin rows (only first 4 show text: rows 1, 3, 5, 7) -->
        <div v-if="row % 2 === 1 && row <= 7" :key="`pinyin-row-${row}`" class="pinyin-row">
          <div v-for="col in columnCount" :key="`pinyin-${row}-${col}`" class="pinyin-cell">
            <!-- Grid pattern background -->
            <svg class="pinyin-grid-pattern" viewBox="0 0 100 100" preserveAspectRatio="none">
              <defs>
                <pattern :id="`pinyin-grid-${row}-${col}`" x="0" y="0" width="10" height="10"
                  patternUnits="userSpaceOnUse">
                  <path d="M 10 0 L 0 0 0 10" fill="none" stroke="#60a5fa" stroke-width="0.3" stroke-dasharray="1,1" />
                </pattern>
              </defs>
              <rect width="100" height="100" :fill="`url(#pinyin-grid-${row}-${col})`" />
              <line x1="50" y1="0" x2="50" y2="100" stroke="#60a5fa" stroke-width="0.5" stroke-dasharray="2,2" />
              <line x1="0" y1="50" x2="100" y2="50" stroke="#60a5fa" stroke-width="0.5" stroke-dasharray="2,2" />
            </svg>
            <div class="pinyin-text-cell" :class="col === 1 ? 'pinyin-bold' : 'pinyin-light'">
              {{ displayPinyin }}
            </div>
          </div>
        </div>
        <!-- Character rows (even rows) -->
        <div v-else-if="row % 2 === 0" :key="`char-row-${row}`" class="grid-row">
          <GridCell v-for="col in columnCount" :key="`char-${row}-${col}`"
            :character="shouldShowFullCharacter(col, row) ? firstCharacter : ''"
            :stroke-data="strokeData.strokes.length > 0 ? strokeData : null"
            :stroke-count="getStrokeCountForColumn(col, row)" :cell-id="`${row}-${col}`"
            :full-color="(row / 2 === 1) && col === 1 && strokeData.strokes.length > 0" class="grid-cell" />
        </div>
        <!-- Empty pinyin rows (rows 9, 11, 13, 15) - free space -->
        <div v-else :key="`empty-pinyin-row-${row}`" class="pinyin-row">
          <div v-for="col in columnCount" :key="`empty-pinyin-${row}-${col}`" class="pinyin-cell">
            <!-- Grid pattern background -->
            <svg class="pinyin-grid-pattern" viewBox="0 0 100 100" preserveAspectRatio="none">
              <defs>
                <pattern :id="`pinyin-grid-${row}-${col}`" x="0" y="0" width="10" height="10"
                  patternUnits="userSpaceOnUse">
                  <path d="M 10 0 L 0 0 0 10" fill="none" stroke="#60a5fa" stroke-width="0.3" stroke-dasharray="1,1" />
                </pattern>
              </defs>
              <rect width="100" height="100" :fill="`url(#pinyin-grid-${row}-${col})`" />
              <line x1="50" y1="0" x2="50" y2="100" stroke="#60a5fa" stroke-width="0.5" stroke-dasharray="2,2" />
              <line x1="0" y1="50" x2="100" y2="50" stroke="#60a5fa" stroke-width="0.5" stroke-dasharray="2,2" />
            </svg>
          </div>
        </div>
      </template>
    </div>
  </div>
</template>

<script setup>
import { computed, ref, onMounted, watch } from 'vue'
import GridCell from './GridCell.vue'
import CompactStrokeOrder from './CompactStrokeOrder.vue'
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

// Dynamic width based on stroke count
const strokeCount = ref(0)

const handleStrokeCount = (count) => {
  strokeCount.value = count
}

// Calculate dynamic width: each stroke step is ~42px (37px width + 5px gap)
const strokeOrderWidth = computed(() => {
  if (strokeCount.value === 0) return 450 // default width
  // Calculate: (stroke count * step width) + padding
  const stepWidth = 42 // 37px width + 5px gap
  const minWidth = 200 // minimum width for title
  const calculatedWidth = strokeCount.value * stepWidth + 50 // +50 for padding/margins
  return Math.max(calculatedWidth, minWidth)
})

// Extract character(s) from word
const displayCharacter = computed(() => {
  if (!props.word) return ''
  return props.word.word || props.word.hanzi || ''
})

// Extract pinyin from word
const displayPinyin = computed(() => {
  if (!props.word) return ''
  return props.word.englishPinyin || props.word.pinyin || ''
})

// Get first character for stroke order (single character only)
const firstCharacter = computed(() => {
  const char = displayCharacter.value
  if (!char) return ''
  // For multi-character words, use only the first character for stroke order
  return Array.from(char)[0] || ''
})

// Stroke data for progressive display
const strokeData = ref({ strokes: [], transform: '' })
const svgSize = 100 // Size for grid cell stroke display (increased for bigger characters)

// Load stroke data for the character
const loadStrokeData = async () => {
  const char = firstCharacter.value
  if (!char) {
    strokeData.value = { strokes: [], transform: '' }
    return
  }

  try {
    const charData = await HanziWriter.loadCharacterData(char)
    if (charData && charData.strokes && charData.strokes.length > 0) {
      const transformData = HanziWriter.getScalingTransform(svgSize, svgSize)
      strokeData.value = {
        strokes: charData.strokes,
        transform: transformData.transform
      }
    } else {
      strokeData.value = { strokes: [], transform: '' }
    }
  } catch (err) {
    strokeData.value = { strokes: [], transform: '' }
  }
}

// Calculate number of columns based on stroke count
// When stroke count <= 7: show 8 columns (minimum)
// When stroke count > 7: show strokeCount + 1 columns
// Column 1 = full character, Columns 2+ = progressive strokes
const columnCount = computed(() => {
  if (strokeData.value.strokes && strokeData.value.strokes.length > 0) {
    const strokeCount = strokeData.value.strokes.length
    // Minimum 8 columns, otherwise strokeCount + 1
    return Math.max(8, strokeCount + 1)
  }
  // Default to 8 columns if no stroke data
  return 8
})

// Calculate number of rows based on column count
// When columnCount is 10, show 9 pinyin rows + 9 character rows = 18 rows total
// Otherwise, show 8 pinyin rows + 8 character rows = 16 rows total
const totalRows = computed(() => {
  return columnCount.value === 10 ? 18 : 16
})

// Calculate number of pinyin rows with text (first 4 rows)
const pinyinRowsWithText = computed(() => {
  return columnCount.value === 10 ? 9 : 8
})

// Get stroke count for a specific column (progressive: 1, 2, 3, ..., total)
// All character rows: Column 1 = full character, Column 2 = stroke 1, Column 3 = strokes 1+2, etc.
const getStrokeCountForColumn = (col, row) => {
  if (!strokeData.value.strokes || strokeData.value.strokes.length === 0) {
    return 0
  }
  const totalStrokes = strokeData.value.strokes.length

  // Column 1: Full character (all strokes)
  if (col === 1) {
    return totalStrokes
  }

  // Columns 2+: Progressive strokes (Column 2 = 1 stroke, Column 3 = 2 strokes, etc.)
  // Continue progression through all columns, including when it reaches full character
  return Math.min(col - 1, totalStrokes)
}

// Check if cell should show full character (first column of first character row only, and only if no stroke data)
const shouldShowFullCharacter = (col, row) => {
  const charRowIndex = row / 2 // Character row index (1, 2, 3, ...)
  return col === 1 && charRowIndex === 1 && (!strokeData.value.strokes || strokeData.value.strokes.length === 0)
}

onMounted(() => {
  loadStrokeData()
})

watch(() => firstCharacter.value, () => {
  loadStrokeData()
})
</script>

<style scoped>
.practice-section {
  width: 100%;
  margin-bottom: 0;
  position: relative;
  z-index: 1;
}

/* Top Section: Word Info + Stroke Order */
.top-section {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 20px;
  gap: 20px;
}

/* Left: Word Information */
.word-info {
  flex: 1;
  display: flex;
  flex-direction: column;
}

/* Main Row: Character Column and Meanings Column */
.main-row {
  display: flex;
  align-items: flex-start;
  gap: 20px;
}

/* Character Column: Pinyin (top), Character (middle), Khmer Pinyin (bottom) */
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
}

.khmer-pinyin-text {
  font-size: 20px;
  color: #666;
  font-weight: 500;
  line-height: 1.2;
  font-family: 'Noto Sans Khmer', 'Khmer OS', 'Khmer', sans-serif;
}

/* Meanings Column: Stack English and Khmer vertically */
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

/* Right: Stroke Order */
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
  /* Compact stroke order display */
  max-height: 200px;
  overflow-x: hidden;
  overflow-y: auto;
}

/* Practice Grid: Pinyin row + 9 columns × 11 rows */
.practice-grid {
  border: 2px solid #9ca3af;
  background: #f0fdf4;
  /* Light green background */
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

.pinyin-grid-pattern {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}

.pinyin-text-cell {
  position: relative;
  z-index: 1;
}

.pinyin-cell:last-child {
  border-right: none;
}

.pinyin-text-cell {
  font-size: 14px;
  text-align: center;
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
}

.grid-row:last-child {
  border-bottom: none;
}

.grid-cell {
  flex: 1;
  border-right: 1px solid #9ca3af;
  min-width: 0;
}

.grid-cell:last-child {
  border-right: none;
}

/* Print Styles */
@media print {
  .top-section {
    margin-bottom: 15px;
    gap: 15px;
  }

  .pinyin-text {
    font-size: 20px;
  }

  .chinese-character {
    font-size: 42px;
  }

  .khmer-pinyin-text {
    font-size: 18px;
  }

  .english-meaning,
  .khmer-translation {
    font-size: 14px;
  }

  .stroke-order-section {
    width: 400px;
  }

  .stroke-order-grid {
    max-height: 60px;
    overflow-x: auto;
    overflow-y: hidden;
  }
}
</style>
