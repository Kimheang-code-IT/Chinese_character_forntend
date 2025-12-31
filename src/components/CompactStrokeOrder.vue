<template>
  <div class="compact-stroke-order">
    <div v-if="loading" class="loading-text">Loading stroke data...</div>
    <div v-else-if="error" class="error-text">{{ error }}</div>
    <div v-else-if="strokes.length" class="stroke-sequence">
      <!-- Show progressive stroke order: step 1, step 2, ..., complete -->
      <div v-for="stepIndex in strokes.length" :key="stepIndex" class="stroke-step">
        <svg :viewBox="`0 0 ${svgSize} ${svgSize}`" class="stroke-svg" preserveAspectRatio="xMidYMid meet">
          <defs>
            <pattern :id="`grid-compact-${stepIndex}`" width="7.5" height="7.5" patternUnits="userSpaceOnUse">
              <path d="M 7.5 0 L 0 0 0 7.5" fill="none" stroke="#e5e7eb" stroke-width="0.5" />
            </pattern>
          </defs>

          <!-- Grid background -->
          <rect :width="svgSize" :height="svgSize" :fill="`url(#grid-compact-${stepIndex})`" />

          <!-- Center lines -->
          <line x1="0" :y1="svgSize / 2" :x2="svgSize" :y2="svgSize / 2" stroke="#d1d5db" stroke-width="0.5" />
          <line :x1="svgSize / 2" y1="0" :x2="svgSize / 2" :y2="svgSize" stroke="#d1d5db" stroke-width="0.5" />

          <!-- Character strokes up to current step -->
          <g :transform="transform">
            <!-- Previous strokes in black -->
            <path v-for="(stroke, i) in strokes.slice(0, stepIndex - 1)" :key="`prev-${i}`" :d="stroke" fill="#000"
              stroke="#000" stroke-width="0.5" />
            <!-- Current stroke in red -->
            <path v-if="stepIndex > 0" :d="strokes[stepIndex - 1]" fill="#ef4444" stroke="#ef4444" stroke-width="2" />
          </g>
        </svg>
        <!-- Step number -->
        <div class="step-number">{{ stepIndex }}</div>
      </div>
    </div>
    <div v-else class="no-data-text">No stroke data</div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import HanziWriter from 'hanzi-writer'

const props = defineProps({
  char: {
    type: String,
    required: true
  }
})

const emit = defineEmits(['stroke-count'])

const strokes = ref([])
const loading = ref(false)
const error = ref(null)
const transform = ref('')
const svgSize = 30 // Size for stroke display (smaller character)

const displayChar = computed(() => {
  if (!props.char) return ''
  return Array.from(props.char)[0]
})

const loadStrokeData = async () => {
  if (!displayChar.value) return

  loading.value = true
  error.value = null
  strokes.value = []
  transform.value = ''

  try {
    const charData = await HanziWriter.loadCharacterData(displayChar.value)

    if (!charData || !charData.strokes || !charData.strokes.length) {
      error.value = 'No stroke data found'
      return
    }

    strokes.value = charData.strokes

    const transformData = HanziWriter.getScalingTransform(svgSize, svgSize)
    transform.value = transformData.transform

    // Emit stroke count to parent
    emit('stroke-count', strokes.value.length)
  } catch (err) {
    error.value = 'Failed to load stroke data'
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  loadStrokeData()
})

watch(
  () => props.char,
  () => {
    loadStrokeData()
  }
)
</script>

<style scoped>
.compact-stroke-order {
  width: 100%;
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
  left: -2px;
  font-size: 8px;
  font-weight: bold;
  color: #666;
  padding: 2px 4px;

}

.loading-text,
.error-text,
.no-data-text {
  font-size: 12px;
  color: #666;
  text-align: center;
  padding: 8px;
}

.error-text {
  color: #ef4444;
}
</style>
