<template>
  <div class="max-w-7xl mx-auto py-3 sm:py-4 lg:py-6 px-3 sm:px-4 safe-top safe-bottom">
    <!-- Header -->
    <div class="mb-3 sm:mb-4 lg:mb-6">
      <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-0 mb-2">
        <div class="flex-1">
          <h1 class="text-xl sm:text-2xl lg:text-3xl font-bold mb-1 sm:mb-2 text-slate-900 dark:text-white">
            汉语普通话声母韵母拼合表
          </h1>
          <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            Table of Combinations of Initials and Finals in Common Speech
          </p>
        </div>
        <button @click="showRules = !showRules"
          class="px-4 py-3 sm:px-4 sm:py-2 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white rounded-lg sm:rounded-sm transition-colors flex items-center justify-center gap-2 text-sm sm:text-sm font-medium w-full sm:w-auto touch-target tap-highlight min-h-[44px] sm:min-h-0">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
          </svg>
          {{ showRules ? 'Hide' : 'Show' }} Learning Rules
        </button>
      </div>
    </div>

    <!-- Learning Rules Section -->
    <Transition name="slide-fade">
      <div v-if="showRules"
        class="mb-3 sm:mb-4 lg:mb-6 bg-white dark:bg-slate-800 rounded-lg shadow-lg border border-slate-200 dark:border-slate-700 overflow-hidden">
        <div class="p-4 sm:p-6 lg:p-8 space-y-6 sm:space-y-8">
          <!-- Overview Section -->
          <div>
            <h2
              class="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mb-4 sm:mb-6 flex items-center gap-3">
              <div class="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 sm:h-7 sm:w-7 text-blue-600 dark:text-blue-400"
                  fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <span>Overview</span>
            </h2>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div
                class="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 rounded-xl p-5 border-2 border-blue-200 dark:border-blue-700">
                <div class="flex items-center gap-3 mb-2">
                  <div class="text-3xl font-bold text-blue-600 dark:text-blue-400">23</div>
                  <div>
                    <h3 class="text-lg font-bold text-slate-900 dark:text-white">声母</h3>
                    <p class="text-sm text-slate-600 dark:text-slate-400">Initials</p>
                  </div>
                </div>
                <p class="text-sm text-slate-700 dark:text-slate-300">Consonant sounds that start syllables</p>
              </div>
              <div
                class="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 rounded-xl p-5 border-2 border-purple-200 dark:border-purple-700">
                <div class="flex items-center gap-3 mb-2">
                  <div class="text-3xl font-bold text-purple-600 dark:text-purple-400">6</div>
                  <div>
                    <h3 class="text-lg font-bold text-slate-900 dark:text-white">单韵母</h3>
                    <p class="text-sm text-slate-600 dark:text-slate-400">Simple Finals</p>
                  </div>
                </div>
                <div class="flex flex-wrap gap-2 mt-2">
                  <span
                    class="px-2 py-1 bg-white dark:bg-slate-700 rounded text-sm font-mono text-purple-600 dark:text-purple-400">a</span>
                  <span
                    class="px-2 py-1 bg-white dark:bg-slate-700 rounded text-sm font-mono text-purple-600 dark:text-purple-400">o</span>
                  <span
                    class="px-2 py-1 bg-white dark:bg-slate-700 rounded text-sm font-mono text-purple-600 dark:text-purple-400">e</span>
                  <span
                    class="px-2 py-1 bg-white dark:bg-slate-700 rounded text-sm font-mono text-purple-600 dark:text-purple-400">i</span>
                  <span
                    class="px-2 py-1 bg-white dark:bg-slate-700 rounded text-sm font-mono text-purple-600 dark:text-purple-400">u</span>
                  <span
                    class="px-2 py-1 bg-white dark:bg-slate-700 rounded text-sm font-mono text-purple-600 dark:text-purple-400">ü</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Special Writing Rules -->
          <div>
            <h2
              class="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mb-4 sm:mb-6 flex items-center gap-3">
              <div class="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
                <svg xmlns="http://www.w3.org/2000/svg"
                  class="h-6 w-6 sm:h-7 sm:w-7 text-purple-600 dark:text-purple-400" fill="none" viewBox="0 0 24 24"
                  stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <span>Special Writing Rules (说明)</span>
            </h2>
            <div class="space-y-4 sm:space-y-5">
              <div v-for="(rule, index) in pinyinRules.writingRules" :key="index"
                class="bg-gradient-to-r from-purple-50 to-purple-100/50 dark:from-purple-900/20 dark:to-purple-800/10 rounded-xl p-5 sm:p-6 border-2 border-purple-200 dark:border-purple-700 shadow-sm">
                <div class="flex items-start gap-4">
                  <div
                    class="flex-shrink-0 w-8 h-8 rounded-full bg-purple-600 dark:bg-purple-500 text-white flex items-center justify-center font-bold text-lg">
                    {{ index + 1 }}
                  </div>
                  <div class="flex-1">
                    <p class="text-base sm:text-lg text-slate-800 dark:text-slate-200 mb-4 leading-relaxed">{{
                      rule.description }}</p>
                    <div v-if="rule.examples && rule.examples.length > 0" class="space-y-3">
                      <div v-for="(example, exIndex) in rule.examples" :key="exIndex"
                        class="bg-white dark:bg-slate-800 rounded-lg p-4 border border-purple-200 dark:border-purple-700">
                        <div class="flex flex-col sm:flex-row items-start sm:items-center gap-3">
                          <div class="flex items-center gap-3 flex-1">
                            <span
                              class="font-mono text-lg sm:text-xl font-bold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30 px-3 py-2 rounded">
                              {{ example.pinyin }}
                            </span>
                            <svg class="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                d="M13 7l5 5m0 0l-5 5m5-5H6" />
                            </svg>
                            <span
                              class="khmer-text text-lg sm:text-xl font-semibold text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-900/30 px-3 py-2 rounded">
                              {{ example.khmer }}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Tone Placement Rules -->
          <div>
            <h2
              class="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mb-4 sm:mb-6 flex items-center gap-3">
              <div class="p-2 bg-green-100 dark:bg-green-900/30 rounded-lg">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 sm:h-7 sm:w-7 text-green-600 dark:text-green-400"
                  fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                </svg>
              </div>
              <span>Tone Placement Rules (ការដាក់សញ្ញាសម្លេង)</span>
            </h2>
            <div class="space-y-5 sm:space-y-6">
              <div v-for="(method, index) in pinyinRules.toneRules" :key="index"
                class="bg-gradient-to-r rounded-xl p-5 sm:p-6 border-2 shadow-sm"
                :class="index === 0
                  ? 'from-green-50 to-green-100/50 dark:from-green-900/20 dark:to-green-800/10 border-green-200 dark:border-green-700'
                  : 'from-yellow-50 to-yellow-100/50 dark:from-yellow-900/20 dark:to-yellow-800/10 border-yellow-200 dark:border-yellow-700'">
                <div class="flex items-center gap-3 mb-4">
                  <div class="w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg text-white"
                    :class="index === 0 ? 'bg-green-600 dark:bg-green-500' : 'bg-yellow-600 dark:bg-yellow-500'">
                    {{ index + 1 }}
                  </div>
                  <h3 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                    {{ method.title }}
                  </h3>
                </div>
                <p class="text-base sm:text-lg text-slate-700 dark:text-slate-300 mb-5 leading-relaxed">{{
                  method.description }}</p>
                <div v-if="method.examples && method.examples.length > 0" class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div v-for="(example, exIndex) in method.examples" :key="exIndex"
                    class="bg-white dark:bg-slate-800 rounded-lg p-4 border-2" :class="index === 0
                      ? 'border-green-200 dark:border-green-700'
                      : 'border-yellow-200 dark:border-yellow-700'">
                    <div class="flex items-center justify-between gap-3">
                      <div class="flex-1 text-center">
                        <div class="text-xs text-slate-500 dark:text-slate-400 mb-1">Before</div>
                        <span class="font-mono text-xl sm:text-2xl font-bold text-slate-600 dark:text-slate-400">
                          {{ example.before }}
                        </span>
                      </div>
                      <svg class="w-6 h-6 text-slate-400 flex-shrink-0" fill="none" stroke="currentColor"
                        viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                          d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                      <div class="flex-1 text-center">
                        <div class="text-xs text-slate-500 dark:text-slate-400 mb-1">After</div>
                        <span class="font-mono text-xl sm:text-2xl font-bold" :class="index === 0
                          ? 'text-green-600 dark:text-green-400'
                          : 'text-yellow-600 dark:text-yellow-400'">
                          {{ example.after }}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Compound Finals Rules -->
          <div>
            <h2
              class="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mb-4 sm:mb-6 flex items-center gap-3">
              <div class="p-2 bg-orange-100 dark:bg-orange-900/30 rounded-lg">
                <svg xmlns="http://www.w3.org/2000/svg"
                  class="h-6 w-6 sm:h-7 sm:w-7 text-orange-600 dark:text-orange-400" fill="none" viewBox="0 0 24 24"
                  stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <span>Compound Finals Rules (复韵母)</span>
            </h2>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div v-for="(rule, index) in pinyinRules.compoundRules" :key="index"
                class="bg-gradient-to-br from-orange-50 to-orange-100/50 dark:from-orange-900/20 dark:to-orange-800/10 rounded-xl p-5 border-2 border-orange-200 dark:border-orange-700 shadow-sm">
                <div class="mb-4">
                  <div class="text-xs font-semibold text-orange-600 dark:text-orange-400 uppercase tracking-wide mb-2">
                    Formula
                  </div>
                  <div
                    class="font-mono text-lg sm:text-xl font-bold text-slate-900 dark:text-white bg-white dark:bg-slate-800 px-3 py-2 rounded border border-orange-200 dark:border-orange-700">
                    {{ rule.formula }}
                  </div>
                </div>
                <div class="flex items-center gap-2 mb-4">
                  <svg class="w-5 h-5 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                  <div>
                    <div class="text-xs text-slate-500 dark:text-slate-400 mb-1">Written as</div>
                    <div class="font-mono text-xl font-bold text-blue-600 dark:text-blue-400">
                      {{ rule.written }}
                    </div>
                  </div>
                </div>
                <div class="mb-4">
                  <div class="text-xs text-slate-500 dark:text-slate-400 mb-1">Pronounced as</div>
                  <div class="text-sm text-slate-700 dark:text-slate-300 italic">
                    {{ rule.pronounced }}
                  </div>
                </div>
                <div v-if="rule.example" class="pt-4 border-t border-orange-200 dark:border-orange-700">
                  <div class="text-xs text-slate-500 dark:text-slate-400 mb-2">Example</div>
                  <div class="flex items-center gap-2">
                    <span
                      class="font-mono text-lg font-bold text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/30 px-3 py-1.5 rounded">
                      {{ rule.example }}
                    </span>
                    <span v-if="rule.exampleKhmer"
                      class="khmer-text text-base font-semibold text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-900/30 px-3 py-1.5 rounded">
                      {{ rule.exampleKhmer }}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Transition>

    <!-- Pinyin Combination Table -->
    <div class="overflow-x-auto touch-scroll bg-white dark:bg-slate-800 rounded-sm shadow-sm -mx-2 sm:mx-0">
      <table class="w-full border-collapse">
        <thead>
          <tr>
            <!-- First cell (corner) -->
            <th
              class="sticky left-0 z-10 bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 p-1 sm:p-2 font-semibold text-xs sm:text-sm text-slate-900 dark:text-white min-w-[60px] sm:min-w-[80px]">
              声母<br />Initial
            </th>
            <!-- Finals header row -->
            <th v-for="final in finals" :key="final"
              class="border border-slate-300 dark:border-slate-600 p-1 sm:p-2 font-semibold text-center text-[10px] sm:text-xs text-slate-900 dark:text-white bg-slate-50 dark:bg-slate-700 min-w-[45px] sm:min-w-[60px]">
              <div class="flex flex-col items-center gap-0.5">
                <span>{{ final }}</span>
                <span v-if="getKhmerPinyin(final)" class="khmer-text text-[8px] sm:text-[10px] opacity-70"
                  :class="isDark ? 'text-gray-300' : 'text-gray-600'">
                  {{ getKhmerPinyin(final) }}
                </span>
              </div>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="initial in initials" :key="initial">
            <!-- Initial column (sticky) -->
            <td
              class="sticky left-0 z-10 bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 p-1 sm:p-2 font-semibold text-center text-xs sm:text-sm text-slate-900 dark:text-white">
              <div class="flex flex-col items-center gap-0.5">
                <span>{{ initial || '(零)' }}</span>
                <span v-if="initial && getKhmerPinyin(initial)" class="khmer-text text-[8px] sm:text-[10px] opacity-70"
                  :class="isDark ? 'text-gray-300' : 'text-gray-600'">
                  {{ getKhmerPinyin(initial) }}
                </span>
              </div>
            </td>
            <!-- Pinyin cells -->
            <td v-for="final in finals" :key="`${initial}-${final}`"
              class="border border-slate-300 dark:border-slate-600 p-1 sm:p-2 text-center" :class="[
                isValidCombination(initial, final)
                  ? ''
                  : 'bg-slate-50 dark:bg-slate-900/50',
                isDark ? 'text-white' : 'text-slate-900'
              ]">
              <div v-if="isValidCombination(initial, final)" class="flex flex-col items-center gap-0.5">
                <span class="text-xs sm:text-sm font-medium">
                  {{ getPinyinSyllable(initial, final) }}
                </span>
                <span v-if="getKhmerPinyin(getPinyinSyllable(initial, final))"
                  class="khmer-text text-[8px] sm:text-[10px] opacity-70"
                  :class="isDark ? 'text-gray-300' : 'text-gray-600'">
                  {{ getKhmerPinyin(getPinyinSyllable(initial, final)) }}
                </span>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useTheme } from '../composables/useTheme.js'

