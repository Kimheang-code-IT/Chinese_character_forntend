<template>
  <div :class="['admin-font transition-all duration-300 -mt-[74px] -mx-1 sm:-mx-2', isSidebarCollapsed ? 'max-w-full' : 'max-w-7xl']">
    <!-- Summary Cards -->
    <div class="grid grid-cols-4 gap-1 sm:gap-1.5 md:gap-2 mb-1.5 sm:mb-2">
      <!-- Total Registrations Card -->
      <div class="bg-white dark:bg-gray-800 rounded-sm shadow p-1.5 sm:p-2 md:p-3 transition-colors duration-300 h-full min-h-[60px] sm:min-h-[70px] md:min-h-[80px] lg:min-h-[90px] flex flex-col">
        <div class="flex items-center justify-between flex-1">
          <div class="min-w-0 flex-1">
            <p class="text-xs sm:text-sm md:text-base lg:text-lg font-bold text-gray-800 dark:text-white truncate">{{ totalRegistrations.toLocaleString() }}</p>
            <p class="text-[9px] sm:text-[10px] md:text-xs text-gray-600 dark:text-gray-300 mt-0.5 sm:mt-1 truncate">{{ t('totalRegistrations') }}</p>
          </div>
          <div class="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 lg:w-8 lg:h-8 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center flex-shrink-0 ml-1">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-2.5 w-2.5 sm:h-3 sm:w-3 md:h-3.5 md:w-3.5 lg:h-4 lg:w-4 text-blue-600 dark:text-blue-400" fill="none"
              viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
            </svg>
          </div>
        </div>
      </div>

      <!-- Total Logins Card -->
      <div class="bg-white dark:bg-gray-800 rounded-sm shadow p-1.5 sm:p-2 md:p-3 transition-colors duration-300 h-full min-h-[60px] sm:min-h-[70px] md:min-h-[80px] lg:min-h-[90px] flex flex-col">
        <div class="flex items-center justify-between flex-1">
          <div class="min-w-0 flex-1">
            <p class="text-xs sm:text-sm md:text-base lg:text-lg font-bold text-gray-800 dark:text-white truncate">{{ totalLogins.toLocaleString() }}</p>
            <p class="text-[9px] sm:text-[10px] md:text-xs text-gray-600 dark:text-gray-300 mt-0.5 sm:mt-1 truncate">{{ t('totalLogins') || 'Total Logins' }}</p>
          </div>
          <div class="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 lg:w-8 lg:h-8 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center flex-shrink-0 ml-1">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-2.5 w-2.5 sm:h-3 sm:w-3 md:h-3.5 md:w-3.5 lg:h-4 lg:w-4 text-green-600 dark:text-green-400" fill="none"
              viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
            </svg>
          </div>
        </div>
      </div>

      <!-- Total Payments Card -->
      <div class="bg-white dark:bg-gray-800 rounded-sm shadow p-1.5 sm:p-2 md:p-3 transition-colors duration-300 h-full min-h-[60px] sm:min-h-[70px] md:min-h-[80px] lg:min-h-[90px] flex flex-col">
        <div class="flex items-center justify-between flex-1">
          <div class="min-w-0 flex-1">
            <p class="text-xs sm:text-sm md:text-base lg:text-lg font-bold text-gray-800 dark:text-white truncate">{{ totalPayments.toLocaleString() }}</p>
            <p class="text-[9px] sm:text-[10px] md:text-xs text-gray-600 dark:text-gray-300 mt-0.5 sm:mt-1 truncate">{{ t('totalPayments') }}</p>
          </div>
          <div class="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 lg:w-8 lg:h-8 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center flex-shrink-0 ml-1">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-2.5 w-2.5 sm:h-3 sm:w-3 md:h-3.5 md:w-3.5 lg:h-4 lg:w-4 text-purple-600 dark:text-purple-400" fill="none"
              viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </div>
        </div>
      </div>

      <!-- Total Users Card -->
      <div class="bg-white dark:bg-gray-800 rounded-sm shadow p-1.5 sm:p-2 md:p-3 transition-colors duration-300 h-full min-h-[60px] sm:min-h-[70px] md:min-h-[80px] lg:min-h-[90px] flex flex-col">
        <div class="flex items-center justify-between flex-1">
          <div class="min-w-0 flex-1">
            <p class="text-xs sm:text-sm md:text-base lg:text-lg font-bold text-gray-800 dark:text-white truncate">{{ totalUsers.toLocaleString() }}</p>
            <p class="text-[9px] sm:text-[10px] md:text-xs text-gray-600 dark:text-gray-300 mt-0.5 sm:mt-1 truncate">{{ t('totalUsers') }}</p>
          </div>
          <div class="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 lg:w-8 lg:h-8 bg-orange-100 dark:bg-orange-900/30 rounded-full flex items-center justify-center flex-shrink-0 ml-1">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-2.5 w-2.5 sm:h-3 sm:w-3 md:h-3.5 md:w-3.5 lg:h-4 lg:w-4 text-orange-600 dark:text-orange-400" fill="none"
              viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
          </div>
        </div>
      </div>
    </div>

    <!-- Charts Section -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-1.5 sm:gap-2 mb-1.5 sm:mb-2">
      <!-- Line Chart: User Registrations Per Day -->
      <div class="lg:col-span-2 bg-white dark:bg-gray-800 rounded-sm shadow p-2 sm:p-3 transition-colors duration-300">
        <h3 class="text-sm sm:text-base md:text-lg font-semibold text-gray-800 dark:text-white mb-1.5 sm:mb-2">{{ t('userRegistrationsPerDay')  }}</h3>
        <div class="h-[250px] sm:h-[300px] md:h-[350px] lg:h-[400px]">
          <Line :data="userRegistrationsChartData" :options="lineChartOptions" />
        </div>
      </div>

      <!-- Right Column: User Logins Per Day and Payment Methods -->
      <div class="lg:col-span-1 flex flex-col gap-1.5 sm:gap-2">
      <!-- Radar Chart: User Logins Per Day -->
        <div class="bg-white dark:bg-gray-800 rounded-sm shadow p-2 sm:p-3 transition-colors duration-300">
        <h3 class="text-sm sm:text-base md:text-lg font-semibold text-gray-800 dark:text-white mb-1.5 sm:mb-2">{{ t('userLoginsPerDay')}}</h3>
          <div class="h-[150px] sm:h-[170px] md:h-[190px]">
          <Radar :data="userLoginsChartData" :options="radarChartOptions" />
      </div>
    </div>

    <!-- Polar Area Chart: Payment Methods -->
    <div class="bg-white dark:bg-gray-800 rounded-sm shadow p-2 sm:p-3 transition-colors duration-300">
      <h3 class="text-sm sm:text-base md:text-lg font-semibold text-gray-800 dark:text-white mb-1.5 sm:mb-2">{{ t('paymentMethods') }}</h3>
          <div class="h-[150px] sm:h-[170px] md:h-[190px]">
        <PolarArea :data="paymentMethodsChartData" :options="polarAreaChartOptions" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { useI18n } from '../composables/useI18n'

