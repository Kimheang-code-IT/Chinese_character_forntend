<template>
  <div
    :class="['admin-font flex flex-col lg:flex-row gap-2 transition-all duration-300 -mt-[74px] -mx-1 sm:-mx-2', isSidebarCollapsed ? 'max-w-full' : 'max-w-7xl']">
    <!-- Left Column: Registration Form -->
    <div
      class="w-full lg:w-1/2 bg-white dark:bg-gray-800 rounded-sm shadow p-3 sm:p-4 md:p-6 transition-colors duration-300">
      <div class="mb-2 flex flex-row items-center justify-between gap-2">
        <h2
          class="text-base sm:text-lg md:text-xl lg:text-2xl font-bold text-gray-800 dark:text-white flex items-center gap-1.5 sm:gap-2 md:gap-3 min-w-0 flex-1">
          <div
            class="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 bg-blue-100 dark:bg-blue-900/30 rounded-sm flex items-center justify-center flex-shrink-0">
            <svg xmlns="http://www.w3.org/2000/svg"
              class="h-3 w-3 sm:h-4 sm:w-4 md:h-5 md:w-5 lg:h-6 lg:w-6 text-blue-600 dark:text-blue-400" fill="none"
              viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
            </svg>
          </div>
          <span class="truncate">{{ t('registration') }}</span>
        </h2>

        <!-- Action Buttons -->
        <div class="flex gap-2 flex-shrink-0">
          <button @click="printInvoice"
            class="px-2 sm:px-3 md:px-4 py-1 sm:py-1.5 md:py-2 lg:py-2.5 bg-blue-600 text-white rounded-sm hover:bg-blue-700 transition-colors font-medium flex items-center justify-center gap-1 sm:gap-1.5 md:gap-2 text-[10px] sm:text-xs md:text-sm touch-target">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3 sm:h-4 sm:w-4 md:h-5 md:w-5" fill="none"
              viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
            </svg>
            <span class="hidden sm:inline">{{ t('print') }}</span>
          </button>
        </div>
      </div>

      <form @submit.prevent="handleRegister" class="space-y-2 sm:space-y-3 md:space-y-4">
        <!-- Name -->
        <div>
          <label for="name" class="block text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            {{ t('name') }} <span class="text-red-500">*</span>
          </label>
          <input id="name" v-model="form.name" type="text" :required="!isViewOnly" :readonly="isViewOnly"
            :class="['w-full px-2 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-300 dark:border-gray-600 rounded-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white', isViewOnly ? 'bg-gray-100 dark:bg-gray-700 cursor-not-allowed' : '']"
            :placeholder="t('name')" />
          <p v-if="errors.name" class="mt-0.5 sm:mt-1 text-xs sm:text-sm text-red-600">{{ errors.name }}</p>
        </div>

        <!-- Phone and Password in same row -->
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 md:gap-4">
          <!-- Phone -->
          <div>
            <label for="phone" class="block text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              {{ t('phone') }} <span class="text-red-500">*</span>
            </label>
            <input id="phone" v-model="form.phone" type="tel" :required="!isViewOnly" :readonly="isViewOnly"
              :class="['w-full px-2 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-300 dark:border-gray-600 rounded-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white', isViewOnly ? 'bg-gray-100 dark:bg-gray-700 cursor-not-allowed' : '']"
              :placeholder="t('phone')" />
            <p v-if="errors.phone" class="mt-0.5 sm:mt-1 text-xs sm:text-sm text-red-600">{{ errors.phone }}</p>
          </div>

          <!-- Password -->
          <div>
            <label for="password" class="block text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              {{ t('password') }} <span class="text-red-500">*</span>
            </label>
            <div class="relative">
              <input id="password" v-model="form.password" :type="showPassword ? 'text' : 'password'"
                :required="!isViewOnly" :readonly="isViewOnly"
                :class="['w-full px-2 sm:px-3 py-1.5 sm:py-2 pr-16 sm:pr-20 text-xs sm:text-sm border border-gray-300 dark:border-gray-600 rounded-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white', isViewOnly ? 'bg-gray-100 dark:bg-gray-700 cursor-not-allowed' : '']"
                :placeholder="t('password')" />
              <div class="absolute inset-y-0 right-0 flex items-center gap-0.5 sm:gap-1 pr-1.5 sm:pr-2">
                <button type="button" @click="generatePassword"
                  class="px-1.5 sm:px-2 py-1 text-[10px] sm:text-xs text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors touch-target"
                  :title="t('generatePassword')">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3 sm:h-4 sm:w-4" fill="none" viewBox="0 0 24 24"
                    stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                </button>
                <button type="button" @click="showPassword = !showPassword"
                  class="px-1.5 sm:px-2 py-1 text-[10px] sm:text-xs text-gray-600 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 transition-colors touch-target"
                  :title="showPassword ? t('hidePassword') : t('showPassword')">
                  <svg v-if="showPassword" xmlns="http://www.w3.org/2000/svg" class="h-3 w-3 sm:h-4 sm:w-4" fill="none"
                    viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.4.915A3 3 0 0014.828 12M15 12a3 3 0 01-3 3m-2-7a3 3 0 013-3m6 0a9.972 9.972 0 011.543 3.029c-.281 1.189-1.002 2.256-2.057 3.086M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <svg v-else xmlns="http://www.w3.org/2000/svg" class="h-3 w-3 sm:h-4 sm:w-4" fill="none"
                    viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                </button>
              </div>
            </div>
            <p v-if="errors.password" class="mt-0.5 sm:mt-1 text-xs sm:text-sm text-red-600">{{ errors.password }}</p>
          </div>
        </div>
        <!-- Product Name and Role in same row -->
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 md:gap-4">

          <!-- Role -->
          <div>
            <label for="role" class="block text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              {{ t('role') }} <span class="text-red-500">*</span>
            </label>
            <select id="role" v-model="form.role" :required="!isViewOnly" :disabled="isViewOnly"
              :class="['w-full px-2 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-300 dark:border-gray-600 rounded-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white', isViewOnly ? 'bg-gray-100 dark:bg-gray-700 cursor-not-allowed' : '']">
              <option value="">{{ t('selectRole') }}</option>
              <option value="admin" :disabled="adminLimitReached || isEmployee">{{ t('admin') }}</option>
              <option value="employee" :disabled="isEmployee">{{ t('employee') || 'Employee' }}</option>
              <option value="user">{{ t('user') }}</option>
            </select>
            <p v-if="errors.role" class="mt-0.5 sm:mt-1 text-xs sm:text-sm text-red-600">{{ errors.role }}</p>
            <p v-if="adminLimitReached" class="mt-0.5 sm:mt-1 text-xs sm:text-sm text-red-600">
              Maximum 3 admin users allowed. Please select "User" role.
            </p>
            <p v-if="isEmployee && form.role === 'admin'" class="mt-0.5 sm:mt-1 text-xs sm:text-sm text-red-600">
              Employees cannot create admin users.
            </p>
          </div>
          <!-- Product Name -->
          <div>
            <label for="productName" class="block text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              {{ t('productName') || 'Product Name' }} <span class="text-red-500">*</span>
            </label>
            <div class="relative">
              <select id="productName" v-model="form.productName" :required="!isViewOnly" :disabled="isViewOnly"
                :class="['w-full px-2 sm:px-3 py-1.5 sm:py-2 pr-8 sm:pr-10 text-xs sm:text-sm border border-gray-300 dark:border-gray-600 rounded-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white dark:bg-gray-700 text-gray-900 dark:text-white', isViewOnly ? 'bg-gray-100 dark:bg-gray-700 cursor-not-allowed' : '']">
                <option value="">{{ t('selectProduct') || 'Select Product' }}</option>
                <optgroup label="Available Products">
                  <option v-for="product in availableProducts" :key="product.id" :value="product.name">
                    {{ product.name }} - ${{ parseFloat(product.price_usd || 0).toFixed(2) }} (Stock: {{
                      parseInt(product.in_stock || product.inStock || 0) }})
                  </option>
                </optgroup>
                <optgroup label="Unavailable Products" v-if="unavailableProducts.length > 0">
                  <option v-for="product in unavailableProducts" :key="product.id" :value="product.name"
                    :disabled="true">
                    {{ product.name }} - ${{ parseFloat(product.price_usd || 0).toFixed(2) }} {{
                      parseInt(product.in_stock || product.inStock || 0) === 0 ? '(Out of Stock)' : product.status !==
                        'Active' ? '(Inactive)' : '' }}
                  </option>
                </optgroup>
              </select>
              <div class="absolute inset-y-0 right-0 flex items-center pr-2 sm:pr-3 pointer-events-none">
                <svg class="h-4 w-4 sm:h-5 sm:w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
            <p v-if="errors.productName" class="mt-0.5 sm:mt-1 text-xs sm:text-sm text-red-600">{{ errors.productName }}
            </p>
          </div>


        </div>

        <!-- Price, Quantity, and Discount Percentage in same row -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-3 md:gap-4">
          <!-- Price -->
          <div>
            <label for="price" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              {{ t('price') }} <span class="text-red-500">*</span>
            </label>
            <input id="price" v-model.number="form.price" type="number" step="0.01" min="0" :required="!isViewOnly"
              :readonly="form.productName ? true : isViewOnly"
              :class="['w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white', (isViewOnly || form.productName) ? 'bg-gray-100 dark:bg-gray-700 cursor-not-allowed' : '']"
              placeholder="0.00" />
            <p v-if="errors.price" class="mt-1 text-sm text-red-600">{{ errors.price }}</p>
            <p v-if="form.productName" class="mt-1 text-xs text-gray-500 dark:text-gray-400">
              Price is automatically set from selected product
            </p>
          </div>

          <!-- Quantity -->
          <div>
            <label for="quantity" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              {{ t('qty') || 'Quantity' }} <span class="text-red-500">*</span>
            </label>
            <input id="quantity" v-model.number="form.quantity" type="number" min="1" step="1" :required="!isViewOnly"
              :readonly="isViewOnly || !selectedProduct || availableStock === 0" :max="availableStock"
              :class="['w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white', (isViewOnly || !selectedProduct || availableStock === 0) ? 'bg-gray-100 dark:bg-gray-700 cursor-not-allowed' : '']"
              placeholder="1" />
            <p v-if="errors.quantity" class="mt-1 text-sm text-red-600">{{ errors.quantity }}</p>
            <p v-if="selectedProduct && availableStock > 0" class="mt-1 text-xs text-gray-500 dark:text-gray-400">
              Available: {{ availableStock }} {{ availableStock === 1 ? 'item' : 'items' }}
            </p>
            <p v-if="selectedProduct && availableStock === 0" class="mt-1 text-xs text-red-600">
              Product is out of stock
            </p>
          </div>

          <!-- Discount Percentage -->
          <div>
            <label for="discountPercentage" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              {{ t('discount') || 'Discount' }} (%) <span class="text-gray-500 text-xs">(Optional)</span>
            </label>
            <div class="relative">
              <input id="discountPercentage" v-model.number="form.discountPercentage" type="number" min="0" max="100"
                step="0.01" :readonly="isViewOnly"
                :class="['w-full px-3 py-2 pr-10 border border-gray-300 dark:border-gray-600 rounded-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white', isViewOnly ? 'bg-gray-100 dark:bg-gray-700 cursor-not-allowed' : '']"
                placeholder="0.00" />
              <div class="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                <span class="text-gray-400 text-sm">%</span>
              </div>
            </div>
            <p v-if="errors.discountPercentage" class="mt-1 text-sm text-red-600">{{ errors.discountPercentage }}</p>
          </div>
        </div>

        <!-- Payment Method -->
        <div>
          <label for="paymentMethod" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            {{ t('paymentMethod') }} <span class="text-red-500">*</span>
          </label>
          <div class="relative">
            <select id="paymentMethod" v-model="form.paymentMethod" :required="!isViewOnly" :disabled="isViewOnly"
              :class="['w-full px-3 py-2 pr-10 border border-gray-300 dark:border-gray-600 rounded-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white dark:bg-gray-700 text-gray-900 dark:text-white', isViewOnly ? 'bg-gray-100 dark:bg-gray-700 cursor-not-allowed' : '']">
              <option value="">{{ t('selectPaymentMethod') || 'Select Payment Method' }}</option>
              <option value="qr">{{ t('qrCode') }}</option>
              <option value="physical">{{ t('physical') }}</option>
            </select>
            <div class="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
              <svg class="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
          <p v-if="errors.paymentMethod" class="mt-1 text-sm text-red-600">{{ errors.paymentMethod }}</p>
        </div>

        <!-- Address -->
        <div>
          <label for="address" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            {{ t('address') }} <span class="text-red-500">*</span>
          </label>
          <textarea id="address" v-model="form.address" rows="3" :required="!isViewOnly" :readonly="isViewOnly"
            :class="['w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white', isViewOnly ? 'bg-gray-100 dark:bg-gray-700 cursor-not-allowed' : '']"
            :placeholder="t('address')"></textarea>
          <p v-if="errors.address" class="mt-1 text-sm text-red-600">{{ errors.address }}</p>
        </div>

        <!-- Register Button -->
        <div class="pt-4">
          <button v-if="!isViewOnly" type="submit"
            class="w-full px-4 py-2.5 bg-blue-600 text-white rounded-sm hover:bg-blue-700 transition-colors font-medium flex items-center justify-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24"
              stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
            </svg>
            {{ t('register') }}
          </button>
          <button v-else @click="router.push('/user')" type="button"
            class="w-full px-4 py-2.5 bg-gray-600 text-white rounded-sm hover:bg-gray-700 transition-colors font-medium flex items-center justify-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24"
              stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            {{ t('back') || 'Back to Users' }}
          </button>
        </div>
      </form>
    </div>

    <!-- Right Column: Invoice Preview -->
    <div id="invoice-preview"
      class="invoice-english w-full lg:w-1/2 bg-white dark:bg-gray-800 rounded-sm shadow p-3 sm:p-2 md:p-4 transition-colors duration-300">
      <!-- Header Section -->
      <div class="flex flex-row justify-between items-center gap-1 sm:gap-2">
        <!-- Left: Company Logo -->
        <div class="flex-shrink-0 ">
          <img :src="logoImage" alt="Company Logo"
            class=" h-28 sm:h-32 md:h-40 lg:h-48 xl:h-56 w-auto object-contain" />
        </div>

        <!-- Right: Invoice Title -->
        <div class="flex-shrink-0">
          <h2
            class="text-2xl sm:text-3xl md:text-2xl lg:text-3xl xl:text-4xl font-bold text-gray-800 dark:text-white pr-2">
            {{ t('invoice') }}</h2>
        </div>
      </div>

      <hr class="border-gray-200 dark:border-gray-700 mb-2 sm:mb-2">

      <!-- Invoice Info and Customer Info -->
      <div class="grid grid-cols-2 gap-4 sm:gap-5 md:gap-6 mb-4 sm:mb-6">
        <!-- Invoice Info -->
        <div>
          <h3
            class="text-xs sm:text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-2 sm:mb-3">
            {{ t('invoiceInfo') || 'Invoice Information' }}
          </h3>
          <div class="space-y-1.5 sm:space-y-2">
            <p class="text-xs sm:text-sm text-gray-700 dark:text-gray-300">
              <span class="font-medium">{{ t('invoiceNo') }}:</span> {{ invoiceNumber }}
            </p>
            <p class="text-xs sm:text-sm text-gray-700 dark:text-gray-300">
              <span class="font-medium">{{ t('date') }}:</span> {{ invoiceDate }}
            </p>
            <p class="text-xs sm:text-sm text-gray-700 dark:text-gray-300">
              <span class="font-medium">{{ t('paymentMethod') }}:</span>
              {{ form.paymentMethod === 'qr' ? t('qrCode') : form.paymentMethod === 'physical' ? t('physical') : '-' }}
            </p>
          </div>
        </div>

        <!-- Customer Info -->
        <div>
          <h3
            class="text-xs sm:text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-2 sm:mb-3">
            {{ t('customerInfo') || 'Customer Information' }}
          </h3>
          <div class="space-y-1.5 sm:space-y-2">
            <p class="text-xs sm:text-sm text-gray-700 dark:text-gray-300">
              <span class="font-medium">{{ t('name') }}:</span> {{ customerInfo.name }}
            </p>
            <p class="text-xs sm:text-sm text-gray-700 dark:text-gray-300">
              <span class="font-medium">{{ t('phone') }}:</span> {{ customerInfo.phone || t('defaultPhone') || 'N/A' }}
            </p>
            <p class="text-xs sm:text-sm text-gray-700 dark:text-gray-300">
              <span class="font-medium">{{ t('address') }}:</span> {{ customerInfo.address || t('unknownAddress') ||
                'N/A' }}
            </p>
          </div>
        </div>
      </div>

      <!-- Itemized List -->
      <div class="mb-4 sm:mb-6">
        <!-- Table Header -->
        <div class="bg-blue-600 dark:bg-blue-700 text-white px-3 sm:px-4 py-2 sm:py-3">
          <div class="grid grid-cols-12 gap-2 sm:gap-4 text-xs sm:text-sm font-semibold">
            <div class="col-span-1">{{ t('no') || 'No.' }}</div>
            <div class="col-span-5">{{ t('description') }}</div>
            <div class="col-span-2 text-center">{{ t('price') }}</div>
            <div class="col-span-2 text-center">{{ t('qty') }}</div>
            <div class="col-span-2 text-right">{{ t('total') }}</div>
          </div>
        </div>

        <!-- Table Body -->
        <div class="border border-gray-200 dark:border-gray-700 border-t-0">
          <div v-for="(item, index) in cartItems" :key="item.id"
            class="px-3 sm:px-4 py-2 sm:py-3 border-b border-gray-200 dark:border-gray-700 last:border-b-0 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
            <div class="grid grid-cols-12 gap-2 sm:gap-4 text-xs sm:text-sm">
              <div class="col-span-1 text-gray-700 dark:text-gray-300">{{ String(index + 1).padStart(2, '0') }}</div>
              <div class="col-span-5 text-gray-900 dark:text-white font-medium">{{ item.name }}</div>
              <div class="col-span-2 text-center text-gray-700 dark:text-gray-300">${{ item.price.toFixed(2) }}</div>
              <div class="col-span-2 text-center text-gray-700 dark:text-gray-300">{{ item.quantity }}</div>
              <div class="col-span-2 text-right text-gray-900 dark:text-white font-medium">${{ (item.price *
                item.quantity).toFixed(2) }}</div>
            </div>
          </div>
          <div v-if="cartItems.length === 0"
            class="px-4 py-8 sm:py-12 text-center text-sm text-gray-500 dark:text-gray-400">
            {{ t('noRecordsFound') }}
          </div>
        </div>
      </div>

      <!-- Terms & Conditions and Payment Summary -->
      <div class="grid grid-cols-2 gap-2 sm:gap-4 md:gap-6 lg:gap-8 mb-4 sm:mb-6">
        <!-- Terms & Conditions -->
        <div>
          <h3
            class="text-[10px] sm:text-xs md:text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-1.5 sm:mb-2 md:mb-3">
            {{ t('termsAndConditions') }}
          </h3>
          <p class="text-[10px] sm:text-xs md:text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
            {{ t('thankYouMessage') }}
          </p>
        </div>

        <!-- Payment Summary -->
        <div>
          <div class="space-y-1.5 sm:space-y-2 md:space-y-3">
            <div class="flex justify-between text-[10px] sm:text-xs md:text-sm">
              <span class="text-gray-600 dark:text-gray-400">{{ t('subtotal') }}</span>
              <span class="text-gray-900 dark:text-white font-medium">${{ subtotal.toFixed(2) }}</span>
            </div>
            <div v-if="form.discountPercentage > 0" class="flex justify-between text-[10px] sm:text-xs md:text-sm">
              <span class="text-gray-600 dark:text-gray-400">{{ t('discount') }} ({{ form.discountPercentage.toFixed(2)
                }}%)</span>
              <span class="text-gray-900 dark:text-white font-medium">-${{ discountAmount.toFixed(2) }}</span>
            </div>
            <div v-if="tax" class="flex justify-between text-[10px] sm:text-xs md:text-sm">
              <span class="text-gray-600 dark:text-gray-400">{{ t('tax') }} ({{ tax.rate }}%)</span>
              <span class="text-gray-900 dark:text-white font-medium">${{ tax.amount.toFixed(2) }}</span>
            </div>
            <div
              class="flex justify-between text-sm sm:text-base md:text-lg font-bold pt-1.5 sm:pt-2 md:pt-3 border-t border-gray-300 dark:border-gray-700">
              <span class="text-gray-900 dark:text-white">{{ t('grandTotal') }}</span>
              <span class="text-gray-900 dark:text-white">${{ grandTotal.toFixed(2) }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Footer Section -->
      <div class="mt-6 sm:mt-8 pt-4 sm:pt-6 border-t border-gray-200 dark:border-gray-700">
        <div class="grid grid-cols-3 gap-1 sm:gap-2 md:gap-4 lg:gap-6 xl:gap-12">
          <div class="flex items-start gap-1 sm:gap-1.5 md:gap-2">
            <svg xmlns="http://www.w3.org/2000/svg"
              class="h-3 w-3 sm:h-4 sm:w-4 md:h-5 md:w-5 text-gray-500 dark:text-gray-400 flex-shrink-0 mt-0.5"
              fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <p class="text-[9px] sm:text-[10px] md:text-xs text-gray-700 dark:text-gray-300 break-words">{{
              companyAddress }}</p>
          </div>
          <div class="flex items-start gap-1 sm:gap-1.5 md:gap-2">
            <svg xmlns="http://www.w3.org/2000/svg"
              class="h-3 w-3 sm:h-4 sm:w-4 md:h-5 md:w-5 text-gray-500 dark:text-gray-400 flex-shrink-0 mt-0.5"
              fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            <p class="text-[9px] sm:text-[10px] md:text-xs text-gray-700 dark:text-gray-300 break-words">{{ companyPhone
            }}</p>
          </div>
          <div class="flex items-start gap-1 sm:gap-1.5 md:gap-2">
            <svg xmlns="http://www.w3.org/2000/svg"
              class="h-3 w-3 sm:h-4 sm:w-4 md:h-5 md:w-5 text-gray-500 dark:text-gray-400 flex-shrink-0 mt-0.5"
              fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            <p class="text-[9px] sm:text-[10px] md:text-xs text-gray-700 dark:text-gray-300 break-words">{{ companyEmail
            }}</p>
          </div>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useI18n } from '../composables/useI18n'
