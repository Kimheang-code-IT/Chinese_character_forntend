<template>
  <div class="space-y-3">
    <!-- Title / Info -->
    <div class="flex items-center justify-between">
      <h2 class="text-lg font-semibold text-slate-900 dark:text-slate-300">
        Stroke steps for: <span class="text-2xl ml-1 font-chinese">{{ displayChar }}</span>
      </h2>
      <span v-if="loading" class="text-xs text-slate-500 dark:text-slate-400">
        Loading stroke data…
      </span>
      <span v-else-if="error" class="text-xs text-red-500">{{ error }}</span>
    </div>

    <!-- Grid of step-by-step SVGs -->
    <div v-if="!loading && !error && strokes.length" class="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-2">
      <!-- stepIndex goes from 1..strokes.length -->
      <div v-for="stepIndex in strokes.length" :key="stepIndex" :class="[
        'relative border rounded-lg shadow-sm flex items-center justify-center',
        isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
      ]" style="aspect-ratio: 1 / 1;">
        <!-- SVG box -->
        <svg :viewBox="`0 0 ${svgSize} ${svgSize}`" class="w-full h-full" preserveAspectRatio="xMidYMid meet">
          <defs>
            <pattern :id="`grid-fanning-${stepIndex}`" width="7.5" height="7.5" patternUnits="userSpaceOnUse">
              <path d="M 7.5 0 L 0 0 0 7.5" fill="none" :stroke="isDark ? '#4b5563' : '#e5e7eb'" stroke-width="0.5" />
            </pattern>
          </defs>

          <!-- Grid background -->
          <rect :width="svgSize" :height="svgSize" :fill="`url(#grid-fanning-${stepIndex})`" />

          <!-- Center lines -->
          <line x1="0" :y1="svgSize / 2" :x2="svgSize" :y2="svgSize / 2" :stroke="isDark ? '#6b7280' : '#d1d5db'"
            stroke-width="0.5" />
          <line :x1="svgSize / 2" y1="0" :x2="svgSize / 2" :y2="svgSize" :stroke="isDark ? '#6b7280' : '#d1d5db'"
            stroke-width="0.5" />

          <!-- Diagonal lines for reference -->
          <line x1="0" y1="0" :x2="svgSize" :y2="svgSize" :stroke="isDark ? '#4b5563' : '#e5e7eb'" stroke-width="0.3"
            opacity="0.5" />
          <line :x1="svgSize" y1="0" x2="0" :y2="svgSize" :stroke="isDark ? '#4b5563' : '#e5e7eb'" stroke-width="0.3"
            opacity="0.5" />

          <!-- Character strokes + arrow -->
          <g :transform="transform">
            <!-- show strokes 0..stepIndex-1 -->
            <path v-for="(stroke, i) in strokes.slice(0, stepIndex)" :key="i" :d="stroke" :fill="strokeColor" />

            <!-- Arrow on the LAST stroke of this step (real direction) -->
            <polygon v-if="stepIndex > 0 && getArrowPoints(stepIndex - 1)" :points="getArrowPoints(stepIndex - 1)"
              :fill="isDark ? '#fb923c' : '#ef4444'" opacity="0.95" />
          </g>
        </svg>

        <!-- Step number label -->
        <div :class="[
          'absolute top-1 left-1 text-[10px] px-1.5 py-0.5 rounded',
          isDark ? 'bg-gray-700/80 text-gray-300' : 'bg-white/80 text-gray-700'
        ]">
          {{ stepIndex }}
        </div>
      </div>
    </div>

    <!-- No data state -->
    <div v-else-if="!loading && !error" :class="[
      'text-sm',
      isDark ? 'text-gray-400' : 'text-gray-500'
    ]">
      No stroke data available.
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useTheme } from '../composables/useTheme.js'
import HanziWriter from 'hanzi-writer'

/**
 * Props:
 * - char: a single Chinese character, e.g. '是'
 *   If you pass a word like '我是', we will use only the first character.
 */
const props = defineProps({
  char: {
    type: String,
    required: true,
  },
})

// Get dark mode state
const { isDark } = useTheme()

// state
const strokes = ref([])          // array of path strings
const medians = ref([])          // array of median points per stroke
const loading = ref(false)
const error = ref(null)
const transform = ref('')        // SVG transform string from HanziWriter
const svgSize = 75               // size of the square (like docs example)