// Use Pinia stores
import { useUIStore } from '../stores/ui'
import { useUsersStore } from '../stores/users'
import { useFinancialStore } from '../stores/financial'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  RadialLinearScale,
  Filler
} from 'chart.js'
import { Line, Radar, PolarArea } from 'vue-chartjs'

const uiStore = useUIStore()
const usersStore = useUsersStore()
const financialStore = useFinancialStore()

const isSidebarCollapsed = computed(() => uiStore.isSidebarCollapsed)
const isDarkMode = computed(() => uiStore.isDarkMode)
const { t } = useI18n()

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  RadialLinearScale,
  Filler
)

// Initialize stores on mount
onMounted(async () => {
  await usersStore.init()
  await financialStore.init()
})

// Computed values from stores with default values to prevent undefined errors
const totalUsers = computed(() => usersStore.users?.length ?? 0)
const totalRegistrations = computed(() => {
  const users = usersStore.users || []
  return users.filter(user => user.date_joined).length
})
const totalLogins = computed(() => {
  const users = usersStore.users || []
  return users.filter(user => user.last_login).length
})
const totalPayments = computed(() => {
  const records = financialStore.records || []
  return records.filter(record => record.type === 'income').length
})

// Get last 30 days for daily charts
const getLast30Days = () => {
  const days = []
  for (let i = 29; i >= 0; i--) {
    const date = new Date()
    date.setDate(date.getDate() - i)
    days.push(date.toISOString().split('T')[0]) // Format: YYYY-MM-DD
  }
  return days
}