import { useToast } from '../composables/useToast'
import { useUsersStore } from '../stores/users'
import { useFinancialStore } from '../stores/financial'
import { useUIStore } from '../stores/ui'
import { useAuth } from '../composables/useAuth'
import { useProductsStore } from '../stores/products'
import { useReportsStore } from '../stores/reports'
import { api } from '../api/client'
import logoImage from '../assets/images/Donakseuksa.png'

const route = useRoute()
const router = useRouter()
const { t } = useI18n()
const { success, error } = useToast()
const usersStore = useUsersStore()
const financialStore = useFinancialStore()
const productsStore = useProductsStore()
const reportsStore = useReportsStore()
const uiStore = useUIStore()
const { isAdmin, isEmployee, getCurrentUser } = useAuth()
const isSidebarCollapsed = computed(() => uiStore.isSidebarCollapsed)

// Check if view-only mode (from UserView invoice button)
const isViewOnly = computed(() => route.query.viewOnly === 'true')

// Form state
const form = reactive({
  name: '',
  phone: '',
  password: '',
  address: '',
  role: 'user',
  price: 10.00,
  paymentMethod: '',
  productName: '',
  quantity: 1,
  discountPercentage: 0
})

// Form validation errors
const errors = reactive({
  name: '',
  phone: '',
  password: '',
  address: '',
  role: '',
  price: '',
  paymentMethod: '',
  productName: '',
  quantity: '',
  discountPercentage: ''
})

