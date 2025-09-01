<template>
  <div class="card">
    <div class="flex justify-between items-center mb-6">
      <div>
        <h2 class="text-xl font-bold text-gray-900">提取结果</h2>
        <p class="text-sm text-gray-600 mt-1">
          来源: <a :href="sourceUrl" target="_blank" class="text-primary-600 hover:underline">{{ title }}</a>
        </p>
      </div>
      <div class="flex items-center space-x-2">
        <button
          @click="selectAll"
          class="btn-secondary text-sm"
        >
          全选
        </button>
        <button
          @click="deselectAll"
          class="btn-secondary text-sm"
        >
          取消全选
        </button>
      </div>
    </div>

    <!-- 统计信息 -->
    <div class="bg-gray-50 rounded-lg p-4 mb-6">
      <div class="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
        <div>
          <div class="text-2xl font-bold text-gray-900">{{ images.length }}</div>
          <div class="text-sm text-gray-600">总图片数</div>
        </div>
        <div>
          <div class="text-2xl font-bold text-primary-600">{{ selectedCount }}</div>
          <div class="text-sm text-gray-600">已选择</div>
        </div>
        <div>
          <div class="text-2xl font-bold text-green-600">{{ validImages.length }}</div>
          <div class="text-sm text-gray-600">有效图片</div>
        </div>
        <div>
          <div class="text-2xl font-bold text-orange-600">{{ invalidImages.length }}</div>
          <div class="text-sm text-gray-600">无效图片</div>
        </div>
      </div>
    </div>

    <!-- 图片网格 -->
    <div v-if="images.length > 0" class="space-y-6">
      <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        <div
          v-for="(image, index) in images"
          :key="index"
          class="group relative bg-gray-100 rounded-lg overflow-hidden border-2 transition-all duration-200"
          :class="selectedImages.includes(index) ? 'border-primary-500 bg-primary-50' : 'border-gray-200 hover:border-gray-300'"
        >
          <!-- 选择复选框 -->
          <div class="absolute top-2 left-2 z-10">
            <input
              type="checkbox"
              :checked="selectedImages.includes(index)"
              @change="toggleSelection(index)"
              class="w-4 h-4 text-primary-600 bg-white border-gray-300 rounded focus:ring-primary-500"
            />
          </div>

          <!-- 图片预览 -->
          <div class="aspect-square relative">
            <img
              :src="image.url"
              :alt="image.alt || '图片'"
              class="w-full h-full object-cover"
              @load="onImageLoad(index)"
              @error="onImageError(index)"
              :class="imageLoadStatus[index] === 'error' ? 'opacity-50' : ''"
            />
            
            <!-- 加载状态 -->
            <div v-if="imageLoadStatus[index] === 'loading'" class="absolute inset-0 flex items-center justify-center bg-gray-200">
              <div class="loading-spinner"></div>
            </div>
            
            <!-- 错误状态 -->
            <div v-if="imageLoadStatus[index] === 'error'" class="absolute inset-0 flex items-center justify-center bg-gray-200">
              <div class="text-center">
                <svg class="w-8 h-8 text-gray-400 mx-auto mb-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clip-rule="evenodd" />
                </svg>
                <p class="text-xs text-gray-500">加载失败</p>
              </div>
            </div>
          </div>

          <!-- 图片信息 -->
          <div class="p-3">
            <div class="text-xs text-gray-600 truncate" :title="image.url">
              {{ getFileName(image.url) }}
            </div>
            <div v-if="image.alt" class="text-xs text-gray-500 truncate mt-1" :title="image.alt">
              {{ image.alt }}
            </div>
            <div v-if="image.width || image.height" class="text-xs text-gray-400 mt-1">
              {{ image.width }}×{{ image.height }}
            </div>
          </div>
        </div>
      </div>

      <!-- 下载按钮 -->
      <div class="flex justify-center pt-6 border-t border-gray-200">
        <button
          @click="handleDownload"
          :disabled="selectedCount === 0"
          class="btn-primary text-lg px-8 py-3 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <svg class="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clip-rule="evenodd" />
          </svg>
          下载选中图片 ({{ selectedCount }})
        </button>
      </div>
    </div>

    <!-- 空状态 -->
    <div v-else class="text-center py-12">
      <svg class="w-16 h-16 text-gray-300 mx-auto mb-4" fill="currentColor" viewBox="0 0 20 20">
        <path fill-rule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clip-rule="evenodd" />
      </svg>
      <h3 class="text-lg font-medium text-gray-900 mb-2">未找到图片</h3>
      <p class="text-gray-600">该页面可能没有图片或图片无法访问</p>
    </div>
  </div>
</template>

<script>
import { ref, computed, watch } from 'vue'
import axios from 'axios'

export default {
  name: 'ImageGallery',
  props: {
    images: {
      type: Array,
      required: true
    },
    sourceUrl: {
      type: String,
      required: true
    },
    title: {
      type: String,
      default: '未知页面'
    }
  },
  emits: ['download-selected'],
  setup(props, { emit }) {
    const selectedImages = ref([])
    const imageLoadStatus = ref({})

    // 计算属性
    const selectedCount = computed(() => selectedImages.value.length)
    const validImages = computed(() => 
      props.images.filter((_, index) => imageLoadStatus.value[index] !== 'error')
    )
    const invalidImages = computed(() => 
      props.images.filter((_, index) => imageLoadStatus.value[index] === 'error')
    )

    // 监听图片数组变化，重置状态
    watch(() => props.images, () => {
      selectedImages.value = []
      imageLoadStatus.value = {}
    })

    // 方法
    const selectAll = () => {
      selectedImages.value = props.images.map((_, index) => index)
    }

    const deselectAll = () => {
      selectedImages.value = []
    }

    const toggleSelection = (index) => {
      const position = selectedImages.value.indexOf(index)
      if (position > -1) {
        selectedImages.value.splice(position, 1)
      } else {
        selectedImages.value.push(index)
      }
    }

    const onImageLoad = (index) => {
      imageLoadStatus.value[index] = 'loaded'
    }

    const onImageError = (index) => {
      imageLoadStatus.value[index] = 'error'
    }

    const getFileName = (url) => {
      try {
        const urlObj = new URL(url)
        const pathname = urlObj.pathname
        const filename = pathname.split('/').pop()
        return filename || 'image'
      } catch {
        return 'image'
      }
    }

    const handleDownload = async () => {
      if (selectedCount.value === 0) return

      const selectedImageData = selectedImages.value.map(index => props.images[index])
      
      try {
        const response = await axios.post('/api/images/download', {
          images: selectedImageData,
          url: props.sourceUrl
        })

        if (response.data.success) {
          // 触发下载
          const link = document.createElement('a')
          link.href = response.data.data.downloadUrl
          link.download = response.data.data.filename
          document.body.appendChild(link)
          link.click()
          document.body.removeChild(link)

          emit('download-selected', selectedImageData)
        }
      } catch (error) {
        console.error('下载失败:', error)
        alert('下载失败，请稍后重试')
      }
    }

    return {
      selectedImages,
      imageLoadStatus,
      selectedCount,
      validImages,
      invalidImages,
      selectAll,
      deselectAll,
      toggleSelection,
      onImageLoad,
      onImageError,
      getFileName,
      handleDownload
    }
  }
}
</script>
