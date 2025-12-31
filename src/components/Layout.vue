<template>
  <div class="min-h-screen bg-slate-50 dark:bg-slate-900 transition-colors duration-200">
    <!-- Sticky Top Navigation Bar -->
    <header :class="[
      'sticky top-0 z-50 transition-all duration-300',
      isDark
        ? 'bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900  border-b border-gray-700'
        : 'bg-gradient-to-r from-white via-blue-50/30 to-white  border-b border-gray-300'
    ]">
      <div class="container mx-auto px-2 sm:px-4 lg:px-6">
        <div :class="[
          'flex items-center justify-between transition-all duration-300 ease-in-out gap-2 sm:gap-4',
          isScrolled ? 'h-[60px] sm:h-[50px]' : 'h-[70px] sm:h-[60px]'
        ]">
          <!-- Left Section: Menu Button + Logo -->
          <div class="flex items-center gap-2 sm:gap-3 flex-shrink-0">
            <!-- Mobile Menu Button (only visible on mobile) -->
            <button @click="toggleMobileMenu"
              class="md:hidden flex items-center justify-center p-2 rounded-lg transition-all duration-200 touch-target tap-highlight"
              :class="[
                isDark
                  ? 'text-gray-300 hover:bg-gray-700 hover:text-white'
                  : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
              ]" aria-label="Toggle menu">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path v-if="!showMobileMenu" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M4 6h16M4 12h16M4 18h16" />
                <path v-else stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <!-- App Logo -->
            <div class="border-gray-200 dark:border-gray-700 flex items-center justify-center flex-shrink-0"
              :class="isCollapsed ? 'py-0.5 px-1.5' : 'py-0.5 px-1 sm:px-2'">
              <div :class="[
                'flex items-center transition-all duration-300',
                isCollapsed ? 'w-10 h-10 justify-center' : 'w-full h-full',
              ]">
                <!-- Logo Graphic -->
                <div :class="[
                  'flex-shrink-0 transition-all duration-300',
                  isCollapsed ? 'w-12 h-12 mt-2' : 'w-8 h-8 sm:w-10 sm:h-10',
                ]">
                  <svg viewBox="0 0 120 120" class="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                    <!-- Lightbulb with Brain -->
                    <g transform="translate(62, 16)">
                      <!-- White background circle -->
                      <circle cx="0" cy="0" r="16" fill="white" class="dark:fill-gray-900" />
                      <!-- Lightbulb outer shape (light blue) -->
                      <path
                        d="M0,-11 Q-6.5,-11 -8.5,-4.5 Q-8.5,2 -6.5,6.5 Q-4.5,10.5 0,12.5 Q4.5,10.5 6.5,6.5 Q8.5,2 8.5,-4.5 Q6.5,-11 0,-11"
                        fill="#87CEEB" stroke="#1e40af" stroke-width="2.2" class="dark:stroke-blue-50" />
                      <!-- Brain inside (yellow with detailed convolutions) -->
                      <g transform="translate(0, 0)">
                        <!-- Brain main shape -->
                        <path
                          d="M-5.5,-2.5 Q-5.5,-5.5 -2.8,-5.5 Q0,-5.5 0,-2.8 Q0,-5.5 2.8,-5.5 Q5.5,-5.5 5.5,-2.8 Q5.5,0 2.8,2.8 Q0,5.5 -2.8,2.8 Q-5.5,0 -5.5,-2.8"
                          fill="#FFD700" stroke="#1e40af" stroke-width="1.8" class="dark:stroke-blue-50" />
                        <!-- Brain convolutions/ridges -->
                        <path d="M-3.5,-4 Q-1.5,-4 0,-3 Q1.5,-4 3.5,-4" stroke="#1e40af" stroke-width="1.2" fill="none"
                          class="dark:stroke-blue-50" />
                        <path d="M-4,-1.5 Q-2,-1.5 0,-0.5 Q2,-1.5 4,-1.5" stroke="#1e40af" stroke-width="1.2"
                          fill="none" class="dark:stroke-blue-50" />
                        <path d="M-3.5,1 Q-1.5,1 0,2 Q1.5,1 3.5,1" stroke="#1e40af" stroke-width="1.2" fill="none"
                          class="dark:stroke-blue-50" />
                        <!-- Brain hemispheres division -->
                        <line x1="0" y1="-5.5" x2="0" y2="2.8" stroke="#1e40af" stroke-width="1"
                          class="dark:stroke-blue-50" />
                      </g>
                      <!-- Lightbulb base -->
                      <rect x="-3.5" y="12.5" width="7" height="2.5" rx="1.2" fill="#1e40af"
                        class="dark:fill-blue-50" />
                      <rect x="-2.5" y="15" width="5" height="1.2" rx="0.6" fill="#1e40af" class="dark:fill-blue-50" />
                      <!-- Light rays from top and sides (centered) -->
                      <line x1="1" y1="-11" x2="0" y2="-18" stroke="#1e40af" stroke-width="2.5" stroke-linecap="round"
                        class="dark:stroke-blue-50" />
                      <line x1="-6.5" y1="-7" x2="-11" y2="-12" stroke="#1e40af" stroke-width="2.5"
                        stroke-linecap="round" class="dark:stroke-blue-50" />
                      <line x1="6.5" y1="-7" x2="11" y2="-12" stroke="#1e40af" stroke-width="2.5" stroke-linecap="round"
                        class="dark:stroke-blue-50" />
                      <line x1="-8.5" y1="0" x2="-13" y2="0" stroke="#1e40af" stroke-width="2.5" stroke-linecap="round"
                        class="dark:stroke-blue-50" />
                      <line x1="8.5" y1="0" x2="13" y2="0" stroke="#1e40af" stroke-width="2.5" stroke-linecap="round"
                        class="dark:stroke-blue-50" />
                      <line x1="-7" y1="5" x2="-11" y2="9" stroke="#1e40af" stroke-width="2.5" stroke-linecap="round"
                        class="dark:stroke-blue-50" />
                      <line x1="7" y1="5" x2="11" y2="9" stroke="#1e40af" stroke-width="2.5" stroke-linecap="round"
                        class="dark:stroke-blue-50" />
                    </g>

                    <!-- Top-left circle - Yellow with Laptop -->
                    <g transform="translate(30, 50)">
                      <circle cx="13" cy="-7.5" r="13" fill="#FFD700" stroke="#1e293b" stroke-width="1.8"
                        class="dark:stroke-gray-50" />
                      <rect x="6.5  " y="-13.5" width="14" height="10" rx="0.6" fill="#1e293b"
                        class="dark:fill-gray-600" />
                      <rect x="7.5" y="-4" width="12" height="2.4" rx="0.4" fill="#1e293b" class="dark:fill-gray-600" />
                    </g>

                    <!-- Top-right circle - Blue with A -->
                    <g transform="translate(90, 50)">
                      <circle cx="-8" cy="-8" r="13" fill="#3b82f6" stroke="#1e293b" stroke-width="1.8"
                        class="dark:stroke-gray-50" />
                      <text x="-8" y="-3" font-family="Arial, sans-serif" font-size="18" font-weight="bold" fill="white"
                        text-anchor="middle">
                        A
                      </text>
                    </g>

                    <!-- Bottom-left circle - Red with 文 -->
                    <g transform="translate(30, 80  )">
                      <circle cx="13" cy="-4" r="13" fill="#ef4444" stroke="#1e293b" stroke-width="1.8"
                        class="dark:stroke-gray-50" />
                      <text x="13" y="3" font-family="Arial, sans-serif" font-size="18px" font-weight="bold"
                        fill="white" text-anchor="middle">
                        文
                      </text>
                    </g>

                    <!-- Bottom-right circle - Green with Music Note -->
                    <g transform="translate(90, 80)">
                      <circle cx="-8" cy="-4" r="13" fill="#22c55e" stroke="#1e293b" stroke-width="1.8"
                        class="dark:stroke-gray-50" />
                      <!-- Music note centered in circle -->
                      <g transform="translate(-10, -4 )">
                        <path d="M-3,-4 L-3,4 M-3,-4 L3,-4 L3,4" stroke="white" stroke-width="2.5" fill="none"
                          stroke-linecap="round" />
                        <circle cx="4.5" cy="3" r="2" fill="white" />
                      </g>
                    </g>

                    <!-- Horizontal connections between circles -->
                    <line x1="55" y1="42" x2="70" y2="42" stroke="#1e293b" stroke-width="4"
                      class="dark:stroke-gray-50" />
                    <line x1="55" y1="76" x2="70" y2="76" stroke="#1e293b" stroke-width="4"
                      class="dark:stroke-gray-50" />
                    <line x1="43" y1="54" x2="43" y2="64" stroke="#1e293b" stroke-width="4"
                      class="dark:stroke-gray-50" />
                    <line x1="81" y1="54" x2="81" y2="64" stroke="#1e293b" stroke-width="4"
                      class="dark:stroke-gray-50" />
                  </svg>
                </div>

                <!-- Logo Text (hidden when collapsed) -->
                <div v-if="!isCollapsed" class="flex flex-col flex-1 min-w-0">
                  <span
                    class="text-[16px] sm:text-[20px] lg:text-[24px] pt-1 text-blue-900 dark:text-white akbalthom-khmer"
                    style="line-height: 0.8">
                    ដំណាក់សិក្សា
                  </span>
                  <span
                    class="text-[5px] sm:text-[6px] font-normal text-blue-950 dark:text-blue-400 leading-tight pl-0.5 sm:pl-1 uppercase tracking-wider mt-0.5">
                    LEARNING FOR GROWING
                  </span>
                </div>
              </div>
            </div>
          </div>

          <!-- Navigation Menu -->
          <nav class="hidden md:flex items-center gap-1 flex-shrink-0">
            <router-link to="/words"
              class="px-3 sm:px-4 py-2 rounded-lg text-sm sm:text-base font-medium transition-all duration-200 flex items-center gap-1 sm:gap-2"
              :class="[
                $route.name === 'WordList' || $route.name === 'WordDetail'
                  ? isDark
                    ? 'bg-blue-600 text-white'
                    : 'bg-blue-500 text-white'
                  : isDark
                    ? 'text-gray-300 hover:bg-gray-700 hover:text-white'
                    : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
              ]">
              <svg class="w-3 h-3 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
              <span class="hidden lg:inline">WordList</span>
            </router-link>
            <router-link to="/pinyin"
              class="px-3 sm:px-4 py-2 rounded-lg text-sm sm:text-base font-medium transition-all duration-200 flex items-center gap-1 sm:gap-2"
              :class="[
                $route.name === 'Pinyin'
                  ? isDark
                    ? 'bg-blue-600 text-white'
                    : 'bg-blue-500 text-white'
                  : isDark
                    ? 'text-gray-300 hover:bg-gray-700 hover:text-white'
                    : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
              ]">
              <svg class="w-3 h-3 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
              </svg>
              <span class="hidden lg:inline">Pinyin</span>
            </router-link>
            <router-link to="/stroke-types"
              class="px-3 sm:px-4 py-2 rounded-lg text-sm sm:text-base font-medium transition-all duration-200 flex items-center gap-1 sm:gap-2"
              :class="[
                $route.name === 'StrokeTypes'
                  ? isDark
                    ? 'bg-blue-600 text-white'
                    : 'bg-blue-500 text-white'
                  : isDark
                    ? 'text-gray-300 hover:bg-gray-700 hover:text-white'
                    : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
              ]">
              <svg class="w-3 h-3 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
              </svg>
              <span class="hidden lg:inline">Stroke Types</span>
            </router-link>
          </nav>

          <!-- Navigation Actions -->
          <nav class="flex items-center gap-3 sm:gap-4 flex-shrink-0">
            <!-- Search Button -->
            <button @click="handleSearchClick"
              class="flex items-center gap-2 px-3  sm:px-4  rounded-md transition-all duration-200 touch-target tap-highlight shadow-md hover:shadow-lg"
              :class="[
                isDark
                  ? 'bg-gray-800 border border-gray-700 hover:bg-gray-700'
                  : 'bg-white border border-gray-200 hover:bg-gray-50'
              ]" title="Search (Ctrl+K)">
              <svg class="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" :class="isDark ? 'text-gray-400' : 'text-gray-600'"
                fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <span class="text-xs sm:text-sm font-medium hidden sm:inline"
                :class="isDark ? 'text-gray-300' : 'text-gray-700'">Ctrl+S</span>
            </button>

            <!-- Theme Toggle Switch -->
            <button @click="toggleTheme"
              class="relative inline-flex items-center w-12  sm:w-14  rounded-md transition-all duration-300 ease-in-out touch-target tap-highlight focus:outline-none"
              :class="[
                isDark ? 'bg-gray-700 shadow-inner' : 'bg-gray-300'
              ]" :title="isDark ? 'Switch to light mode' : 'Switch to dark mode'" aria-label="Toggle dark mode"
              role="switch" :aria-checked="isDark">
              <!-- Sliding Thumb with Icon -->
              <span
                class="absolute inline-flex items-center justify-center h-5 w-5 sm:h-6 sm:w-6 rounded-full bg-white shadow-lg transition-transform duration-300 ease-in-out"
                :class="isDark ? 'translate-x-6 sm:translate-x-7' : 'translate-x-0.5'">
                <!-- Sun Icon (light mode - thumb on left) -->
                <svg v-if="!isDark" xmlns="http://www.w3.org/2000/svg" class="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-700"
                  fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
                  <circle cx="12" cy="12" r="3" fill="currentColor" />
                  <line x1="12" y1="2" x2="12" y2="4" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
                  <line x1="12" y1="20" x2="12" y2="22" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
                  <line x1="4.93" y1="4.93" x2="6.34" y2="6.34" stroke="currentColor" stroke-width="2"
                    stroke-linecap="round" />
                  <line x1="17.66" y1="17.66" x2="19.07" y2="19.07" stroke="currentColor" stroke-width="2"
                    stroke-linecap="round" />
                  <line x1="2" y1="12" x2="4" y2="12" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
                  <line x1="20" y1="12" x2="22" y2="12" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
                  <line x1="4.93" y1="19.07" x2="6.34" y2="17.66" stroke="currentColor" stroke-width="2"
                    stroke-linecap="round" />
                  <line x1="17.66" y1="6.34" x2="19.07" y2="4.93" stroke="currentColor" stroke-width="2"
                    stroke-linecap="round" />
                </svg>
                <!-- Moon Icon (dark mode - thumb on right) -->
                <svg v-else xmlns="http://www.w3.org/2000/svg" class="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-700"
                  fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
                  <path stroke-linecap="round" stroke-linejoin="round"
                    d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
                </svg>
              </span>
            </button>

            <!-- Profile Dropdown -->
            <div class="relative">
              <button @click="toggleProfileDropdown" :class="[
                'flex items-center gap-1 sm:gap-2 rounded-lg transition-all duration-200 touch-target tap-highlight',
                isDark
                  ? 'text-gray-400 hover:text-gray-300 hover:bg-gray-700 active:bg-gray-600'
                  : 'text-gray-600 hover:text-gray-700 hover:bg-gray-200 active:bg-gray-300',
                showProfileDropdown
                  ? isDark
                    ? 'bg-gray-700 text-gray-300'
                    : 'bg-gray-100 text-gray-700'
                  : ''
              ]" title="Profile">
                <div :class="[
                  'p-2 sm:p-3 rounded-full',
                  isDark ? 'bg-gray-700' : 'bg-gray-200'
                ]">
                  <svg class="w-4 h-4 sm:w-5 sm:h-5" :class="isDark ? 'text-gray-400' : 'text-gray-600'" fill="none"
                    stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>

              </button>

              <!-- Dropdown Menu -->
              <transition enter-active-class="transition ease-out duration-200"
                enter-from-class="opacity-0 scale-95 translate-y-1" enter-to-class="opacity-100 scale-100 translate-y-0"
                leave-active-class="transition ease-in duration-150"
                leave-from-class="opacity-100 scale-100 translate-y-0"
                leave-to-class="opacity-0 scale-95 translate-y-1">
                <div v-if="showProfileDropdown" @click.stop :class="[
                  'absolute right-0 mt-2 w-52 rounded-sm shadow-2xl  z-50 overflow-hidden',
                  isDark
                    ? 'bg-gray-800 border border-gray-700/50 backdrop-blur-sm'
                    : 'bg-white border border-gray-200/50 backdrop-blur-sm shadow-blue-100/50'
                ]">
                  <!-- User Info -->
                  <div :class="[
                    'px-4 py-3 border-b',
                    isDark
                      ? 'border-gray-700 bg-gray-800/50'
                      : 'border-gray-200 bg-gray-50'
                  ]">
                    <p :class="[
                      'text-xs font-semibold uppercase tracking-wider mb-2',
                      isDark ? 'text-gray-400' : 'text-gray-500'
                    ]">
                      Profile
                    </p>
                    <div class="space-y-2">
                      <!-- Username -->
                      <div class="flex items-center gap-2">
                        <svg class="w-4 h-4 flex-shrink-0" :class="isDark ? 'text-gray-400' : 'text-gray-500'"
                          fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                            d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                        <div class="flex-1 min-w-0">
                          <p :class="[
                            'text-xs font-medium',
                            isDark ? 'text-gray-400' : 'text-gray-500'
                          ]">
                            Username
                          </p>
                          <p :class="[
                            'text-sm font-semibold truncate',
                            isDark ? 'text-white' : 'text-gray-900'
                          ]">
                            {{ userUsername || 'Not available' }}
                          </p>
                        </div>
                      </div>

                      <!-- Phone -->
                      <div class="flex items-center gap-2">
                        <svg class="w-4 h-4 flex-shrink-0" :class="isDark ? 'text-gray-400' : 'text-gray-500'"
                          fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                            d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                        </svg>
                        <div class="flex-1 min-w-0">
                          <p :class="[
                            'text-xs font-medium',
                            isDark ? 'text-gray-400' : 'text-gray-500'
                          ]">
                            Phone
                          </p>
                          <p :class="[
                            'text-sm font-semibold truncate',
                            isDark ? 'text-white' : 'text-gray-900'
                          ]">
                            {{ userPhone || 'Not available' }}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <!-- Logout Button -->
                  <button @click="showLogoutDialog = true" :class="[
                    'w-full text-left px-4 py-2.5 text-sm transition-all duration-200 flex items-center gap-2 group',
                    isDark
                      ? 'text-gray-400 hover:bg-gray-700 hover:text-gray-300'
                      : 'text-gray-600 hover:bg-gray-100 hover:text-gray-700'
                  ]">
                    <div :class="[
                      'p-1 rounded-md transition-colors',
                      isDark
                        ? 'group-hover:bg-gray-700'
                        : 'group-hover:bg-gray-200'
                    ]">
                      <svg class="w-4 h-4 text-red-500 dark:text-red-400" fill="none" stroke="currentColor"
                        viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                          d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                      </svg>
                    </div>
                    <span class="font-medium text-red-500 dark:text-red-400">Log out</span>
                  </button>
                </div>
              </transition>
            </div>
          </nav>
        </div>
      </div>
    </header>

    <!-- Network Status Banner (below navbar) -->
    <NetworkStatus />

    <!-- Mobile Drawer Menu -->
    <!-- Overlay/Backdrop -->
    <transition enter-active-class="transition-opacity duration-300 ease-out" enter-from-class="opacity-0"
      enter-to-class="opacity-100" leave-active-class="transition-opacity duration-300 ease-in"
      leave-from-class="opacity-100" leave-to-class="opacity-0">
      <div v-if="showMobileMenu" @click="closeMobileMenu" class="fixed inset-0 z-40 bg-black bg-opacity-50 md:hidden">
      </div>
    </transition>

    <!-- Drawer -->
    <transition enter-active-class="transition-transform duration-300 ease-out" enter-from-class="translate-y-full"
      enter-to-class="translate-y-0" leave-active-class="transition-transform duration-300 ease-in"
      leave-from-class="translate-y-0" leave-to-class="translate-y-full">
      <aside v-if="showMobileMenu"
        class="fixed bottom-0 pb-10 left-0 right-0 max-h-[100vh] w-full z-50 md:hidden overflow-y-auto rounded-t-md"
        :class="[
          isDark
            ? 'bg-gray-900 border-t border-gray-700'
            : 'bg-white border-t border-gray-200'
        ]">
        <!-- Drawer Header -->
        <div class="flex items-center justify-between p-4 border-b sticky top-0 bg-inherit"
          :class="isDark ? 'border-gray-700' : 'border-gray-200'">
          <h2 class="text-lg font-semibold" :class="isDark ? 'text-white' : 'text-gray-900'">Menu</h2>
          <button @click="closeMobileMenu" class="p-2 rounded-lg transition-colors" :class="[
            isDark
              ? 'text-gray-400 hover:bg-gray-700 hover:text-white'
              : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
          ]" aria-label="Close menu">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <!-- Drawer Navigation Menu -->
        <nav class="flex flex-col p-4 space-y-2">
          <router-link to="/words" @click="closeMobileMenu"
            class="flex items-center gap-3 px-4 py-3 rounded-lg text-base font-medium transition-all duration-200"
            :class="[
              $route.name === 'WordList' || $route.name === 'WordDetail'
                ? isDark
                  ? 'bg-blue-600 text-white'
                  : 'bg-blue-500 text-white'
                : isDark
                  ? 'text-gray-300 hover:bg-gray-700 hover:text-white'
                  : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
            ]">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            <span>WordList</span>
          </router-link>

          <router-link to="/pinyin" @click="closeMobileMenu"
            class="flex items-center gap-3 px-4 py-3 rounded-lg text-base font-medium transition-all duration-200"
            :class="[
              $route.name === 'Pinyin'
                ? isDark
                  ? 'bg-blue-600 text-white'
                  : 'bg-blue-500 text-white'
                : isDark
                  ? 'text-gray-300 hover:bg-gray-700 hover:text-white'
                  : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
            ]">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
            </svg>
            <span>Pinyin</span>
          </router-link>

          <router-link to="/stroke-types" @click="closeMobileMenu"
            class="flex items-center gap-3 px-4 py-3 rounded-lg text-base font-medium transition-all duration-200"
            :class="[
              $route.name === 'StrokeTypes'
                ? isDark
                  ? 'bg-blue-600 text-white'
                  : 'bg-blue-500 text-white'
                : isDark
                  ? 'text-gray-300 hover:bg-gray-700 hover:text-white'
                  : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
            ]">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
            </svg>
            <span>Stroke Types</span>
          </router-link>
        </nav>
      </aside>
    </transition>

    <!-- Main Content Area -->
    <main class="container mx-auto px-4 text-slate-900 dark:text-slate-100 transition-colors duration-200">
      <slot />
    </main>

    <!-- Search Dialog Modal -->
    <div v-if="showSearchDialog" @click.self="closeSearchDialog" :class="[
      'fixed inset-0 z-50 flex items-start justify-center pt-20 px-4',
      isDark ? 'bg-black bg-opacity-70' : 'bg-black bg-opacity-50'
    ]">
      <div @click.stop :class="[
        'w-full max-w-2xl rounded-sm shadow-xl transform transition-all',
        isDark ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'
      ]">
        <!-- Search Input -->
        <div class="p-4 border-b" :class="isDark ? 'border-gray-700' : 'border-gray-200'">
          <div class="flex items-center gap-3">
            <svg class="w-5 h-5 flex-shrink-0" :class="isDark ? 'text-gray-400' : 'text-gray-500'" fill="none"
              stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input ref="searchInput" v-model="searchQuery" @input="sanitizeSearchInput"
              @keydown.enter="selectFirstResult" @keydown.escape="closeSearchDialog"
              @keydown.down.prevent="navigateResults(1)" @keydown.up.prevent="navigateResults(-1)"
              @paste.prevent="handleSearchPaste" @keypress="validateSearchKey" type="text" maxlength="100"
              :placeholder="'Search Chinese characters, pinyin, or meanings...'" :class="[
                'flex-1 outline-none text-lg',
                isDark
                  ? 'bg-gray-800 text-white placeholder-gray-500'
                  : 'bg-white text-gray-900 placeholder-gray-400'
              ]" />
            <button @click="closeSearchDialog" :class="[
              'p-1 rounded-md transition-colors',
              isDark
                ? 'text-gray-400 hover:text-white hover:bg-gray-700'
                : 'text-gray-500 hover:text-gray-900 hover:bg-gray-100'
            ]">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        <!-- Search Results -->
        <div class="max-h-96 overflow-y-auto">
          <!-- Loading State -->
          <div v-if="searchLoading" class="p-8 text-center">
            <div :class="['text-sm', isDark ? 'text-gray-400' : 'text-gray-500']">Searching...</div>
          </div>

          <!-- Error State -->
          <div v-else-if="searchError" class="p-6">
            <div :class="[
              'rounded-lg border p-4 flex items-start gap-3',
              isDark
                ? 'bg-red-900/20 border-red-800/50'
                : 'bg-red-50 border-red-200'
            ]">
              <!-- Error Icon -->
              <div :class="[
                'flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center mt-0.5',
                isDark ? 'bg-red-900/40' : 'bg-red-100'
              ]">
                <svg class="w-3.5 h-3.5" :class="isDark ? 'text-red-400' : 'text-red-600'" fill="none"
                  stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <!-- Error Message -->
              <div class="flex-1">
                <p :class="[
                  'text-sm font-medium',
                  isDark ? 'text-red-300' : 'text-red-800'
                ]">
                  {{ searchError }}
                </p>
              </div>
            </div>
          </div>

          <!-- No Results -->
          <div v-else-if="!searchLoading && searchQuery && searchResults.length === 0" class="p-8">
            <div class="flex flex-col items-center justify-center text-center">
              <!-- No Results Icon -->
              <div :class="[
                'w-16 h-16 rounded-full flex items-center justify-center mb-4',
                isDark ? 'bg-gray-700/50' : 'bg-gray-100'
              ]">
                <svg class="w-8 h-8" :class="isDark ? 'text-gray-500' : 'text-gray-400'" fill="none"
                  stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <!-- No Results Message -->
              <p :class="[
                'text-base font-medium mb-1',
                isDark ? 'text-gray-300' : 'text-gray-700'
              ]">
                No results found
              </p>
              <p :class="[
                'text-sm',
                isDark ? 'text-gray-500' : 'text-gray-500'
              ]">
                Try searching for "{{ searchQuery }}"
              </p>
            </div>
          </div>

          <!-- Results List -->
          <div v-else-if="searchResults.length > 0" class="divide-y px-12"
            :class="isDark ? 'divide-gray-700' : 'divide-gray-200'">
            <button v-for="(word, index) in searchResults" :key="word.id" :data-result-index="index"
              @click="goToWordDetail(word.id)" @mouseenter="selectedIndex = index" :class="[
                'w-full text-left py-4 px-1 hover:bg-opacity-50 transition-colors',
                isDark
                  ? 'hover:bg-gray-800/50'
                  : 'hover:bg-gray-50',
                selectedIndex === index
                  ? isDark
                    ? 'bg-gray-800/50'
                    : 'bg-gray-50'
                  : ''
              ]">
              <div class="flex items-start gap-6 md:gap-24">
                <!-- Left: Character-by-character with word-by-word alignment -->
                <div class="flex-shrink-0 min-w-[140px]">
                  <div class="flex items-center gap-4">
                    <div v-for="(char, charIndex) in word.hanzi" :key="charIndex" class="flex flex-col items-center">
                      <!-- Top: Pinyin -->
                      <div class="text-xs font-normal" :class="isDark ? 'text-blue-400' : 'text-blue-600'">
                        {{ getPinyinForChar(word.pinyin, charIndex) }}
                      </div>
                      <!-- Middle: Chinese Character (bigger) -->
                      <div class="chinese-char text-2xl font-semibold"
                        :class="getToneColorClassForChar(word.pinyin, charIndex)">
                        {{ char }}
                      </div>
                      <!-- Bottom: Khmer Pinyin -->
                      <div class="flex flex-col items-center gap-1 mt-1">
                        <div v-if="word.khmer_pinyin" class="khmer-text text-xs"
                          :class="isDark ? 'text-gray-500' : 'text-gray-500'">
                          {{ getKhmerPinyinForChar(word.khmer_pinyin, charIndex) }}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <!-- Right: Full Meanings -->
                <div class="flex-1 min-w-0 pl-2">
                  <div class="space-y-2">
                    <!-- English Meaning (Full) -->
                    <div class="text-sm leading-relaxed" :class="isDark ? 'text-gray-300' : 'text-gray-900'">
                      {{ word.meaning_english }}
                    </div>
                    <!-- Khmer Meaning (Full) -->
                    <div v-if="word.meaning_khmer" class="khmer-text text-xs italic"
                      :class="isDark ? 'text-gray-400' : 'text-gray-600'">
                      {{ word.meaning_khmer }}
                    </div>
                  </div>
                </div>
              </div>
            </button>
          </div>

          <!-- Empty State (no search yet) -->
          <div v-else class="p-8 text-center">
            <div :class="['text-sm', isDark ? 'text-gray-400' : 'text-gray-500']">
              Start typing to search for Chinese characters...
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Logout Confirmation Dialog -->
    <transition enter-active-class="transition-opacity duration-200 ease-out" enter-from-class="opacity-0"
      enter-to-class="opacity-100" leave-active-class="transition-opacity duration-200 ease-in"
      leave-from-class="opacity-100" leave-to-class="opacity-0">
      <div v-if="showLogoutDialog" @click.self="showLogoutDialog = false" :class="[
        'fixed inset-0 z-50 flex items-center justify-center p-4',
        isDark ? 'bg-black bg-opacity-70' : 'bg-black bg-opacity-50'
      ]">
        <div @click.stop :class="[
          'w-full max-w-md rounded-lg shadow-xl transform transition-all',
          isDark ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'
        ]">
          <!-- Dialog Header -->
          <div class="p-4 " :class="isDark ? 'border-gray-700' : 'border-gray-200'">
            <div class="flex items-center gap-3">
              <div
                class="flex-shrink-0 w-10 h-10 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
                <svg class="w-6 h-6 text-red-600 dark:text-red-400" fill="none" stroke="currentColor"
                  viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <div>
                <h3 class="text-lg font-semibold" :class="isDark ? 'text-white' : 'text-gray-900'">
                  Confirm Logout
                </h3>
                <p class="text-sm" :class="isDark ? 'text-gray-400' : 'text-gray-500'">
                  Are you sure you want to log out?
                </p>
              </div>
            </div>
          </div>

          <!-- Dialog Body -->
          <div class="p-1">
            <p class="text-[13px] text-center" :class="isDark ? 'text-gray-300' : 'text-gray-600'">
              You will need to log in again to access your account.
            </p>
          </div>

          <!-- Dialog Footer -->
          <div class="pb-6 pr-6 pt-3 flex items-center justify-end gap-3"
            :class="isDark ? 'border-gray-700' : 'border-gray-200'">
            <button @click="showLogoutDialog = false" :class="[
              'px-4 py-1 rounded-lg text-sm font-medium transition-colors',
              isDark
                ? 'text-gray-300 hover:bg-gray-700 hover:text-white'
                : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
            ]">
              Cancel
            </button>
            <button @click="confirmLogout" :class="[
              'px-4 py-2 rounded-md text-sm font-medium transition-colors',
              'bg-red-600 hover:bg-red-700 dark:bg-red-600 dark:hover:bg-red-700 text-white'
            ]">
              Log Out
            </button>
          </div>
        </div>
      </div>
    </transition>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted, nextTick, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuth } from '../composables/useAuth.js'
