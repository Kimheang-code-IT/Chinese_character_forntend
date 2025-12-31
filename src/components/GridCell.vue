<template>
  <div class="relative border border-gray-400 aspect-square bg-white">
    <!-- Grid pattern background -->
    <svg class="grid-pattern-svg absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100"
      preserveAspectRatio="none">
      <!-- Grid lines pattern -->
      <defs>
        <pattern :id="`grid-pattern-${cellId}`" x="0" y="0" width="10" height="10" patternUnits="userSpaceOnUse">
          <path d="M 10 0 L 0 0 0 10" fill="none" stroke="#60a5fa" stroke-width="0.3" stroke-dasharray="1,1" />
        </pattern>
      </defs>
      <rect width="100" height="100" :fill="`url(#grid-pattern-${cellId})`" />

      <!-- Vertical center line -->
      <line x1="50" y1="0" x2="50" y2="100" stroke="#60a5fa" stroke-width="0.5" stroke-dasharray="2,2" />
      <!-- Horizontal center line -->
      <line x1="0" y1="50" x2="100" y2="50" stroke="#60a5fa" stroke-width="0.5" stroke-dasharray="2,2" />
    </svg>

    <!-- Progressive stroke order SVG (if stroke data provided) -->
    <svg v-if="strokeData && strokeData.strokes && strokeData.strokes.length > 0 && strokeCount > 0"
      class="absolute inset-0 w-full h-full pointer-events-none stroke-character-svg" viewBox="0 0 100 100"
      preserveAspectRatio="xMidYMid meet">
      <g :transform="strokeData.transform">
        <!-- Render strokes up to strokeCount in full color -->
        <path v-for="(stroke, index) in strokeData.strokes.slice(0, strokeCount)" :key="`stroke-${index}`" :d="stroke"
          :fill="fullColor ? '#000' : '#e5e7eb'" :stroke="fullColor ? '#000' : '#e5e7eb'"
          :stroke-width="fullColor ? '2' : '1'" :opacity="fullColor ? '1' : '0.6'" />
      </g>
    </svg>

    <!-- Full character (if provided for tracing and no stroke data) -->
    <div v-else-if="character && (!strokeData || !strokeData.strokes || strokeData.strokes.length === 0)"
      class="absolute inset-0 flex items-center justify-center text-6xl font-chinese select-none tracing-char">
      {{ character }}
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  character: {
    type: String,
    default: ''
  },
  strokeData: {
    type: Object,
    default: null
  },
  strokeCount: {
    type: Number,
    default: 0
  },
  cellId: {
    type: String,
    default: () => Math.random().toString(36).substr(2, 9)
  },
  fullColor: {
    type: Boolean,
    default: false
  }
})
</script>

<style scoped>
/* Make cells wider than tall (smaller height) */
.aspect-square {
  aspect-ratio: 1.15 / 1;
}

/* Grid pattern should be visible behind everything */
.grid-pattern-svg {
  z-index: 1;
}

/* Stroke character should be above grid but below text */
.stroke-character-svg {
  z-index: 5;
}

/* Character text should be on top */
.tracing-char {
  color: #e5e7eb;
  z-index: 10;
}
</style>
