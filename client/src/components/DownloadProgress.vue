<template>
  <div class="card">
    <div class="flex items-center space-x-4">
      <div class="flex-shrink-0">
        <div v-if="progress.status === 'downloading'" class="loading-spinner"></div>
        <div v-else-if="progress.status === 'completed'" class="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
          <svg class="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
          </svg>
        </div>
        <div v-else-if="progress.status === 'error'" class="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center">
          <svg class="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd" />
          </svg>
        </div>
      </div>
      
      <div class="flex-1">
        <div class="flex justify-between items-center mb-1">
          <span class="text-sm font-medium text-gray-700">{{ progress.message }}</span>
          <span class="text-sm text-gray-500">{{ Math.round(progress.progress) }}%</span>
        </div>
        
        <div class="w-full bg-gray-200 rounded-full h-2">
          <div
            class="h-2 rounded-full transition-all duration-300"
            :class="{
              'bg-primary-600': progress.status === 'downloading',
              'bg-green-500': progress.status === 'completed',
              'bg-red-500': progress.status === 'error'
            }"
            :style="{ width: progress.progress + '%' }"
          ></div>
        </div>
      </div>
      
      <div v-if="progress.status === 'completed'" class="flex-shrink-0">
        <button
          @click="$emit('close')"
          class="text-gray-400 hover:text-gray-600 transition-colors"
        >
          <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd" />
          </svg>
        </button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'DownloadProgress',
  props: {
    progress: {
      type: Object,
      required: true,
      default: () => ({
        show: false,
        status: 'idle',
        message: '',
        progress: 0
      })
    }
  },
  emits: ['close']
}
</script>
