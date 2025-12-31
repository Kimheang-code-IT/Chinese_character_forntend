<template>
  <div class="flex items-center justify-center min-h-[60vh] px-4 py-8 sm:py-12">
    <div class="w-full max-w-md text-center">
      <!-- Friendly Cartoon Character -->
      <div class="flex justify-center mb-6">
        <div class="relative">
          <!-- Floating animation background -->
          <div class="absolute inset-0 rounded-full bg-orange-200 dark:bg-orange-900/30 animate-pulse opacity-50"></div>
          
          <!-- Cute Cartoon Character Container -->
          <div class="relative w-48 h-48 sm:w-56 sm:h-56 animate-bounce">
            <svg viewBox="0 0 200 200" class="w-full h-full" xmlns="http://www.w3.org/2000/svg">
              <!-- Sparkles around character -->
              <g class="sparkles">
                <circle cx="30" cy="40" r="3" :fill="isDark ? '#fbbf24' : '#fcd34d'" class="sparkle-1"/>
                <circle cx="170" cy="50" r="2.5" :fill="isDark ? '#fbbf24' : '#fcd34d'" class="sparkle-2"/>
                <circle cx="40" cy="160" r="2" :fill="isDark ? '#fbbf24' : '#fcd34d'" class="sparkle-3"/>
                <circle cx="160" cy="170" r="3" :fill="isDark ? '#fbbf24' : '#fcd34d'" class="sparkle-4"/>
              </g>
              
              <!-- Cute Bow on Head -->
              <g class="bow">
                <ellipse cx="100" cy="25" rx="18" ry="12" 
                  :fill="isDark ? '#ec4899' : '#f472b6'" 
                  class="bow-main"/>
                <circle cx="95" cy="25" r="6" 
                  :fill="isDark ? '#be185d' : '#ec4899'" class="bow-center"/>
                <ellipse cx="85" cy="20" rx="8" ry="10" 
                  :fill="isDark ? '#ec4899' : '#f472b6'" class="bow-left"/>
                <ellipse cx="115" cy="20" rx="8" ry="10" 
                  :fill="isDark ? '#ec4899' : '#f472b6'" class="bow-right"/>
              </g>
              
              <!-- Big Cute Head (chibi style - bigger head) -->
              <circle cx="100" cy="70" r="50" 
                :fill="isDark ? '#fbbf24' : '#fef3c7'" 
                :stroke="isDark ? '#f59e0b' : '#fcd34d'" 
                stroke-width="2" class="character-head"/>
              
              <!-- Left Big Eye -->
              <ellipse cx="80" cy="65" rx="12" ry="16" 
                :fill="isDark ? '#1e293b' : '#0f172a'" class="eye-left"/>
              <ellipse cx="82" cy="62" rx="6" ry="8" fill="white" class="eye-shine"/>
              <circle cx="84" cy="60" r="2" fill="white" class="eye-sparkle"/>
              
              <!-- Right Big Eye -->
              <ellipse cx="120" cy="65" rx="12" ry="16" 
                :fill="isDark ? '#1e293b' : '#0f172a'" class="eye-right"/>
              <ellipse cx="118" cy="62" rx="6" ry="8" fill="white" class="eye-shine"/>
              <circle cx="116" cy="60" r="2" fill="white" class="eye-sparkle"/>
              
              <!-- Cute Small Nose -->
              <ellipse cx="100" cy="75" rx="3" ry="2" 
                :fill="isDark ? '#f59e0b' : '#fbbf24'" class="nose"/>
              
              <!-- Big Cute Smile -->
              <path d="M 85 85 Q 100 95 115 85" 
                :stroke="isDark ? '#1e293b' : '#0f172a'" 
                stroke-width="3.5" 
                stroke-linecap="round" 
                fill="none" 
                class="smile"/>
              
              <!-- Bigger Cheek Blush (Left) -->
              <ellipse cx="65" cy="80" rx="14" ry="12" 
                :fill="isDark ? '#f472b6' : '#fda4af'" 
                opacity="0.7" class="cheek-left"/>
              
              <!-- Bigger Cheek Blush (Right) -->
              <ellipse cx="135" cy="80" rx="14" ry="12" 
                :fill="isDark ? '#f472b6' : '#fda4af'" 
                opacity="0.7" class="cheek-right"/>
              
              <!-- Small Body (chibi style - smaller body) -->
              <ellipse cx="100" cy="140" rx="35" ry="40" 
                :fill="isDark ? '#fbbf24' : '#fef3c7'" 
                :stroke="isDark ? '#f59e0b' : '#fcd34d'" 
                stroke-width="2" class="character-body"/>
              
              <!-- Left Arm (smaller) -->
              <ellipse cx="60" cy="130" rx="10" ry="25" 
                :fill="isDark ? '#fbbf24' : '#fef3c7'" 
                class="arm-left" transform="rotate(-15 60 130)"/>
              
              <!-- Right Arm (waving, smaller) -->
              <ellipse cx="140" cy="130" rx="10" ry="25" 
                :fill="isDark ? '#fbbf24' : '#fef3c7'" 
                class="arm-right" transform="rotate(15 140 130)"/>
              
              <!-- Cute Question Mark (smaller, on body) -->
              <text x="100" y="150" 
                :fill="isDark ? '#1e293b' : '#0f172a'" 
                font-size="32" 
                font-weight="bold" 
                text-anchor="middle" 
                font-family="Arial, sans-serif" 
                class="question-mark">?</text>
            </svg>
          </div>
        </div>
      </div>
      
      <!-- Error Content -->
      <div class="space-y-4">
        <h3 class="text-xl sm:text-2xl font-bold text-red-800 dark:text-red-300">
          {{ title }}
        </h3>
        <p class="text-base sm:text-lg text-red-700 dark:text-red-400 leading-relaxed px-4">
          {{ getFriendlyMessage() }}
        </p>
        
        <!-- Action Buttons -->
        <div v-if="showRetry || showBack" class="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
          <button
            v-if="showRetry"
            @click="$emit('retry')"
            class="w-full sm:w-auto px-6 py-3 rounded-lg font-medium transition-all duration-200 
                   flex items-center justify-center gap-2 
                   bg-red-600 hover:bg-red-700 dark:bg-red-700 dark:hover:bg-red-600 
                   text-white shadow-md hover:shadow-lg transform hover:scale-105"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            Try Again
          </button>
          <button
            v-if="showBack"
            @click="$emit('back')"
            class="w-full sm:w-auto px-6 py-3 rounded-lg font-medium transition-all duration-200 
                   flex items-center justify-center gap-2 
                   bg-slate-200 hover:bg-slate-300 dark:bg-slate-700 dark:hover:bg-slate-600 
                   text-slate-700 dark:text-white shadow-md hover:shadow-lg transform hover:scale-105"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Go Back
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useTheme } from '../composables/useTheme.js'