// Invoice state
const cartItems = ref([])
const customerInfo = ref({
  name: '',
  phone: '',
  address: ''
})
const tax = ref(null)
const invoiceNumber = ref('')
const invoiceDate = ref('')
const showPassword = ref(false)

// Company information for footer
const companyAddress = ref('123 Business Street, City, State 12345')
const companyPhone = ref('+1 (555) 123-4567')
const companyEmail = ref('info@company.com')

// Products from store
const products = computed(() => productsStore.products || [])

// Product stock validation computed properties
const selectedProduct = computed(() => {
  if (!form.productName || !products.value || products.value.length === 0) {
    return null
  }
  return products.value.find(p => p.name === form.productName) || null
})

const availableProducts = computed(() => {
  if (!products.value || products.value.length === 0) {
    return []
  }
  return products.value.filter(p => {
    const inStock = parseInt(p.in_stock || p.inStock || 0)
    const status = p.status || 'Active'
    return status === 'Active' && inStock > 0
  })
})

const unavailableProducts = computed(() => {
  if (!products.value || products.value.length === 0) {
    return []
  }
  return products.value.filter(p => {
    const inStock = parseInt(p.in_stock || p.inStock || 0)
    const status = p.status || 'Active'
    return status !== 'Active' || inStock === 0
  })
})