// We only use the first character if user passes multiple
const displayChar = computed(() => {
  if (!props.char) return ''
  return Array.from(props.char)[0]
})

// Stroke color based on dark mode
const strokeColor = computed(() => {
  return isDark.value ? '#e5e7eb' : '#111'
})

const loadStrokeData = async () => {
  if (!displayChar.value) return

  loading.value = true
  error.value = null
  strokes.value = []
  medians.value = []
  transform.value = ''

  try {
    // Load raw character data from HanziWriter
    const charData = await HanziWriter.loadCharacterData(displayChar.value)

    if (!charData || !charData.strokes || !charData.strokes.length) {
      error.value = 'No stroke data found for this character.'
      return
    }

    strokes.value = charData.strokes
    medians.value = charData.medians || []

    // Medians structure loaded

    // Get transform for scaling to svgSize x svgSize
    const transformData = HanziWriter.getScalingTransform(svgSize, svgSize)
    transform.value = transformData.transform
  } catch (err) {
    error.value = 'Failed to load stroke data.'
  } finally {
    loading.value = false
  }
}

/**
 * Build arrow triangle points for a stroke using its medians.
 * - We take the LAST two median points to get the direction.
 * - Then we build a small triangle pointing along that direction.
 * - Coordinates are in the same character space as strokes,
 *   and get scaled by the same <g :transform="transform">.
 */
const getArrowPoints = (strokeIndex) => {
  try {
    // Check if medians data exists
    if (!medians.value || medians.value.length === 0) {
      return ''
    }

    // Check if this stroke has medians
    if (strokeIndex < 0 || strokeIndex >= medians.value.length) {
      return ''
    }

    const pts = medians.value[strokeIndex]

    // Check if medians array exists and has enough points
    if (!pts || !Array.isArray(pts) || pts.length < 2) {
      return ''
    }

    const n = pts.length

    // Get last two points
    const point1 = pts[n - 2]
    const point2 = pts[n - 1]

    // Handle both [x, y] and {x, y} formats
    const x1 = Array.isArray(point1) ? point1[0] : point1.x
    const y1 = Array.isArray(point1) ? point1[1] : point1.y
    const x2 = Array.isArray(point2) ? point2[0] : point2.x
    const y2 = Array.isArray(point2) ? point2[1] : point2.y

    if (x1 === undefined || y1 === undefined || x2 === undefined || y2 === undefined) {
      return ''
    }

    const dx = x2 - x1
    const dy = y2 - y1
    const len = Math.sqrt(dx * dx + dy * dy)

    // If points are too close, use a default direction
    if (len < 0.1) {
      // Use a small default direction (right)
      const ux = 1
      const uy = 0
      const arrowLength = 12
      const arrowWidth = 8
      const tipX = x2
      const tipY = y2
      const baseX = tipX - ux * arrowLength
      const baseY = tipY - uy * arrowLength
      const px = -uy
      const py = ux
      const halfW = arrowWidth / 2
      const leftX = baseX + px * halfW
      const leftY = baseY + py * halfW
      const rightX = baseX - px * halfW
      const rightY = baseY - py * halfW
      return `${tipX},${tipY} ${leftX},${leftY} ${rightX},${rightY}`
    }

    // Unit direction vector
    const ux = dx / len
    const uy = dy / len

    // Arrow dimensions in character coordinate space (larger for visibility)
    const arrowLength = 12   // how far back from the tip
    const arrowWidth = 8     // total width of the base

    // Tip of the arrow = last median point
    const tipX = x2
    const tipY = y2

    // Base center point (behind tip)
    const baseX = tipX - ux * arrowLength
    const baseY = tipY - uy * arrowLength

    // Perpendicular vector for width
    const px = -uy
    const py = ux

    const halfW = arrowWidth / 2

    // Left and right base corners
    const leftX = baseX + px * halfW
    const leftY = baseY + py * halfW
    const rightX = baseX - px * halfW
    const rightY = baseY - py * halfW

    // SVG polygon "x1,y1 x2,y2 x3,y3"
    return `${tipX},${tipY} ${leftX},${leftY} ${rightX},${rightY}`
  } catch (err) {
    return ''
  }
}

onMounted(() => {
  loadStrokeData()
})

// Reload if prop char changes
watch(
  () => props.char,
  () => {
    loadStrokeData()
  }
)
</script>

<style scoped>
/* optional: extra styling here */
</style>