import { useTheme } from '../composables/useTheme.js'
import { api } from '../api/client.js'
import NetworkStatus from './NetworkStatus.vue'

const router = useRouter()
const route = useRoute()
const { logout, user } = useAuth()
const { isDark, toggleTheme } = useTheme()
const showProfileDropdown = ref(false)
const showMobileMenu = ref(false)
const showSearchDialog = ref(false)
const showLogoutDialog = ref(false)
const searchQuery = ref('')
const searchResults = ref([])
const searchLoading = ref(false)
const searchError = ref(null)
const selectedIndex = ref(-1)
const searchInput = ref(null)
const isScrolled = ref(false)
const isCollapsed = ref(false)
let searchTimeout = null
let lastScrollTop = 0

// Security patterns to block in search input
const SEARCH_SECURITY_PATTERNS = [
  // XSS patterns
  /<script/i,
  /<\/script/i,
  /javascript:/i,
  /on\w+\s*=/i, // onclick, onerror, onload, etc.
  /data:text\/html/i,
  /vbscript:/i,
  /onload=/i,
  /onerror=/i,
  // SQL injection patterns
  /(\b(SELECT|INSERT|UPDATE|DELETE|DROP|CREATE|ALTER|EXEC|EXECUTE|UNION|SCRIPT)\b)/i,
  /('|(\\')|(;)|(--)|(\/\*)|(\*\/)|(\+)|(\%27)|(\%22)|(\%3B)|(\%2D)|(\%2F))/i,
  // Command injection
  /[;&|`$(){}[\]]/,
  /(\||\||&|&&|;|`|\$\(|\))/,
  // Path traversal
  /\.\./,
  /\.\.\//,
  /\.\.\\/,
  // Null bytes and control characters
  /\x00/,
  /[\x00-\x08\x0B-\x0C\x0E-\x1F\x7F-\x9F]/
]