const props = defineProps({
  error: {
    type: [String, Error],
    required: true
  },
  title: {
    type: String,
    default: 'Something went wrong'
  },
  message: {
    type: String,
    default: ''
  },
  showRetry: {
    type: Boolean,
    default: true
  },
  showBack: {
    type: Boolean,
    default: false
  }
})

defineEmits(['retry', 'back'])

const { isDark } = useTheme()

// Get friendly error message
const getFriendlyMessage = () => {
  // If custom message provided, use it
  if (props.message) {
    return props.message
  }

  // If error is an Error object with friendlyMessage
  if (props.error && typeof props.error === 'object' && props.error.friendlyMessage) {
    return props.error.friendlyMessage
  }

  // If error is a string, use it directly
  if (typeof props.error === 'string') {
    return props.error
  }

  // If error is an Error object, use its message
  if (props.error && typeof props.error === 'object' && props.error.message) {
    return props.error.message
  }

  // Default fallback
  return 'An unexpected error occurred. Please try again.'
}
</script>

<style scoped>
/* Sparkle animations */
@keyframes sparkle {
  0%, 100% {
    opacity: 0;
    transform: scale(0) rotate(0deg);
  }
  50% {
    opacity: 1;
    transform: scale(1.5) rotate(180deg);
  }
}

.sparkle-1 {
  animation: sparkle 2s ease-in-out infinite;
}

.sparkle-2 {
  animation: sparkle 2s ease-in-out infinite 0.5s;
}

.sparkle-3 {
  animation: sparkle 2s ease-in-out infinite 1s;
}

.sparkle-4 {
  animation: sparkle 2s ease-in-out infinite 1.5s;
}

/* Bow animation */
.bow {
  animation: bow-bounce 2s ease-in-out infinite;
}

@keyframes bow-bounce {
  0%, 100% {
    transform: translateY(0) rotate(0deg);
  }
  50% {
    transform: translateY(-3px) rotate(5deg);
  }
}

/* Character animations */
.character-body {
  animation: float 3s ease-in-out infinite;
}

.character-head {
  animation: float 3s ease-in-out infinite 0.1s;
}

/* Big cute eyes blinking */
.eye-left, .eye-right {
  animation: blink 4s ease-in-out infinite;
}

@keyframes float {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-8px);
  }
}

@keyframes blink {
  0%, 90%, 100% {
    transform: scaleY(1);
  }
  92%, 98% {
    transform: scaleY(0.05);
  }
}

/* Eye sparkle animation */
.eye-sparkle {
  animation: sparkle-twinkle 1.5s ease-in-out infinite;
}

@keyframes sparkle-twinkle {
  0%, 100% {
    opacity: 0.8;
    transform: scale(1);
  }
  50% {
    opacity: 1;
    transform: scale(1.3);
  }
}

/* Arm animations */
.arm-left {
  animation: float 3s ease-in-out infinite 0.2s;
}

.arm-right {
  animation: wave 1.2s ease-in-out infinite;
  transform-origin: 140px 130px;
}

@keyframes wave {
  0%, 100% {
    transform: rotate(15deg) translateY(0);
  }
  50% {
    transform: rotate(25deg) translateY(-3px);
  }
}

/* Cute smile animation */
.smile {
  animation: smile 2.5s ease-in-out infinite;
}

@keyframes smile {
  0%, 100% {
    opacity: 1;
    transform: scaleY(1);
  }
  50% {
    opacity: 0.95;
    transform: scaleY(1.1);
  }
}

/* Cheek blush pulse */
.cheek-left, .cheek-right {
  animation: blush 2s ease-in-out infinite;
}

@keyframes blush {
  0%, 100% {
    opacity: 0.7;
    transform: scale(1);
  }
  50% {
    opacity: 0.9;
    transform: scale(1.1);
  }
}

/* Question mark bounce */
.question-mark {
  animation: bounce 1.2s ease-in-out infinite;
}

@keyframes bounce {
  0%, 100% {
    transform: translateY(0) scale(1) rotate(0deg);
  }
  50% {
    transform: translateY(-8px) scale(1.15) rotate(5deg);
  }
}

/* Nose wiggle */
.nose {
  animation: wiggle 3s ease-in-out infinite;
}

@keyframes wiggle {
  0%, 100% {
    transform: translateX(0);
  }
  25% {
    transform: translateX(-1px);
  }
  75% {
    transform: translateX(1px);
  }
}
</style>