const availableStock = computed(() => {
  if (!selectedProduct.value) {
    return 0
  }
  return parseInt(selectedProduct.value.in_stock || selectedProduct.value.inStock || 0)
})

// Admin limit check
const adminUsersCount = ref(0)
const MAX_ADMIN_USERS = 3
const adminLimitReached = computed(() => adminUsersCount.value >= MAX_ADMIN_USERS)

// Fetch admin count on mount
const fetchAdminCount = async () => {
  try {
    const response = await api.getUsers({ page_size: 10000 })
    let allUsers = []
    if (Array.isArray(response)) {
      allUsers = response
    } else if (response.results) {
      allUsers = response.results
      // Fetch all pages if needed
      if (response.next) {
        let currentPage = 2
        let hasMore = true
        while (hasMore) {
          const pageResponse = await api.getUsers({ page: currentPage, page_size: 10000 })
          if (Array.isArray(pageResponse)) {
            allUsers = [...allUsers, ...pageResponse]
            hasMore = pageResponse.length > 0
          } else if (pageResponse.results && pageResponse.results.length > 0) {
            allUsers = [...allUsers, ...pageResponse.results]
            hasMore = !!pageResponse.next
            currentPage++
          } else {
            hasMore = false
          }
        }
      }
    }
    adminUsersCount.value = allUsers.filter(user => user.role === 'admin').length
  } catch (err) {
    // Failed to fetch admin count
  }
}