const { isDark } = useTheme()
const searchQuery = ref('')
const showRules = ref(false)

// Initials (声母) - in order as shown in the table
const initials = ['b', 'p', 'm', 'f', 'd', 't', 'n', 'l', 'z', 'c', 's', 'zh', 'ch', 'sh', 'r', 'j', 'q', 'x', 'g', 'k', 'h', '', 'y', 'w']

// Finals (韵母) - in order as shown in the table
const finals = [
  'a', 'o', 'e', 'er', 'ai', 'ei', 'ao', 'ou', 'an', 'en', 'ang', 'eng', 'ong',
  'i', 'ia', 'iao', 'ie', 'iu', 'ian', 'in', 'iang', 'ing', 'iong',
  'u', 'ua', 'uo', 'uai', 'ui', 'uan', 'un', 'uang', 'ueng',
  'ü', 'üe', 'üan', 'ün'
]

// Valid combinations based on Mandarin Chinese phonology
const validCombinations = {
  'b': ['a', 'o', 'ai', 'ei', 'ao', 'an', 'en', 'ang', 'eng', 'i', 'iao', 'ie', 'iu', 'ian', 'in', 'ing', 'u'],
  'p': ['a', 'o', 'ai', 'ei', 'ao', 'ou', 'an', 'en', 'ang', 'eng', 'i', 'iao', 'ie', 'iu', 'ian', 'in', 'ing', 'u'],
  'm': ['a', 'o', 'e', 'ai', 'ei', 'ao', 'ou', 'an', 'en', 'ang', 'eng', 'i', 'ia', 'iao', 'ie', 'iu', 'ian', 'in', 'iang', 'ing', 'u', 'uo'],
  'f': ['a', 'o', 'ei', 'ou', 'an', 'en', 'ang', 'eng', 'u', 'uo'],
  'd': ['a', 'e', 'ai', 'ei', 'ao', 'ou', 'an', 'en', 'ang', 'eng', 'ong', 'i', 'iao', 'ie', 'iu', 'ian', 'in', 'ing', 'u', 'uo', 'ui', 'uan', 'un'],
  't': ['a', 'e', 'ai', 'ei', 'ao', 'ou', 'an', 'en', 'ang', 'eng', 'ong', 'i', 'iao', 'ie', 'iu', 'ian', 'in', 'ing', 'u', 'uo', 'ui', 'uan', 'un'],
  'n': ['a', 'e', 'ai', 'ei', 'ao', 'ou', 'an', 'en', 'ang', 'eng', 'ong', 'i', 'ia', 'iao', 'ie', 'iu', 'ian', 'in', 'iang', 'ing', 'u', 'uo', 'uan', 'ü', 'üe', 'üan'],
  'l': ['a', 'e', 'ai', 'ei', 'ao', 'ou', 'an', 'en', 'ang', 'eng', 'ong', 'i', 'ia', 'iao', 'ie', 'iu', 'ian', 'in', 'iang', 'ing', 'u', 'uo', 'uan', 'un', 'ü', 'üe', 'üan'],
  'z': ['a', 'e', 'i', 'ai', 'ei', 'ao', 'ou', 'an', 'en', 'ang', 'eng', 'ong', 'u', 'uo', 'ui', 'uan', 'un'],
  'c': ['a', 'e', 'i', 'ai', 'ei', 'ao', 'ou', 'an', 'en', 'ang', 'eng', 'ong', 'u', 'uo', 'ui', 'uan', 'un'],
  's': ['a', 'e', 'i', 'ai', 'ei', 'ao', 'ou', 'an', 'en', 'ang', 'eng', 'ong', 'u', 'uo', 'ui', 'uan', 'un'],
  'zh': ['a', 'e', 'i', 'ai', 'ei', 'ao', 'ou', 'an', 'en', 'ang', 'eng', 'ong', 'u', 'ua', 'uo', 'uai', 'ui', 'uan', 'un', 'uang'],
  'ch': ['a', 'e', 'i', 'ai', 'ei', 'ao', 'ou', 'an', 'en', 'ang', 'eng', 'ong', 'u', 'ua', 'uo', 'uai', 'ui', 'uan', 'un', 'uang'],
  'sh': ['a', 'e', 'i', 'ai', 'ei', 'ao', 'ou', 'an', 'en', 'ang', 'eng', 'u', 'ua', 'uo', 'uai', 'ui', 'uan', 'un', 'uang'],
  'r': ['e', 'i', 'ao', 'ou', 'an', 'en', 'ang', 'eng', 'ong', 'u', 'ua', 'uo', 'ui', 'uan', 'un'],
  'j': ['i', 'ia', 'iao', 'ie', 'iu', 'ian', 'in', 'iang', 'ing', 'iong', 'ü', 'üe', 'üan', 'ün'],
  'q': ['i', 'ia', 'iao', 'ie', 'iu', 'ian', 'in', 'iang', 'ing', 'iong', 'ü', 'üe', 'üan', 'ün'],
  'x': ['i', 'ia', 'iao', 'ie', 'iu', 'ian', 'in', 'iang', 'ing', 'iong', 'ü', 'üe', 'üan', 'ün'],
  'g': ['a', 'e', 'ai', 'ei', 'ao', 'ou', 'an', 'en', 'ang', 'eng', 'ong', 'u', 'ua', 'uo', 'uai', 'ui', 'uan', 'un', 'uang'],
  'k': ['a', 'e', 'ai', 'ei', 'ao', 'ou', 'an', 'en', 'ang', 'eng', 'ong', 'u', 'ua', 'uo', 'uai', 'ui', 'uan', 'un', 'uang'],
  'h': ['a', 'e', 'ai', 'ei', 'ao', 'ou', 'an', 'en', 'ang', 'eng', 'ong', 'u', 'ua', 'uo', 'uai', 'ui', 'uan', 'un', 'uang'],
  '': ['a', 'o', 'e', 'er', 'ai', 'ei', 'ao', 'ou', 'an', 'en', 'ang', 'eng', 'ong', 'i', 'ia', 'iao', 'ie', 'iu', 'ian', 'in', 'iang', 'ing', 'iong', 'u', 'ua', 'uo', 'uai', 'ui', 'uan', 'un', 'uang', 'ueng', 'ü', 'üe', 'üan', 'ün'],
  'y': ['a', 'e', 'ao', 'ou', 'an', 'ang', 'ong', 'i', 'ia', 'iao', 'ie', 'iu', 'ian', 'in', 'iang', 'ing', 'iong', 'u', 'uan', 'un', 'ü', 'üe', 'üan', 'ün'],
  'w': ['a', 'o', 'ai', 'ei', 'an', 'en', 'ang', 'eng', 'u', 'ua', 'uo', 'uai', 'ui', 'uan', 'un', 'uang', 'ueng']
}

