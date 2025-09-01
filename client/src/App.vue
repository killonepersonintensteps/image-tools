<template>
  <div id="app" class="min-h-screen bg-gray-50">
    <!-- 头部 -->
    <header class="bg-white shadow-sm border-b border-gray-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center py-4">
          <div class="flex items-center space-x-3">
            <div class="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
              <svg class="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clip-rule="evenodd" />
              </svg>
            </div>
            <h1 class="text-xl font-bold text-gray-900">网页图片提取器</h1>
          </div>
          <div class="text-sm text-gray-500">
            强大的图片批量下载工具
          </div>
        </div>
      </div>
    </header>

    <!-- 主要内容 -->
    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div class="space-y-8">
        <!-- URL输入区域 -->
        <UrlInput @extract-images="handleExtractImages" />
        
        <!-- 图片展示区域 -->
        <ImageGallery 
          v-if="extractedData"
          :images="extractedData.images"
          :source-url="extractedData.url"
          :title="extractedData.title"
          @download-selected="handleDownloadSelected"
        />
        
        <!-- 下载进度 -->
        <DownloadProgress 
          v-if="downloadProgress.show"
          :progress="downloadProgress"
        />
      </div>
    </main>

    <!-- 页脚 -->
    <footer class="bg-white border-t border-gray-200 mt-16">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div class="text-center text-sm text-gray-500">
          <p>© 2024 网页图片提取器. 请遵守目标网站的robots.txt规则.</p>
        </div>
      </div>
    </footer>
  </div>
</template>

<script>
import { ref } from 'vue'
import UrlInput from './components/UrlInput.vue'
import ImageGallery from './components/ImageGallery.vue'
import DownloadProgress from './components/DownloadProgress.vue'

export default {
  name: 'App',
  components: {
    UrlInput,
    ImageGallery,
    DownloadProgress
  },
  setup() {
    const extractedData = ref(null)
    const downloadProgress = ref({
      show: false,
      status: 'idle',
      message: '',
      progress: 0
    })

    const handleExtractImages = (data) => {
      extractedData.value = data
    }

    const handleDownloadSelected = (selectedImages) => {
      downloadProgress.value = {
        show: true,
        status: 'downloading',
        message: '正在打包下载...',
        progress: 0
      }
      
      // 这里可以添加下载逻辑
      setTimeout(() => {
        downloadProgress.value = {
          show: true,
          status: 'completed',
          message: '下载完成！',
          progress: 100
        }
      }, 2000)
    }

    return {
      extractedData,
      downloadProgress,
      handleExtractImages,
      handleDownloadSelected
    }
  }
}
</script>