const last30Days = getLast30Days()

// Process user registrations per day
const dailyRegistrations = computed(() => {
  const registrations = {}
  last30Days.forEach(day => {
    registrations[day] = 0
  })

  const users = usersStore.users || []
  users.forEach(user => {
    if (user.date_joined) {
      const joinDate = new Date(user.date_joined).toISOString().split('T')[0]
      if (registrations[joinDate] !== undefined) {
        registrations[joinDate]++
      }
    }
  })

  return registrations
})

// Process user logins per day
const dailyLogins = computed(() => {
  const logins = {}
  last30Days.forEach(day => {
    logins[day] = 0
  })

  const users = usersStore.users || []
  users.forEach(user => {
    if (user.last_login) {
      const loginDate = new Date(user.last_login).toISOString().split('T')[0]
      if (logins[loginDate] !== undefined) {
        logins[loginDate]++
      }
    }
  })

  return logins
})

// Format dates for display (show day/month)
const formatDateLabel = (dateString) => {
  const date = new Date(dateString)
  return `${date.getDate()}/${date.getMonth() + 1}`
}

// Line Chart Data: User Registrations Per Day
const userRegistrationsChartData = computed(() => ({
  labels: last30Days.map(formatDateLabel),
  datasets: [
    {
      label: t('registrations') || 'Registrations',
      data: last30Days.map(day => dailyRegistrations.value[day] || 0),
      borderColor: 'rgb(59, 130, 246)',
      backgroundColor: 'rgba(59, 130, 246, 0.1)',
      tension: 0.4,
      fill: true
    }
  ]
}))

const lineChartOptions = computed(() => ({
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: 'top',
      labels: {
        color: isDarkMode.value ? '#d1d5db' : '#374151'
      }
    }
  },
  scales: {
    x: {
      ticks: {
        color: isDarkMode.value ? '#d1d5db' : '#374151'
      },
      grid: {
        color: isDarkMode.value ? '#374151' : '#e5e7eb'
      }
    },
    y: {
      beginAtZero: true,
      ticks: {
        color: isDarkMode.value ? '#d1d5db' : '#374151'
      },
      grid: {
        color: isDarkMode.value ? '#374151' : '#e5e7eb'
      }
    }
  }
}))

// Radar Chart Data: User Logins Per Day (last 7 days for radar)
const getLast7Days = () => {
  const days = []
  for (let i = 6; i >= 0; i--) {
    const date = new Date()
    date.setDate(date.getDate() - i)
    days.push(date.toISOString().split('T')[0])
  }
  return days
}

const last7Days = getLast7Days()

const userLoginsChartData = computed(() => {
  const loginCounts = last7Days.map(day => dailyLogins.value[day] || 0)
  const maxLogins = Math.max(...loginCounts, 1) // Avoid division by zero

  return {
    labels: last7Days.map(day => {
      const date = new Date(day)
      const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
      return dayNames[date.getDay()]
    }),
    datasets: [
      {
        label: t('logins') || 'Logins',
        data: loginCounts.map(count => Math.min(100, (count / maxLogins) * 100)), // Normalize to 0-100
        borderColor: 'rgb(16, 185, 129)',
        backgroundColor: 'rgba(16, 185, 129, 0.2)',
        pointBackgroundColor: 'rgb(16, 185, 129)',
        pointBorderColor: '#fff',
        pointHoverBackgroundColor: '#fff',
        pointHoverBorderColor: 'rgb(16, 185, 129)'
      }
    ]
  }
})