// Check if a combination is valid
const isValidCombination = (initial, final) => {
  if (!validCombinations[initial]) return false
  return validCombinations[initial].includes(final)
}

// Get the pinyin syllable for a combination
const getPinyinSyllable = (initial, final) => {
  if (!isValidCombination(initial, final)) return ''

  // Handle special cases
  if (final === 'ui') {
    // ui is written as uei in some contexts, but displayed as ui
    return initial + 'ui'
  }
  if (final === 'iu') {
    return initial + 'iu'
  }

  return initial + final
}

// Comprehensive Khmer pronunciation mapping for pinyin sounds
// Maps pinyin sounds to Khmer script for pronunciation guidance
const khmerMap = {
  // Initials (声母) - 23 initials total
  'b': 'ប៉', 'p': 'ផ', 'm': 'ម៉', 'f': 'ហ្វ',
  'd': 'ដ', 't': 'ត', 'n': 'ន', 'l': 'ល',
  'g': 'ក', 'k': 'ខ', 'h': 'ហ',
  'j': 'ជី', 'q': 'ឈី', 'x': 'ស៊ី',
  'zh': 'ជឺ', 'ch': 'ឈឺ', 'sh': 'ស៊ឺ', 'r': 'រឺ',
  'z': 'ប៊ី', 'c': 'ឈី', 's': 'ស៊ី',
  'y': 'អ៊ូ', 'w': 'អ៊ូ',

  // Simple Finals (单韵母) - 6 simple finals
  'a': 'អា', 'o': 'អ', 'e': 'អឺ',
  'i': 'អឺ', 'u': 'អ៊ូ', 'ü': 'អ៊ូ',
  'er': 'អឺ',

  // Compound Finals (复韵母)
  'ai': 'អាយ', 'ei': 'អី', 'ao': 'អោ', 'ou': 'អូវ',
  'an': 'អាន', 'en': 'អឹន', 'in': 'អ៊ុន',
  'ang': 'អាង', 'eng': 'អ៊ុង', 'ing': 'អ៊ុង', 'ong': 'អុង',

  // i-series finals
  'ia': 'អ៊ែ', 'ie': 'អៀ', 'iao': 'អ៊ែវ', 'iu': 'អ៊ុវ',
  'ian': 'អៀន', 'iang': 'អ៊ែង', 'iong': 'យ៉ុង',

  // u-series finals
  'ua': 'អ័រ', 'uo': 'អ័រ', 'uai': 'អើយ', 'ui': 'មួយ',
  'uan': 'អ៊ិន', 'un': 'អ៊ុន', 'uang': 'អាំង', 'ueng': 'រ៉ឹង',

  // ü-series finals
  'üe': 'យៀ', 'üan': 'យៀន', 'ün': 'យ៉ឺន',

  // Special combinations for j, q, x with ü-series (written without dots)
  'ju': 'ជី', 'jue': 'ជៀ', 'juan': 'ជៀន', 'jun': 'ជីន',
  'qu': 'ឈី', 'que': 'ឈៀ', 'quan': 'ឈៀន', 'qun': 'ឈីន',
  'xu': 'ស៊ី', 'xue': 'ស៊ៀ', 'xuan': 'ស៊ៀន', 'xun': 'ស៊ីន'
}

