<template>
  <div class="card">
    <div class="text-center mb-6">
      <h2 class="text-2xl font-bold text-gray-900 mb-2">提取网页图片</h2>
      <p class="text-gray-600">输入网页URL，自动提取页面中的所有图片链接</p>
    </div>

    <form @submit.prevent="handleSubmit" class="space-y-4">
      <div>
        <label for="url" class="block text-sm font-medium text-gray-700 mb-2">
          网页地址
        </label>
        <div class="flex space-x-2">
          <input
            id="url"
            v-model="url"
            type="url"
            placeholder="https://example.com"
            class="input-field flex-1"
            :disabled="isLoading"
            required
          />
          <button
            type="submit"
            :disabled="isLoading || !url"
            class="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span v-if="isLoading" class="flex items-center space-x-2">
              <div class="loading-spinner"></div>
              <span>提取中...</span>
            </span>
            <span v-else>提取图片</span>
          </button>
        </div>
      </div>
    </form>

    <!-- 错误提示 -->
    <div v-if="error" class="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg">
      <div class="flex">
        <div class="flex-shrink-0">
          <svg class="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
            <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd" />
          </svg>
        </div>
        <div class="ml-3">
          <h3 class="text-sm font-medium text-red-800">提取失败</h3>
          <div class="mt-2 text-sm text-red-700">{{ error }}</div>
        </div>
      </div>
    </div>

    <!-- 成功提示 -->
    <div v-if="successMessage" class="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg">
      <div class="flex">
        <div class="flex-shrink-0">
          <svg class="h-5 w-5 text-green-400" viewBox="0 0 20 20" fill="currentColor">
            <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
          </svg>
        </div>
        <div class="ml-3">
          <h3 class="text-sm font-medium text-green-800">提取成功</h3>
          <div class="mt-2 text-sm text-green-700">{{ successMessage }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref } from 'vue'
import axios from 'axios'

export default {
  name: 'UrlInput',
  emits: ['extract-images'],
  setup(props, { emit }) {
    const url = ref('')
    const isLoading = ref(false)
    const error = ref('')
    const successMessage = ref('')

    const validateUrl = (urlString) => {
      try {
        new URL(urlString)
        return true
      } catch {
        return false
      }
    }

    const handleSubmit = async () => {
      if (!url.value.trim()) {
        error.value = '请输入有效的URL'
        return
      }

      if (!validateUrl(url.value)) {
        error.value = '请输入有效的URL格式'
        return
      }

      isLoading.value = true
      error.value = ''
      successMessage.value = ''

      try {
        const response = await axios.post('/api/images/extract', {
          url: url.value.trim()
        })

        if (response.data.success) {
          successMessage.value = `成功提取到 ${response.data.data.images.length} 张图片`
          emit('extract-images', response.data.data)
        } else {
          error.value = response.data.message || '提取失败'
        }
      } catch (err) {
        console.error('提取图片时出错:', err)
        error.value = err.response?.data?.message || '网络错误，请稍后重试'
      } finally {
        isLoading.value = false
      }
    }

    return {
      url,
      isLoading,
      error,
      successMessage,
      handleSubmit
    }
  }
}
</script>