const radarChartOptions = computed(() => ({
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      display: true,
      position: 'top',
      labels: {
        color: isDarkMode.value ? '#d1d5db' : '#374151'
      }
    }
  },
  scales: {
    r: {
      beginAtZero: true,
      max: 100,
      ticks: {
        color: isDarkMode.value ? '#d1d5db' : '#374151',
        stepSize: 20
      },
      grid: {
        color: isDarkMode.value ? '#374151' : '#e5e7eb'
      },
      pointLabels: {
        color: isDarkMode.value ? '#d1d5db' : '#374151'
      }
    }
  }
}))

// Process payment methods from financial records
const paymentMethodsData = computed(() => {
  const methods = {
    'qr': 0,
    'physical': 0,
    'cash': 0,
    'card': 0,
    'other': 0
  }

  const records = financialStore.records || []
  records.forEach(record => {
    let paymentMethod = null

    // First, check if record has payment_method field (from frontend)
    if (record.payment_method) {
      paymentMethod = record.payment_method.toLowerCase()
    }
    // If not, try to extract from description (format: [Payment: QR Code] or [Payment: Physical])
    else if (record.description) {
      const paymentMatch = record.description.match(/\[Payment:\s*([^\]]+)\]/i)
      if (paymentMatch) {
        const paymentText = paymentMatch[1].toLowerCase().trim()
        if (paymentText.includes('qr')) {
          paymentMethod = 'qr'
        } else if (paymentText.includes('physical')) {
          paymentMethod = 'physical'
        } else if (paymentText.includes('cash')) {
          paymentMethod = 'cash'
        } else if (paymentText.includes('card')) {
          paymentMethod = 'card'
        }
      }
    }
    // If still not found and it's a registration record, default to QR
    if (!paymentMethod && record.source === 'registration') {
      paymentMethod = 'qr'
    }

    // Count the payment method
    if (paymentMethod) {
      if (methods[paymentMethod] !== undefined) {
        methods[paymentMethod]++
      } else {
        methods['other']++
      }
    } else if (record.type === 'income') {
      // For other income records without payment method, count as 'other'
      methods['other']++
    }
  })

  // Filter out methods with 0 count
  const filteredMethods = Object.entries(methods).filter(([_, count]) => count > 0)

  return {
    labels: filteredMethods.map(([method]) => {
      if (method === 'qr') return t('qrCode') || 'QR Code'
      if (method === 'physical') return t('physical') || 'Physical'
      if (method === 'cash') return t('cash') || 'Cash'
      if (method === 'card') return t('card') || 'Card'
      return t('other') || 'Other'
    }),
    data: filteredMethods.map(([_, count]) => count)
  }
})

// Color palette for payment methods
const paymentMethodColors = [
  'rgba(59, 130, 246, 0.8)',   // blue - QR Code
  'rgba(16, 185, 129, 0.8)',   // green - Physical
  'rgba(251, 191, 36, 0.8)',   // yellow - Cash
  'rgba(139, 92, 246, 0.8)',   // purple - Card
  'rgba(239, 68, 68, 0.8)'     // red - Other
]

const paymentMethodBorderColors = [
  'rgb(59, 130, 246)',
  'rgb(16, 185, 129)',
  'rgb(251, 191, 36)',
  'rgb(139, 92, 246)',
  'rgb(239, 68, 68)'
]

// Polar Area Chart Data: Payment Methods
const paymentMethodsChartData = computed(() => {
  const data = paymentMethodsData.value
  return {
    labels: data.labels,
    datasets: [
      {
        label: t('paymentMethods'),
        data: data.data,
        backgroundColor: paymentMethodColors.slice(0, data.labels.length),
        borderColor: paymentMethodBorderColors.slice(0, data.labels.length),
        borderWidth: 2
      }
    ]
  }
})

const polarAreaChartOptions = computed(() => ({
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: 'bottom',
      labels: {
        color: isDarkMode.value ? '#d1d5db' : '#374151',
        padding: 15,
        usePointStyle: true
      }
    }
  },
  scales: {
    r: {
      ticks: {
        color: isDarkMode.value ? '#d1d5db' : '#374151',
        backdropColor: 'transparent'
      },
      grid: {
        color: isDarkMode.value ? '#374151' : '#e5e7eb'
      },
      pointLabels: {
        color: isDarkMode.value ? '#d1d5db' : '#374151'
      }
    }
  }
}))
</script>