// Get Khmer pronunciation for pinyin (phonetic approximation)
// Maps pinyin sounds to Khmer script for pronunciation guidance
const getKhmerPinyin = (pinyin) => {
  if (!pinyin || pinyin === '') return ''

  // Remove tone marks
  const cleanPinyin = pinyin.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()

  // Check for exact match first (for complete syllables, including special j/q/x + ü combinations)
  if (khmerMap[cleanPinyin]) {
    return khmerMap[cleanPinyin]
  }

  // Handle j, q, x with ü-series (written as ju, jue, juan, jun but pronounced as ü)
  // These are already in the map, but handle if they come through as separate parts
  if (cleanPinyin.startsWith('j') && (cleanPinyin === 'ju' || cleanPinyin === 'jue' || cleanPinyin === 'juan' || cleanPinyin === 'jun')) {
    return khmerMap[cleanPinyin] || ''
  }
  if (cleanPinyin.startsWith('q') && (cleanPinyin === 'qu' || cleanPinyin === 'que' || cleanPinyin === 'quan' || cleanPinyin === 'qun')) {
    return khmerMap[cleanPinyin] || ''
  }
  if (cleanPinyin.startsWith('x') && (cleanPinyin === 'xu' || cleanPinyin === 'xue' || cleanPinyin === 'xuan' || cleanPinyin === 'xun')) {
    return khmerMap[cleanPinyin] || ''
  }

  // Try to match compound initials + finals
  // Check for compound initials (zh, ch, sh) first
  if (cleanPinyin.startsWith('zh')) {
    const final = cleanPinyin.substring(2)
    const initialKhmer = khmerMap['zh'] || 'ជឺ'
    const finalKhmer = khmerMap[final] || ''
    if (finalKhmer) {
      return `${initialKhmer}${finalKhmer}`
    }
    // Try to find final by checking longer matches first
    for (let len = final.length; len > 0; len--) {
      const testFinal = final.substring(0, len)
      if (khmerMap[testFinal]) {
        return `${initialKhmer}${khmerMap[testFinal]}`
      }
    }
  }
  if (cleanPinyin.startsWith('ch')) {
    const final = cleanPinyin.substring(2)
    const initialKhmer = khmerMap['ch'] || 'ឈឺ'
    const finalKhmer = khmerMap[final] || ''
    if (finalKhmer) {
      return `${initialKhmer}${finalKhmer}`
    }
    // Try to find final by checking longer matches first
    for (let len = final.length; len > 0; len--) {
      const testFinal = final.substring(0, len)
      if (khmerMap[testFinal]) {
        return `${initialKhmer}${khmerMap[testFinal]}`
      }
    }
  }
  if (cleanPinyin.startsWith('sh')) {
    const final = cleanPinyin.substring(2)
    const initialKhmer = khmerMap['sh'] || 'ស៊ឺ'
    const finalKhmer = khmerMap[final] || ''
    if (finalKhmer) {
      return `${initialKhmer}${finalKhmer}`
    }
    // Try to find final by checking longer matches first
    for (let len = final.length; len > 0; len--) {
      const testFinal = final.substring(0, len)
      if (khmerMap[testFinal]) {
        return `${initialKhmer}${khmerMap[testFinal]}`
      }
    }
  }

  // Try single initial + final
  // First, try to match the longest possible final
  if (cleanPinyin.length > 1) {
    // List of possible finals to try (longest first for better matching)
    const finalCandidates = [
      'iang', 'iong', 'uang', 'ueng', 'üan', 'üe', 'ün',
      'iao', 'ian', 'uan', 'uai',
      'ia', 'ie', 'iu', 'ua', 'uo', 'ui', 'un',
      'ai', 'ei', 'ao', 'ou', 'an', 'en', 'in', 'ang', 'eng', 'ing', 'ong',
      'er', 'a', 'o', 'e', 'i', 'u', 'ü'
    ]

    // Try matching longer finals first (e.g., "iang" before "ia")
    for (const finalCandidate of finalCandidates) {
      if (cleanPinyin.endsWith(finalCandidate) && cleanPinyin.length > finalCandidate.length) {
        const initial = cleanPinyin.substring(0, cleanPinyin.length - finalCandidate.length)
        // Check if it's a valid initial (compound or single)
        let initialKhmer = ''
        if (khmerMap[initial]) {
          initialKhmer = khmerMap[initial]
        } else if (initial.length === 1 && khmerMap[initial]) {
          initialKhmer = khmerMap[initial]
        }
        const finalKhmer = khmerMap[finalCandidate] || ''
        if (initialKhmer && finalKhmer) {
          return `${initialKhmer}${finalKhmer}`
        }
      }
    }

    // Fallback: try single character initial + rest as final
    const initial = cleanPinyin[0]
    const final = cleanPinyin.substring(1)
    const initialKhmer = khmerMap[initial] || ''
    const finalKhmer = khmerMap[final] || ''
    if (initialKhmer && finalKhmer) {
      return `${initialKhmer}${finalKhmer}`
    }

    // If no initial found, just return final
    if (!initialKhmer && finalKhmer) {
      return finalKhmer
    }

    // Try to match final by checking longer matches first
    if (!finalKhmer && final.length > 0) {
      for (const finalCandidate of finalCandidates) {
        if (final.startsWith(finalCandidate) || final === finalCandidate) {
          const matchedFinal = khmerMap[finalCandidate]
          if (matchedFinal) {
            if (initialKhmer) {
              return `${initialKhmer}${matchedFinal}`
            }
            return matchedFinal
          }
        }
      }
    }
  }

  // Fallback: try to match single character
  if (cleanPinyin.length === 1 && khmerMap[cleanPinyin]) {
    return khmerMap[cleanPinyin]
  }

  return ''
}