// Generate invoice number and date
const generateInvoiceNumber = () => {
  const now = new Date()
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  const hours = String(now.getHours()).padStart(2, '0')
  const minutes = String(now.getMinutes()).padStart(2, '0')
  const seconds = String(now.getSeconds()).padStart(2, '0')
  return `ORD-${year}${month}${day}${hours}${minutes}${seconds}`
}

const formatDate = (date) => {
  const d = new Date(date)
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  const year = d.getFullYear()
  return `${month}/${day}/${year}`
}

// Generate random password with big, small, number, and sign (7 characters)
const generatePassword = () => {
  const lowercase = 'abcdefghijklmnopqrstuvwxyz'
  const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
  const numbers = '0123456789'
  const special = '!@#$%^&*'
  const allChars = lowercase + uppercase + numbers + special

  // Ensure at least one character from each category
  let password = ''
  password += lowercase.charAt(Math.floor(Math.random() * lowercase.length)) // 1 small letter
  password += uppercase.charAt(Math.floor(Math.random() * uppercase.length)) // 1 big letter
  password += numbers.charAt(Math.floor(Math.random() * numbers.length)) // 1 number
  password += special.charAt(Math.floor(Math.random() * special.length)) // 1 sign

  // Fill remaining 3 characters randomly from all categories
  for (let i = password.length; i < 7; i++) {
    password += allChars.charAt(Math.floor(Math.random() * allChars.length))
  }

  // Shuffle the password to randomize the order
  password = password.split('').sort(() => Math.random() - 0.5).join('')

  form.password = password
  showPassword.value = true // Show the generated password
}

// Update invoice when form changes
const updateInvoice = () => {
  customerInfo.value = {
    name: form.name,
    phone: form.phone,
    address: form.address
  }

  // Get the selected product to ensure we have the latest price
  let itemPrice = form.price
  if (form.productName) {
    const selectedProduct = products.value.find(p => p.name === form.productName)
    if (selectedProduct) {
      // Use the product's price from the store (most up-to-date)
      itemPrice = parseFloat(selectedProduct.price_usd || form.price || 0)
      // Update form.price to match if it's different
      if (Math.abs(form.price - itemPrice) > 0.01) {
        form.price = itemPrice
      }
    }
  }

  if (form.name && itemPrice > 0 && form.productName && form.quantity) {
    cartItems.value = [{
      id: 'reg-1',
      name: form.productName,
      price: itemPrice,
      quantity: form.quantity || 1
    }]
  } else {
    cartItems.value = []
  }

  invoiceNumber.value = generateInvoiceNumber()
  invoiceDate.value = formatDate(new Date())
}

// Watch product selection to auto-fill price dynamically
watch(() => form.productName, (newProductName, oldProductName) => {
  if (newProductName) {
    const selectedProduct = products.value.find(p => p.name === newProductName)
    if (selectedProduct) {
      // Update price from selected product
      const productPrice = parseFloat(selectedProduct.price_usd || 0)
      form.price = productPrice
      // Update invoice immediately with new price
      updateInvoice()
    } else {
      // Product not found, reset price
      form.price = 0
      updateInvoice()
    }
  } else {
    // No product selected, reset price
    form.price = 0
    updateInvoice()
  }
}, { immediate: false })

// Watch products array to update price if product data changes
watch(() => products.value, (newProducts) => {
  if (form.productName && newProducts && newProducts.length > 0) {
    const selectedProduct = newProducts.find(p => p.name === form.productName)
    if (selectedProduct) {
      const productPrice = parseFloat(selectedProduct.price_usd || 0)
      if (form.price !== productPrice) {
        form.price = productPrice
        updateInvoice()
      }
    }
  }
}, { deep: true })

// Watch form changes to update invoice
watch(() => [form.name, form.phone, form.address, form.role, form.price, form.productName, form.quantity, form.discountPercentage], () => {
  updateInvoice()
}, { deep: true })

// Watch role changes and reset to user if admin limit reached or if employee tries to select admin
watch(() => form.role, (newRole) => {
  if (newRole === 'admin' && adminLimitReached.value) {
    form.role = 'user'
    error('Cannot select admin role. Maximum 3 admin users limit reached.')
  }
  if (newRole === 'admin' && isEmployee.value) {
    form.role = 'user'
    error('Employees cannot create admin users.')
  }
})