// Sanitize search input - allow letters, numbers, spaces, Chinese characters, and common search characters
const sanitizeSearchInput = (event) => {
  let input = event.target.value

  // Allow: letters (a-z, A-Z), numbers (0-9), spaces, Chinese characters, pinyin with tone marks, and common punctuation
  // Allowed: . , - _ ' ? ! ( ) [ ] { } : ; = + & | ~ ` ^
  const allowedPattern = /[a-zA-Z0-9\s\u4e00-\u9fff\u00C0-\u017F\u0100-\u024F\u1E00-\u1EFF\u3040-\u309F\u30A0-\u30FF\u3100-\u312F\u3400-\u4DBF\u4E00-\u9FFF\uF900-\uFAFF.,\-_'?!()[\]{}:;=+&|~`^]/g
  let sanitized = input.match(allowedPattern)?.join('') || ''

  // Remove dangerous patterns
  for (const pattern of SEARCH_SECURITY_PATTERNS) {
    sanitized = sanitized.replace(pattern, '')
  }

  // Limit to 100 characters
  sanitized = sanitized.slice(0, 100)

  // Trim excessive whitespace (max 2 consecutive spaces)
  sanitized = sanitized.replace(/\s{3,}/g, '  ')

  searchQuery.value = sanitized

  // Trigger search after sanitization
  handleSearchInput()
}

// Handle search paste event with security
const handleSearchPaste = (event) => {
  event.preventDefault()
  const pastedText = (event.clipboardData || window.clipboardData).getData('text')

  // Allow: letters, numbers, spaces, Chinese characters, pinyin, and common punctuation
  const allowedPattern = /[a-zA-Z0-9\s\u4e00-\u9fff\u00C0-\u017F\u0100-\u024F\u1E00-\u1EFF\u3040-\u309F\u30A0-\u30FF\u3100-\u312F\u3400-\u4DBF\u4E00-\u9FFF\uF900-\uFAFF.,\-_'?!()[\]{}:;=+&|~`^]/g
  let sanitized = pastedText.match(allowedPattern)?.join('') || ''

  // Remove dangerous patterns
  for (const pattern of SEARCH_SECURITY_PATTERNS) {
    sanitized = sanitized.replace(pattern, '')
  }

  // Limit to 100 characters
  sanitized = sanitized.slice(0, 100)

  // Trim excessive whitespace
  sanitized = sanitized.replace(/\s{3,}/g, '  ')

  searchQuery.value = sanitized
  handleSearchInput()
}

// Validate search key press - allow safe characters
const validateSearchKey = (event) => {
  const char = String.fromCharCode(event.which)

  // Allow: letters, numbers, spaces, and safe punctuation
  const allowedPattern = /[a-zA-Z0-9\s\u4e00-\u9fff\u00C0-\u017F\u0100-\u024F\u1E00-\u1EFF\u3040-\u309F\u30A0-\u30FF\u3100-\u312F\u3400-\u4DBF\u4E00-\u9FFF\uF900-\uFAFF.,\-_'?!()[\]{}:;=+&|~`^]/

  if (!allowedPattern.test(char)) {
    event.preventDefault()
    return false
  }

  // Prevent exceeding 100 characters
  if (searchQuery.value.length >= 100) {
    event.preventDefault()
    return false
  }

  return true
}

const userPhone = computed(() => {
  return user.value?.phone || null
})

const userUsername = computed(() => {
  return user.value?.username || null
})

// Theme management - using composable
// toggleTheme is already available from useTheme()

// Profile dropdown management
const toggleProfileDropdown = () => {
  showProfileDropdown.value = !showProfileDropdown.value
}

// Mobile menu management
const toggleMobileMenu = () => {
  showMobileMenu.value = !showMobileMenu.value
}

const closeMobileMenu = () => {
  showMobileMenu.value = false
}

// Close dropdown when clicking outside
const handleClickOutside = (event) => {
  if (!event.target.closest('.relative')) {
    showProfileDropdown.value = false
  }
  // Close mobile menu when clicking outside drawer
  if (!event.target.closest('aside') && !event.target.closest('button[aria-label="Toggle menu"]')) {
    showMobileMenu.value = false
  }
}

// Search handler
const handleSearchClick = () => {
  showSearchDialog.value = true
  searchQuery.value = ''
  searchResults.value = []
  searchError.value = null
  selectedIndex.value = -1

  // Focus input after dialog opens - use setTimeout to ensure DOM is ready
  nextTick(() => {
    setTimeout(() => {
      if (searchInput.value && document.activeElement !== searchInput.value) {
        searchInput.value.focus()
      }
    }, 100)
  })
}

const closeSearchDialog = () => {
  showSearchDialog.value = false
  searchQuery.value = ''
  searchResults.value = []
  searchError.value = null
  selectedIndex.value = -1
  if (searchTimeout) {
    clearTimeout(searchTimeout)
  }
}

const handleSearchInput = () => {
  if (searchTimeout) {
    clearTimeout(searchTimeout)
  }

  // Final security sanitization before search
  let sanitizedQuery = searchQuery.value

  // Remove dangerous patterns one more time
  for (const pattern of SEARCH_SECURITY_PATTERNS) {
    sanitizedQuery = sanitizedQuery.replace(pattern, '')
  }

  // Remove control characters
  sanitizedQuery = sanitizedQuery.replace(/[\x00-\x08\x0B-\x0C\x0E-\x1F\x7F-\x9F]/g, '')

  // Limit length
  sanitizedQuery = sanitizedQuery.slice(0, 100).trim()

  // Update search query if it was modified
  if (sanitizedQuery !== searchQuery.value) {
    searchQuery.value = sanitizedQuery
  }

  if (!sanitizedQuery) {
    searchResults.value = []
    searchError.value = null
    return
  }

  searchLoading.value = true
  searchError.value = null
  selectedIndex.value = -1

  // Debounce search
  searchTimeout = setTimeout(async () => {
    try {
      // Final sanitization before sending to API
      const finalQuery = sanitizedQuery.trim()

      // Additional validation - ensure no dangerous content
      let isSafe = true
      for (const pattern of SEARCH_SECURITY_PATTERNS) {
        if (pattern.test(finalQuery)) {
          isSafe = false
          break
        }
      }

      if (!isSafe) {
        searchError.value = 'Search query contains invalid characters'
        searchResults.value = []
        searchLoading.value = false
        return
      }

      const data = await api.getWords({
        q: finalQuery,
        page: 1
      })
      searchResults.value = data.results || []
      if (data.results && data.results.length > 0) {
        selectedIndex.value = 0
      }
    } catch (err) {
      // Use friendly error message from API client
      searchError.value = err.friendlyMessage || err.response?.data?.detail || 'Failed to search words. Please check your connection and try again.'
      searchResults.value = []
    } finally {
      searchLoading.value = false
    }
  }, 300)
}

const goToWordDetail = (wordId) => {
  closeSearchDialog()
  router.push(`/words/${wordId}`)
}

const navigateResults = (direction) => {
  if (searchResults.value.length === 0) return

  selectedIndex.value += direction

  if (selectedIndex.value < 0) {
    selectedIndex.value = searchResults.value.length - 1
  } else if (selectedIndex.value >= searchResults.value.length) {
    selectedIndex.value = 0
  }

  // Scroll selected item into view
  nextTick(() => {
    const selectedElement = document.querySelector(`[data-result-index="${selectedIndex.value}"]`)
    if (selectedElement) {
      selectedElement.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
    }
  })
}

const selectFirstResult = () => {
  if (searchResults.value.length > 0 && selectedIndex.value >= 0) {
    goToWordDetail(searchResults.value[selectedIndex.value].id)
  }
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

const handleLogout = () => {
  showLogoutDialog.value = true
  showProfileDropdown.value = false
}

const confirmLogout = () => {
  showLogoutDialog.value = false
  logout()
  router.push('/login')
}

// Scroll handler for navbar height
const handleScroll = () => {
  const scrollTop = window.pageYOffset || document.documentElement.scrollTop

  // Show smaller navbar when scrolled down more than 50px
  if (scrollTop > 50) {
    isScrolled.value = true
  } else {
    isScrolled.value = false
  }

  lastScrollTop = scrollTop
}

// Keyboard shortcut handler
const handleKeyboardShortcut = (event) => {
  // Ctrl+K or Cmd+K to open search
  if ((event.ctrlKey || event.metaKey) && event.key === 'k') {
    event.preventDefault()
    if (!showSearchDialog.value) {
      handleSearchClick()
    }
  }
  // Escape to close search dialog, mobile menu, or logout dialog
  if (event.key === 'Escape') {
    if (showSearchDialog.value) {
      closeSearchDialog()
    }
    if (showMobileMenu.value) {
      closeMobileMenu()
    }
    if (showLogoutDialog.value) {
      showLogoutDialog.value = false
    }
  }
}

// Lock body scroll when mobile menu is open
watch(showMobileMenu, (isOpen) => {
  if (isOpen) {
    document.body.style.overflow = 'hidden'
  } else {
    document.body.style.overflow = ''
  }
})

// Close mobile menu when route changes
watch(() => route.path, () => {
  if (showMobileMenu.value) {
    closeMobileMenu()
  }
})

// Initialize on mount
onMounted(() => {

  // Add click outside listener
  document.addEventListener('click', handleClickOutside)

  // Add keyboard shortcut listener
  document.addEventListener('keydown', handleKeyboardShortcut)

  // Add scroll listener for navbar height
  window.addEventListener('scroll', handleScroll, { passive: true })

  // Check initial scroll position
  handleScroll()
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
  document.removeEventListener('keydown', handleKeyboardShortcut)
  window.removeEventListener('scroll', handleScroll)
  // Restore body scroll
  document.body.style.overflow = ''
  if (searchTimeout) {
    clearTimeout(searchTimeout)
  }
})
</script>