// Filter table based on search query
const filteredInitials = computed(() => {
  if (!searchQuery.value.trim()) {
    return initials
  }

  const query = searchQuery.value.toLowerCase().trim()
  return initials.filter(initial => {
    // Check if any valid combination for this initial matches the query
    const validFinals = validCombinations[initial] || []
    return validFinals.some(final => {
      const syllable = getPinyinSyllable(initial, final)
      return syllable.toLowerCase().includes(query) ||
        syllable.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().includes(query)
    })
  })
})

const filteredFinals = computed(() => {
  if (!searchQuery.value.trim()) {
    return finals
  }

  const query = searchQuery.value.toLowerCase().trim()
  return finals.filter(final => {
    // Check if any valid combination for this final matches the query
    return initials.some(initial => {
      if (!isValidCombination(initial, final)) return false
      const syllable = getPinyinSyllable(initial, final)
      return syllable.toLowerCase().includes(query) ||
        syllable.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().includes(query)
    })
  })
})

// Pinyin Learning Rules Data Structure
const pinyinRules = {
  writingRules: [
    {
      description: 'j q x y ពេលប្រើជាមួយ ü üe üan ün ត្រូវសរសេរដោយលុបសញ្ញាចុចពីរ ខាងលើចោល តែអានបញ្ចេញសម្លេង ឬ ដដែល (When j, q, x, y are used with ü, üe, üan, ün, the two dots above should be removed when writing, but the pronunciation remains the same.)',
      examples: [
        { pinyin: 'ju', khmer: 'អានថា ជី' },
        { pinyin: 'jue', khmer: 'អានថា ជៀ' },
        { pinyin: 'juan', khmer: 'អានថា ជៀន' },
        { pinyin: 'jun', khmer: 'អានថា ជីន' }
      ]
    },
    {
      description: 'j q x y មិនអាចប្រើជាមួយអ៊ូ (U) បានទេ។ (j, q, x, y cannot be used with u.)'
    },
    {
      description: 'កាលណាគ្មានព្យញ្ជនៈនៅពីមុខស្រៈ i ត្រូវប្តូរ i → y (When there is no initial before i, change i → y)',
      examples: [
        { pinyin: 'ian → yan', khmer: 'អានថា យៀន' }
      ]
    },
    {
      description: 'កាលណាគ្មានព្យញ្ជនៈនៅពីមុខស្រៈ u ត្រូវប្តូរ u → w (When there is no initial before u, change u → w)',
      examples: [
        { pinyin: 'uan → wan', khmer: 'អានថា វ័ន' }
      ]
    },
    {
      description: 'អក្សរ 儿 (er) ពេលមានអក្សរមួយទៀតឈរពីមុខ ត្រូវសរសេរដោយលុប e ចោល (When er has another character before it, remove the e when writing)',
      examples: [
        { pinyin: '花儿 → huār', khmer: 'ហ័រអឺ' }
      ]
    }
  ],
  toneRules: [
    {
      title: 'របៀបទី១ (Method 1)',
      description: 'ការដាក់សញ្ញាសម្លេង ត្រូវគោរពតាមលេខរៀងនៃស្រៈទាំង6។ ស្រៈណានៅលំដាប់មុនគេ ត្រូវដាក់លើស្រះនោះ។ (Placing tone marks must follow the order of the 6 vowels: aoeiuü. Whichever vowel comes first in order, the tone mark must be placed on that vowel.)',
      examples: [
        { before: 'gao', after: 'gāo' },
        { before: 'xia', after: 'xià' },
        { before: 'xiao', after: 'xiǎo' },
        { before: 'dian', after: 'diàn' },
        { before: 'shei', after: 'shéi' },
        { before: 'jun', after: 'jūn' },
        { before: 'liu', after: 'liù' },
        { before: 'dui', after: 'duì' },
        { before: 'xiu', after: 'xiū' },
        { before: 'dun', after: 'dún' }
      ]
    },
    {
      title: 'របៀបទី២ (Method 2)',
      description: 'ស្រៈពិសេសមាន 3តួគឺ iuü។ (សព្ទសញ្ញាមិនអាចដាក់លើស្រៈពិសេសទាំងបីបានទេ) (Special vowels have 3 characters: i, u, ü. Tone marks cannot be placed on these three special vowels - place on the preceding vowel.)',
      examples: [
        { before: 'liu', after: 'liù' },
        { before: 'dui', after: 'duì' },
        { before: 'xiu', after: 'xiū' }
      ]
    }
  ],
  compoundRules: [
    {
      formula: 'i + ou',
      written: 'iu',
      pronounced: 'pronounced as iou',
      example: 'diu',
      exampleKhmer: 'អ៊ុវ'
    },
    {
      formula: 'u + ei',
      written: 'ui',
      pronounced: 'pronounced as uei',
      example: 'dui',
      exampleKhmer: 'មួយ'
    },
    {
      formula: 'u + en',
      written: 'un',
      pronounced: 'pronounced as uen',
      example: 'dun',
      exampleKhmer: 'អ៊ុន'
    }
  ]
}