// Watch quantity for real-time stock validation
watch(() => form.quantity, (newQuantity) => {
  if (errors.quantity) {
    errors.quantity = ''
  }

  if (selectedProduct.value && newQuantity) {
    if (newQuantity > availableStock.value) {
      errors.quantity = `Quantity exceeds available stock (Available: ${availableStock.value} ${availableStock.value === 1 ? 'item' : 'items'})`
    } else if (newQuantity < 1) {
      errors.quantity = 'Quantity must be at least 1'
    }
  }
})

// Form validation
const validateForm = () => {
  Object.keys(errors).forEach(key => errors[key] = '')
  let hasErrors = false

  if (!form.name.trim()) {
    errors.name = t('nameRequired')
    hasErrors = true
  }

  if (!form.phone.trim()) {
    errors.phone = t('phoneRequired')
    hasErrors = true
  }

  if (!form.password.trim()) {
    errors.password = t('passwordRequired')
    hasErrors = true
  }

  if (!form.address.trim()) {
    errors.address = t('addressRequired')
    hasErrors = true
  }

  if (!form.role) {
    errors.role = t('roleRequired')
    hasErrors = true
  }

  if (!form.price || form.price <= 0) {
    errors.price = t('priceRequired')
    hasErrors = true
  }

  if (!form.paymentMethod) {
    errors.paymentMethod = t('paymentMethodRequired')
    hasErrors = true
  }

  if (!form.productName) {
    errors.productName = t('productNameRequired')
    hasErrors = true
  } else {
    // Check if selected product exists and is active
    if (!selectedProduct.value) {
      errors.productName = 'Selected product not found'
      hasErrors = true
    } else if (selectedProduct.value.status !== 'Active') {
      errors.productName = 'Product is inactive. Please select an active product.'
      hasErrors = true
    } else if (availableStock.value === 0) {
      errors.productName = 'Product is out of stock'
      hasErrors = true
    }
  }

  if (!form.quantity || form.quantity < 1) {
    errors.quantity = t('quantityRequired')
    hasErrors = true
  } else if (selectedProduct.value && form.quantity > availableStock.value) {
    errors.quantity = `Quantity exceeds available stock (Available: ${availableStock.value} ${availableStock.value === 1 ? 'item' : 'items'})`
    hasErrors = true
  }

  return !hasErrors
}

// Handle registration
const handleRegister = async () => {
  if (!validateForm()) {
    error(t('validationError'))
    return
  }

  // Check if employee is trying to create admin (not allowed)
  if (form.role === 'admin' && isEmployee.value) {
    error('Employees cannot create admin users.')
    return
  }

  // Check admin limit when registering as admin (only for admins)
  if (form.role === 'admin' && isAdmin.value) {
    try {
      // Fetch all users to count admins
      const response = await api.getUsers({ page_size: 10000 })
      let allUsers = []
      if (Array.isArray(response)) {
        allUsers = response
      } else if (response.results) {
        allUsers = response.results
        // Fetch all pages if needed
        if (response.next) {
          let currentPage = 2
          let hasMore = true
          while (hasMore) {
            const pageResponse = await api.getUsers({ page: currentPage, page_size: 10000 })
            if (Array.isArray(pageResponse)) {
              allUsers = [...allUsers, ...pageResponse]
              hasMore = pageResponse.length > 0
            } else if (pageResponse.results && pageResponse.results.length > 0) {
              allUsers = [...allUsers, ...pageResponse.results]
              hasMore = !!pageResponse.next
              currentPage++
            } else {
              hasMore = false
            }
          }
        }
      }

      const adminCount = allUsers.filter(user => user.role === 'admin').length
      const MAX_ADMIN_USERS = 3

      if (adminCount >= MAX_ADMIN_USERS) {
        error(`Cannot register more than ${MAX_ADMIN_USERS} admin users. Maximum limit reached.`)
        return
      }
    } catch (err) {
      // Continue with registration if check fails
    }
  }

  try {
    // Create new user via API
    // The backend signal will automatically create the income record
    const userData = {
      username: form.name,
      phone: form.phone,
      password: form.password,
      discount_percentage: form.discountPercentage || 0,
      role: form.role
    }

    // Add user to store (this calls the API)
    const newUser = await usersStore.addUser(userData)

    // Note: Backend automatically creates registration report in UserViewSet.create()
    // No need to create report here to avoid duplicates

    // Create financial income record with product name
    // Note: Backend signal also creates a default income record, but this one includes product name
    try {
      const finalAmount = grandTotal.value
      const paymentMethodText = form.paymentMethod === 'qr' ? 'QR Code' : form.paymentMethod === 'physical' ? 'Physical' : 'Unknown'
      const incomeRecord = {
        date: new Date().toISOString().split('T')[0],
        type: 'income',
        category: form.productName || 'Registration Fee',
        description: `Registration fee from ${form.name}${form.discountPercentage > 0 ? ` (${form.discountPercentage.toFixed(2)}% discount applied)` : ''} [Payment: ${paymentMethodText}]`,
        amount: finalAmount,
        source: 'registration',
        payment_method: form.paymentMethod || 'qr' // Store payment method for easier parsing
      }
      await financialStore.addRecord(incomeRecord)
    } catch (finError) {
      // Don't fail registration if financial record creation fails
    }

    // Update product stock after successful sale
    if (selectedProduct.value && form.quantity > 0) {
      try {
        const product = selectedProduct.value
        let newInStock = parseInt(product.in_stock || product.inStock || 0) - form.quantity
        const newSold = parseInt(product.sold || 0) + form.quantity

        // Ensure stock doesn't go negative (safety check)
        if (newInStock < 0) {
          newInStock = 0
        }

        const productData = {
          id: product.id,
          name: product.name,
          image: product.image || '',
          price_usd: parseFloat(product.price_usd || 0),
          price_khr: parseFloat(product.price_khr || (product.price_usd || 0) * 4100),
          in_stock: newInStock,
          added: product.added || 0,
          sold: newSold,
          damaged: product.damaged || 0,
          status: product.status || 'Active',
          total_users: product.total_users || 0
        }

        await productsStore.updateProduct(productData)

        // Refresh products list to show updated stock
        await productsStore.init()
      } catch (stockError) {
        // Don't fail registration if stock update fails
        error('User registered successfully, but failed to update product stock. Please update stock manually.')
      }
    }

    // Update invoice
    updateInvoice()

    success(`${t('userAdded')}: "${form.name}" ${t('userAddedSuccess')}`)

    // Refresh admin count after registration
    await fetchAdminCount()

    // Reset form after successful registration
    setTimeout(() => {
      form.name = ''
      form.phone = ''
      form.password = ''
      form.address = ''
      form.role = 'user'
      form.price = 10.00
      form.paymentMethod = ''
      form.productName = ''
      form.quantity = 1
      form.discountPercentage = 0
      cartItems.value = []
      customerInfo.value = { name: '', phone: '', address: '' }
    }, 2000)
  } catch (err) {
    // Parse Django REST Framework validation errors
    let errorMessage = t('failedToRegisterUser')

    // Clear previous field errors
    Object.keys(errors).forEach(key => errors[key] = '')

    if (err.response?.data) {
      const errorData = err.response.data

      // Handle field-specific validation errors (e.g., {"phone": ["User with this phone already exists."]})
      if (typeof errorData === 'object' && !errorData.detail) {
        const fieldErrors = []
        const fieldLabels = {
          phone: t('phone') || 'Phone',
          username: t('name') || 'Name',
          password: t('password') || 'Password',
          role: t('role') || 'Role'
        }

        for (const [field, messages] of Object.entries(errorData)) {
          const fieldLabel = fieldLabels[field] || field
          const message = Array.isArray(messages) ? messages[0] : messages

          if (message) {
            // Add user-friendly error message
            fieldErrors.push(`${fieldLabel}: ${message}`)

            // Set field-specific errors in form for inline display
            if (field === 'phone') {
              errors.phone = message
            } else if (field === 'username') {
              errors.name = message
            } else if (field === 'password') {
              errors.password = message
            } else if (field === 'role') {
              errors.role = message
            }
          }
        }

        if (fieldErrors.length > 0) {
          // Use the first error as the main message, or join all if multiple
          errorMessage = fieldErrors.length === 1
            ? fieldErrors[0]
            : fieldErrors.join('. ')
        } else {
          errorMessage = errorData.detail || errorData.message || errorMessage
        }
      } else if (errorData.detail) {
        errorMessage = errorData.detail
      } else if (typeof errorData === 'string') {
        errorMessage = errorData
      }
    } else if (err.message) {
      errorMessage += ': ' + err.message
    }

    error(errorMessage)
  }
}