</script>

<style scoped>
/* Sticky header and first column */
table thead th:first-child,
table tbody td:first-child {
  position: sticky;
  left: 0;
  z-index: 10;
}

/* Ensure proper background for sticky cells */
table thead th:first-child {
  background-color: rgb(241 245 249);
}

.dark table thead th:first-child {
  background-color: rgb(51 65 85);
}

table tbody td:first-child {
  background-color: rgb(241 245 249);
}

.dark table tbody td:first-child {
  background-color: rgb(51 65 85);
}

/* Table scroll styling */
.overflow-x-auto {
  scrollbar-width: thin;
  scrollbar-color: rgb(203 213 225) rgb(241 245 249);
}

.dark .overflow-x-auto {
  scrollbar-color: rgb(71 85 105) rgb(30 41 59);
}

.overflow-x-auto::-webkit-scrollbar {
  height: 8px;
}

.overflow-x-auto::-webkit-scrollbar-track {
  background: rgb(241 245 249);
  border-radius: 4px;
}

.dark .overflow-x-auto::-webkit-scrollbar-track {
  background: rgb(30 41 59);
}

.overflow-x-auto::-webkit-scrollbar-thumb {
  background: rgb(203 213 225);
  border-radius: 4px;
}

.dark .overflow-x-auto::-webkit-scrollbar-thumb {
  background: rgb(71 85 105);
}

/* Slide-fade transition for rules section */
.slide-fade-enter-active {
  transition: all 0.3s ease-out;
}

.slide-fade-leave-active {
  transition: all 0.3s ease-in;
}

.slide-fade-enter-from,
.slide-fade-leave-to {
  transform: translateY(-10px);
  opacity: 0;
}

/* Khmer text styling */
.khmer-text {
  font-family: 'Khmer', 'Noto Sans Khmer', sans-serif;
  font-size: 0.875rem;
}

/* Khmer text in learning rules section - larger size, responsive */
.khmer-text-rules {
  font-size: 14px;
}

@media (min-width: 640px) {
  .khmer-text-rules {
    font-size: 15px;
  }
}

@media (min-width: 1024px) {
  .khmer-text-rules {
    font-size: 16px;
  }
}
</style>