const subtotal = computed(() => {
  return cartItems.value.reduce((sum, item) => sum + (item.price * item.quantity), 0)
})

const discountAmount = computed(() => {
  const discountPercent = form.discountPercentage || 0
  if (!discountPercent || discountPercent <= 0) return 0
  const percentage = discountPercent / 100
  return subtotal.value * percentage
})

const grandTotal = computed(() => {
  const amountAfterDiscount = Math.max(0, subtotal.value - discountAmount.value)
  const taxAmount = tax.value ? tax.value.amount : 0
  return amountAfterDiscount + taxAmount
})

const printInvoice = () => {
  const invoiceElement = document.getElementById('invoice-preview')
  if (!invoiceElement) {
    window.print()
    return
  }

  // Create a new window for printing
  const printWindow = window.open('', '_blank')
  if (!printWindow) {
    // If popup blocked, fallback to regular print
    window.print()
    return
  }

  // Clone the invoice element to preserve all styles
  const invoiceClone = invoiceElement.cloneNode(true)

  // Get all computed styles from the original element
  const computedStyles = window.getComputedStyle(invoiceElement)

  // Get the invoice HTML with inline styles
  const invoiceHTML = invoiceClone.innerHTML

  // Create the print document with comprehensive styles
  printWindow.document.write(`
    <!DOCTYPE html>
    <html>
      <head>
        <title>Invoice</title>
        <meta charset="UTF-8">
        <style>
          * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
          }
          body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
            padding: 16px;
            background: white;
            color: #000;
            font-size: 14px;
            line-height: 1.5;
          }
          .invoice-english {
            width: 100%;
            max-width: 100%;
            background: white;
            color: #000;
            padding: 12px;
          }
          /* Flexbox utilities */
          .flex {
            display: flex;
          }
          .flex-row {
            flex-direction: row;
          }
          .flex-col {
            flex-direction: column;
          }
          .justify-between {
            justify-content: space-between;
          }
          .items-center {
            align-items: center;
          }
          .items-start {
            align-items: flex-start;
          }
          .flex-shrink-0 {
            flex-shrink: 0;
          }
          .flex-1 {
            flex: 1;
          }
          /* Grid utilities */
          .grid {
            display: grid;
          }
          .grid-cols-2 {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
          .grid-cols-3 {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }
          .grid-cols-12 {
            grid-template-columns: repeat(12, minmax(0, 1fr));
          }
          .col-span-1 {
            grid-column: span 1 / span 1;
          }
          .col-span-2 {
            grid-column: span 2 / span 2;
          }
          .col-span-5 {
            grid-column: span 5 / span 5;
          }
          .gap-1 {
            gap: 0.25rem;
          }
          .gap-2 {
            gap: 0.5rem;
          }
          .gap-4 {
            gap: 1rem;
          }
          .gap-6 {
            gap: 1.5rem;
          }
          /* Spacing */
          .space-y-1\\.5 > * + * {
            margin-top: 0.375rem;
          }
          .space-y-2 > * + * {
            margin-top: 0.5rem;
          }
          .mb-2 {
            margin-bottom: 0.5rem;
          }
          .mb-4 {
            margin-bottom: 1rem;
          }
          .mb-6 {
            margin-bottom: 1.5rem;
          }
          .mt-6 {
            margin-top: 1.5rem;
          }
          .pt-4 {
            padding-top: 1rem;
          }
          .pt-6 {
            padding-top: 1.5rem;
          }
          .px-3 {
            padding-left: 0.75rem;
            padding-right: 0.75rem;
          }
          .px-4 {
            padding-left: 1rem;
            padding-right: 1rem;
          }
          .py-2 {
            padding-top: 0.5rem;
            padding-bottom: 0.5rem;
          }
          .py-3 {
            padding-top: 0.75rem;
            padding-bottom: 0.75rem;
          }
          .py-8 {
            padding-top: 2rem;
            padding-bottom: 2rem;
          }
          .py-12 {
            padding-top: 3rem;
            padding-bottom: 3rem;
          }
          .pr-2 {
            padding-right: 0.5rem;
          }
          /* Typography */
          h2 {
            font-size: 1.5rem;
            font-weight: 700;
            color: #1f2937;
            margin: 0;
          }
          h3 {
            font-size: 0.75rem;
            font-weight: 600;
            color: #6b7280;
            text-transform: uppercase;
            letter-spacing: 0.05em;
            margin-bottom: 0.5rem;
          }
          p {
            font-size: 0.75rem;
            color: #374151;
            margin: 0;
          }
          .text-xs {
            font-size: 0.75rem;
          }
          .text-sm {
            font-size: 0.875rem;
          }
          .text-base {
            font-size: 1rem;
          }
          .text-lg {
            font-size: 1.125rem;
          }
          .font-medium {
            font-weight: 500;
          }
          .font-semibold {
            font-weight: 600;
          }
          .font-bold {
            font-weight: 700;
          }
          .text-center {
            text-align: center;
          }
          .text-right {
            text-align: right;
          }
          .uppercase {
            text-transform: uppercase;
          }
          .tracking-wide {
            letter-spacing: 0.025em;
          }
          .leading-relaxed {
            line-height: 1.625;
          }
          .break-words {
            word-wrap: break-word;
            overflow-wrap: break-word;
          }
          /* Colors */
          .bg-white {
            background-color: white;
          }
          .bg-blue-600 {
            background-color: #2563eb;
          }
          .text-white {
            color: white;
          }
          .text-gray-500 {
            color: #6b7280;
          }
          .text-gray-600 {
            color: #4b5563;
          }
          .text-gray-700 {
            color: #374151;
          }
          .text-gray-800 {
            color: #1f2937;
          }
          .text-gray-900 {
            color: #111827;
          }
          /* Borders */
          hr {
            border: 0;
            border-top: 1px solid #e5e7eb;
            margin: 0.5rem 0;
          }
          .border {
            border-width: 1px;
          }
          .border-t {
            border-top-width: 1px;
          }
          .border-b {
            border-bottom-width: 1px;
          }
          .border-t-0 {
            border-top-width: 0;
          }
          .border-gray-200 {
            border-color: #e5e7eb;
          }
          .border-gray-300 {
            border-color: #d1d5db;
          }
          .border-gray-700 {
            border-color: #374151;
          }
          .last\\:border-b-0:last-child {
            border-bottom-width: 0;
          }
          /* Images */
          img {
            max-width: 100%;
            height: auto;
            display: block;
          }
          .h-28 {
            height: 7rem;
          }
          .w-auto {
            width: auto;
          }
          .object-contain {
            object-fit: contain;
          }
          /* Table styles */
          .bg-blue-600 {
            background-color: #2563eb !important;
          }
          /* Utilities */
          .text-center {
            text-align: center;
          }
          .text-right {
            text-align: right;
          }
          /* Dark mode overrides for print */
          .dark\\:bg-gray-800,
          .dark\\:bg-gray-700 {
            background: white !important;
          }
          .dark\\:text-white {
            color: #000 !important;
          }
          .dark\\:text-gray-300,
          .dark\\:text-gray-400 {
            color: #666 !important;
          }
          .dark\\:border-gray-700 {
            border-color: #ddd !important;
          }
          @media print {
            body {
              padding: 0;
            }
            @page {
              margin: 1cm;
              size: A5;
            }
            button {
              display: none !important;
            }
            .invoice-english {
              padding: 0;
            }
            svg {
              max-width: 100%;
              height: auto;
            }
            /* Make footer icons smaller */
            .grid-cols-3 svg {
              width: 10px !important;
              height: 10px !important;
            }
            .grid-cols-3 p {
              font-size: 8px !important;
            }
          }
        </style>
      </head>
      <body>
        <div class="invoice-english">
          ${invoiceHTML}
        </div>
      </body>
    </html>
  `)

  printWindow.document.close()

  // Wait for images to load, then print
  printWindow.onload = () => {
    const images = printWindow.document.querySelectorAll('img')
    let imagesLoaded = 0
    const totalImages = images.length

    if (totalImages === 0) {
      setTimeout(() => {
        printWindow.print()
      }, 250)
      return
    }

    images.forEach((img) => {
      if (img.complete) {
        imagesLoaded++
        if (imagesLoaded === totalImages) {
          setTimeout(() => {
            printWindow.print()
          }, 250)
        }
      } else {
        img.onload = () => {
          imagesLoaded++
          if (imagesLoaded === totalImages) {
            setTimeout(() => {
              printWindow.print()
            }, 250)
          }
        }
        img.onerror = () => {
          imagesLoaded++
          if (imagesLoaded === totalImages) {
            setTimeout(() => {
              printWindow.print()
            }, 250)
          }
        }
      }
    })
  }
}

const goBack = () => {
  router.push('/user')
}

onMounted(async () => {
  // Fetch products on mount
  await productsStore.init()

  // Fetch admin count on mount
  await fetchAdminCount()

  // Get data from route query if exists
  if (route.query.cartData) {
    try {
      const data = JSON.parse(decodeURIComponent(route.query.cartData))
      cartItems.value = data.cart || []
      customerInfo.value = data.customer || {}
      form.discountPercentage = data.discount || data.discountPercentage || 0
      tax.value = data.tax || null

      // Populate form if customer info exists
      if (customerInfo.value.name) {
        form.name = customerInfo.value.name
        form.phone = customerInfo.value.phone || ''
        form.address = customerInfo.value.address || ''
      }

      // If view-only mode, populate form with cart data
      if (isViewOnly.value && cartItems.value.length > 0) {
        const item = cartItems.value[0]
        form.productName = item.name || ''
        form.price = item.price || 10.00
        form.quantity = item.quantity || 1
        form.role = customerInfo.value.name ? 'user' : 'user' // Default role
        form.paymentMethod = 'qr' // Default payment method
      }
    } catch (e) {
      // Silently handle parsing errors
    }
  }

  // Generate invoice number and date
  invoiceNumber.value = generateInvoiceNumber()
  invoiceDate.value = formatDate(new Date())
})
</script>

<style scoped>
@media print {
  button {
    display: none;
  }

  /* Hide the left column when printing */
  .flex>div:first-child {
    display: none;
  }

  /* Make invoice full width when printing */
  .flex {
    display: block;
  }

  /* Make right column full width when printing */
  .flex>div:last-child {
    width: 100% !important;
  }
}
</style>
